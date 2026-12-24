import sanitize from 'sanitize-html';
import {NextResponse} from 'next/server';
import {endpoint, publishable} from '../../lib/live';

// A reader is a confirmed, non-anonymous Codroom account. No admin credentials.
const cookie = '__Host-codroom-reader';
const headers = {
  'Cache-Control': 'private, no-store',
  'Content-Type': 'text/html; charset=utf-8',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"
};
function page(fa, body, status=200) {
  const html = `<!doctype html><html lang="${fa?'fa':'en'}" dir="${fa?'rtl':'ltr'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Codroom · Members</title>
  <style>body{font:17px/1.9 system-ui;color:#17283f;margin:6vh auto;padding:20px;max-width:760px}form{max-width:420px}label,input,button{display:block;margin:12px 0}input,button{font:inherit;padding:10px;border:1px solid #899;border-radius:8px;width:100%;box-sizing:border-box}button{background:#086859;color:white;cursor:pointer}pre{overflow:auto;background:#edf3fa;padding:14px}table{border-collapse:collapse}th,td{border:1px solid #abc;padding:6px}th,figure{background:#d9f3ee}figure{padding:14px;margin:12px 0}footer{opacity:.68}</style><main><b>Codroom · Members</b>${body}</main></html>`;
  return new NextResponse(html,{status,headers});
}
function login(fa, status=200) {
  const title=fa?'ورود به بخش دانلود اعضا':'Member sign-in';
  const info=fa?'با حساب تأییدشدهٔ کدروم وارد شوید. عضویت فعلاً با دعوت است.':'Use a verified Codroom account. Membership is by invitation.';
  const error=status===401?(fa?'ورود تأیید نشد.':'Sign-in required.') : '';
  return page(fa, `<h1>${title}</h1><p>${error} ${info}</p><form method="post">
    <label>Email<input type="email" name="email" autocomplete="username" dir="ltr" required></label>
    <label>Password<input type="password" name="password" autocomplete="current-password" dir="ltr" required></label>
    <button name="action" value="login">${fa?'ورود':'Sign in'}</button></form>`,status);
}
function optionsPage(fa) {
  return page(fa,`<form method="post"><button name="action" value="download">${fa?'دانلود نسخهٔ مقاله':'Download article'}</button><button name="action" value="logout">${fa?'خروج از بخش اعضا':'Sign out'}</button></form>`);
}
function slugOf(request) {
  const slug=request.nextUrl.searchParams.get('article') || '';
  return /^[a-z0-9-]{1,140}-(fa|en)$/.test(slug)?slug:'';
}
export function GET(request) {
  const slug=slugOf(request);
  if(slug && request.cookies.has(cookie))return optionsPage(slug.endsWith('-fa'));
  return slug ? login(slug.endsWith('-fa')) : page(false,'Invalid article',400);
}
async function query(path, token, options={}) {
  const auth=token ? {Authorization:'Bearer '+token} : {};
  return fetch(endpoint+path,{...options,cache:'no-store',signal:AbortSignal.timeout(8000),
    headers:{apikey:publishable,'Content-Type':'application/json',...auth}});
}
export async function POST(request) {
  const slug=slugOf(request);
  const fa=slug.endsWith('-fa');
  if(!slug || request.headers.get('origin')!=='https://codroom.com')return page(fa,'Forbidden',403);
  try {
    const form=await request.formData();
    const action=form.get('action');
    if(action==='logout'){
      const response=login(fa);
      response.cookies.set(cookie,'',{httpOnly:true,secure:true,path:'/',maxAge:0});
      return response;
    }
    let token=request.cookies.get(cookie)?.value;
    if(action==='login'){
      const email=String(form.get('email')||'').trim();
      const password=form.get('password');
      if(!email||!password)return login(fa,401);
      const session=await query('/auth/v1/token?grant_type=password',null,{
        method:'POST',body:JSON.stringify({email,password})});
      if(!session.ok)return login(fa,401);
      token=(await session.json()).access_token;
    }
    if(!token)return login(fa,401);
    // Validate with Auth at download time, never trust browser-supplied roles.
    const check=await query('/auth/v1/user',token);
    if(!check.ok)return login(fa,401);
    const user=await check.json();
    if(!user.id||!user.email_confirmed_at||user.is_anonymous||user.role!=='authenticated')return login(fa,401);
    if(action==='login'){
      const response=optionsPage(fa);
      response.cookies.set(cookie,token,{httpOnly:true,secure:true,sameSite:'strict',path:'/',maxAge:900});
      return response;
    }
    if(action!=='download')return page(fa,'Invalid action',400);
    // Query only published content with public permissions, even for an editor.
    const result=await query('/rest/v1/codroom_entries?select=data&state=eq.published&slug=eq.'+slug);
    if(!result.ok)throw Error('Unavailable');
    const article=(await result.json())[0]?.data;
    if(!article||article.hidden||article.kind!=='article'||!article.html)return page(fa,'Article unavailable',404);
    const title=sanitize(article.title,{allowedTags:[]});
    const body=sanitize(article.html,{allowedAttributes:{a:['href'],pre:['dir'],span:['dir','lang']},allowedSchemes:['https']});
    const rights='<footer>Reyhaneh · Codroom.com · بازنشر بدون اجازه مجاز نیست</footer>';
    const response=page(fa,'<h1>'+title+'</h1>'+body+(body.includes('Reyhaneh · Codroom.com')?'':rights));
    response.headers.set('Content-Disposition','attachment; filename="'+slug+'.html"');
    return response;
  }catch{return page(fa,'Service unavailable',503)}
}
