'use client';import {useEffect,useState,useRef} from 'react';
import drafts from '../../content/wordpress-drafts.json';
import {extraContent} from '../../lib/extra-content';
import taxonomy from '../../wordpress/codroom-core/categories.json';
import './desk.css';
import {Dashboard,Editor} from './studio';
const base=[...drafts,...extraContent].map((x,i)=>({...x,kind:'article',cover:'/cover-'+x.slug.slice(0,-3)+'.webp',featured:[0,12,23].includes(Math.floor(i/2)),recommended:[1,15,28].includes(Math.floor(i/2)),state:'published'}));
const cats=taxonomy.flatMap(x=>[x,...x.children]);
const types={article:'مقاله',podcast:'پادکست',category:'دسته‌بندی',about:'درباره من'};const blank={kind:'article',locale:'fa',key:'',title:'',description:'',html:''};
const sessionKey='codroom-studio-session';
export default function Desk({url,apiKey}){
 const [token,auth]=useState(''),[rows,setRows]=useState([]),[item,set]=useState(blank),[msg,note]=useState(''),[busy,wait]=useState(false),[q,search]=useState('');
 const patch=x=>set(old=>({...old,...x}));
 // Keep recovery credentials in memory only, separate from editor sessions.
 const [recovery,setRecovery]=useState('');
 const [forgot,setForgot]=useState(false);
 const started=useRef(false);
 async function requestReset(event){
  event.preventDefault();
  const email=event.currentTarget.elements.email.value.trim();
  await run(async()=>{
   // Pin recovery to the approved Studio URL even when the browser sends only the site origin.
   const redirect=encodeURIComponent('https://codroom.com/admin');
   await api('/auth/v1/recover?redirect_to='+redirect,{method:'POST',body:JSON.stringify({email})},'');
   note('اگر حساب موجود باشد، لینک بازیابی به ایمیل شما ارسال می‌شود. آخرین لینک را باز کنید.');
  });
 }
 async function changePassword(event){
  event.preventDefault();
  const fields=event.currentTarget.elements;
  const password=fields.password.value;
  if(password!==fields.confirmation.value)return note('دو رمز یکسان نیستند.');
  await run(async()=>{
   // Check the existing owner policy before updating this account.
   const owner=await api('/rest/v1/rpc/codroom_owner',{method:'POST',body:'{}'},recovery);
   if(!owner)throw Error('این حساب مدیر نیست.');
   const response=await fetch(url+'/auth/v1/user',{
    method:'PUT',headers:{apikey:apiKey,Authorization:'Bearer '+recovery,'Content-Type':'application/json'},
    body:JSON.stringify({password})
   });
   if(!response.ok)throw Error(response.status===422?'یک رمز متفاوت و قوی‌تر انتخاب کنید.':'تغییر رمز انجام نشد. لینک تازه بگیرید.');
   setRecovery('');
   note('رمز تغییر کرد. با رمز جدید وارد شوید.');
  });
 }
 async function api(path,opts={},jwt=token){
  const res=await fetch(url+path,{...opts,headers:{apikey:apiKey,...(jwt?{Authorization:'Bearer '+jwt}:{}),'Content-Type':'application/json',...opts.headers},cache:'no-store'});  if(!res.ok)throw Error(res.status===400||res.status===401?'ایمیل یا رمز عبور درست نیست، یا نشست ورود منقضی شده است.':res.status===403?'ورود انجام شد، اما این حساب مجوز مدیریت Codroom را ندارد.':res.status===429?'تلاش‌های ورود بیش از حد بوده است؛ چند دقیقه بعد دوباره امتحان کنید.':'ارتباط با سرویس مدیریت برقرار نشد ('+res.status+').');
  return res.status===204?null:res.json();
 } async function run(fn){wait(true);note('در حال انجام…');try{await fn();note(x=>x==='در حال انجام…'?'':x)}catch(e){note(e.message)}finally{wait(false)}}
 async function openSession(r,persist=true){
  const t=r.access_token;
  if(!await api('/rest/v1/rpc/codroom_owner',{method:'POST',body:'{}'},t))throw Error('این حساب مدیر نیست.');
  setRows(await api('/rest/v1/codroom_entries?order=changed.desc',{},t));auth(t);note('');
  if(persist&&r.refresh_token)localStorage.setItem(sessionKey,JSON.stringify({refresh_token:r.refresh_token}));
 }
 useEffect(()=>{
  if(started.current)return;
  started.current=true;
  // Consume the Supabase recovery fragment before restoring a previous session.
  const params=new URLSearchParams(location.hash.slice(1));
  if(params.get('type')==='recovery'||params.has('error')){
   history.replaceState(history.state,'',location.pathname);
   const access=params.get('access_token');
   if(access&&params.get('type')==='recovery'){
    setRecovery(access);
    localStorage.removeItem(sessionKey);
   }else{
    setForgot(true);
    note('لینک معتبر نیست یا منقضی شده است. لینک تازه بگیرید.');
   }
   return;
  }
  const saved=localStorage.getItem(sessionKey);if(!saved)return;
  run(async()=>{try{
   const {refresh_token}=JSON.parse(saved);
   const r=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token})},'');
   await openSession(r,true);
  }catch(e){localStorage.removeItem(sessionKey);throw Error('نشست ذخیره‌شده منقضی شده است؛ یک‌بار دوباره وارد شوید.')}});
 },[]);
 async function login(e){  e.preventDefault();const values=Object.fromEntries(new FormData(e.currentTarget));const remember=values.remember==='on';delete values.remember;const body=JSON.stringify(values);
  await run(async()=>{
   const r=await api('/auth/v1/token?grant_type=password',{method:'POST',body});   await openSession(r,remember);
  });
 }
 const all=[...rows.map(r=>({...r.data,slug:r.slug,state:r.state})),...base.filter(b=>!rows.some(r=>r.slug===b.slug))];
 const lang=item.locale,kind=item.kind,story=['article','podcast'].includes(kind);
 async function upload(f,audio){
  if(!f)return;
  await run(async()=>{
   const ext=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp','audio/mpeg':'mp3','audio/mp4':'m4a'})[f.type];
   if(!ext||audio!==f.type.startsWith('audio/')||f.size>50000000)throw Error('نوع فایل یا حجم آن مجاز نیست.');
   const name=crypto.randomUUID()+'.'+ext;
   await api('/storage/v1/object/codroom-media/'+name,{method:'POST',body:f,headers:{'Content-Type':f.type}});
   patch({[audio?'audio_url':'cover']:url+'/storage/v1/object/public/codroom-media/'+name});note('فایل بارگذاری شد. نوشته را ذخیره کنید.');
  });
 }
 async function save(mode){
  await run(async()=>{
   const key=kind==='about'?'profile':item.key||item.slug?.slice(0,-3);
   if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key||''))throw Error('نامک انگلیسی، بدون فاصله وارد کنید.');
   const slug=item.slug||(kind==='category'?'category-':kind==='about'?'about-':'')+key+'-'+lang;
   if(slug==='studio-settings-'+lang)throw Error('نامک رزرو شده است.');
   const old=all.find(x=>x.slug===slug);
   if(old&&(!item.slug||old.kind!==kind))throw Error('این نامک قبلاً ثبت شده است. مورد موجود را از فهرست باز کنید.');
   if(!item.title.trim()||kind!=='category'&&!item.html.trim())throw Error('عنوان و متن را وارد کنید.');
   if(mode==='published'&&story&&(!item.cover||kind==='podcast'&&!item.audio_url||kind==='article'&&!item.category))throw Error('کاور و دستهٔ مقاله یا فایل صوتی پادکست را انتخاب کنید.');
   if(mode==='removed'&&!confirm(base.some(x=>x.slug===slug)?'از سایت برداشته شود؟ تغییرات شما حذف و فقط نسخهٔ اولیه برای بازیابی نگهداری می‌شود.':'از سایت برداشته شود؟ نسخه در پنل باقی می‌ماند.'))return;
   const data={...item,key,locale:lang,slug,hidden:mode==='removed',translation_slug:story?key+(lang==='fa'?'-en':'-fa'):undefined};
   // Keep only a public tombstone when withdrawing a bundled article.
   const bundled=base.some(x=>x.slug===slug);
   const row={slug,state:mode==='removed'&&bundled?'published':mode,data:mode==='removed'&&bundled?{hidden:true,kind,locale:lang,title:item.title,key}:data,changed:new Date().toISOString()};
   const [saved]=await api('/rest/v1/codroom_entries',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify(row)});
   setRows([saved,...rows.filter(x=>x.slug!==slug)]);set(blank);note('ذخیره شد.');
  });
 }
 return <main className="crdesk" dir="rtl"><header><b dir="ltr">codroom<span>.</span> / Studio</b>{token&&<button onClick={()=>run(async()=>{try{await api('/auth/v1/logout',{method:'POST'})}finally{localStorage.removeItem(sessionKey);location.reload()}})}>خروج</button>}</header>
 <p role="status">{msg}</p>
 {recovery?<form key="reset" onSubmit={changePassword}>
  <h1>تعیین رمز جدید</h1>
  <label>رمز جدید، حداقل ۱۲ نویسه<input type="password" name="password" minLength={12} autoComplete="new-password" dir="ltr" required/></label>
  <label>تکرار رمز جدید<input type="password" name="confirmation" autoComplete="new-password" dir="ltr" required/></label>
  <button disabled={busy}>ذخیره رمز جدید</button>
  <button type="button" disabled={busy} onClick={()=>{setRecovery('');setForgot(true);note('')}}>دریافت لینک تازه</button>
 </form>:forgot?<form key="forgot" onSubmit={requestReset}>
  <h1>بازیابی رمز عبور</h1>
  <label>ایمیل مدیر<input type="email" name="email" dir="ltr" autoComplete="username" required/></label>
  <button disabled={busy}>ارسال لینک بازیابی پنل</button>
  <button type="button" disabled={busy} onClick={()=>{setForgot(false);note('')}}>بازگشت به ورود</button>
 </form>:!token?<form key="login" onSubmit={login}><h1>ورود به تحریریه</h1><label>ایمیل مدیر<input name="email" type="email" dir="ltr" autoComplete="username" required/></label><label>رمز عبور<input name="password" dir="ltr" type="password" autoComplete="current-password" required/></label><label><input name="remember" type="checkbox" defaultChecked/>مرا در این مرورگر به خاطر بسپار</label><button disabled={busy}>ورود</button><button type="button" disabled={busy} onClick={()=>{setForgot(true);note('')}}>رمز عبور را فراموش کرده‌ام</button></form>:
 <><Dashboard {...{api,all,url,run,patch,item}} saveConfig={conf=>run(async()=>{
 const [saved]=await api('/rest/v1/codroom_entries',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({slug:conf.slug,state:'published',data:conf,changed:new Date().toISOString()})});
 setRows(old=>[saved,...old.filter(x=>x.slug!==conf.slug)]);note('تنظیمات ذخیره شد.');
 })}/><div className="deskgrid"><aside><button disabled={busy} onClick={()=>set(blank)}>＋ محتوای تازه</button><input placeholder="جستجو در محتوا" value={q} onChange={e=>search(e.target.value)}/>
 {all.filter(x=>x.kind!=='settings'&&(x.title+' '+x.slug).toLowerCase().includes(q.toLowerCase())).map(x=><button disabled={busy} key={x.slug} onClick={()=>{set(x.hidden?{...(base.find(b=>b.slug===x.slug)||x),state:'removed'}:x);note('');window.scrollTo(0,0)}}>{x.title}<small>{types[x.kind]} · {x.locale} · {x.hidden?'بایگانی':x.state==='draft'?'پیش‌نویس':'منتشر شده'}</small></button>)}</aside>
 <fieldset disabled={busy}><h2>{item.slug?'ویرایش':'افزودن'} {types[kind]}</h2>
 <select aria-label="نوع" disabled={!!item.slug} value={kind} onChange={e=>set({...blank,kind:e.target.value,locale:lang})}>{Object.entries(types).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select>
 <select aria-label="زبان" disabled={!!item.slug} value={lang} onChange={e=>patch({locale:e.target.value,category:''})}><option value="fa">فارسی</option><option value="en">English</option></select>
 {kind!=='about'&&<label>نامک مشترک دو زبان<input dir="ltr" disabled={!!item.slug} value={item.key||item.slug?.slice(0,-3)||''} onChange={e=>patch({key:e.target.value})}/></label>}
 <label>عنوان<input dir="auto" value={item.title} onChange={e=>patch({title:e.target.value})}/></label>
 {kind==='article'&&<label>دسته<select value={item.category||''} onChange={e=>patch({category:e.target.value})}><option value="">انتخاب کنید</option>{[...new Map([...cats.map(c=>[c.slug,c[lang]]),...all.filter(x=>x.kind==='category'&&x.locale===lang&&x.state==='published').map(c=>[c.key,c.title])]).entries()].map(([k,n])=><option key={k} value={k+'-'+lang}>{n}</option>)}</select></label>}
 {story&&<label>خلاصه و توضیح سئو<input dir="auto" value={item.description} onChange={e=>patch({description:e.target.value})}/></label>}
 {kind!=='category'&&<Editor key={item.slug||kind+lang} {...{item,patch}}/>}
  {story&&<details><summary>تنظیمات سئو و پیش‌نمایش جستجو</summary>
 <label>عنوان سئو<input value={item.seo||''} onChange={e=>patch({seo:e.target.value})}/></label>
 <label>توضیح مستقل سئو<textarea value={item.meta||''} onChange={e=>patch({meta:e.target.value})}/></label>
 <label>متن جایگزین تصویر<input value={item.alt||''} onChange={e=>patch({alt:e.target.value})}/></label>
 <label><input type="checkbox" checked={!!item.noindex} onChange={e=>patch({noindex:e.target.checked})}/>در موتورهای جستجو نمایه نشود</label>
 <h3>{item.seo||item.title} | Codroom</h3><small>{item.meta||item.description}</small></details>}
 {story&&<><small>فایل‌های آپلودشده عمومی هستند. حداکثر ۵۰ مگابایت</small><label>تصویر جلد<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>upload(e.target.files[0],false)}/></label>{item.cover&&<img width="160" src={item.cover} alt="کاور"/>}</>}
 {kind==='podcast'&&<label>صدا<input type="file" accept="audio/mpeg,audio/mp4" onChange={e=>upload(e.target.files[0],true)}/>{item.audio_url&&<audio controls src={item.audio_url}/>}</label>}
 <footer><button onClick={()=>save('published')}>انتشار</button>{(!item.slug||item.state==='draft')&&<button onClick={()=>save('draft')}>پیش‌نویس</button>}{item.slug&&item.state==='published'&&<button onClick={()=>save('removed')}>برداشتن از سایت</button>}</footer></fieldset></div></>}</main>
}
