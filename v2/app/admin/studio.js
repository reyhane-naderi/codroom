'use client';
import {useState,useEffect,useRef} from 'react';
import sanitize from 'sanitize-html';

const menus={articles:'مقالات',tools:'ابزارها',podcast:'پادکست',shop:'فروشگاه',about:'درباره من',contact:'تماس'};
const tabs=['آمار','پیام‌ها','رسانه‌ها','منو و ظاهر'];
export function Dashboard({api,all,url,run,patch,saveConfig,item}){
 const [tab,show]=useState(0),[days,stats]=useState(null),[mail,inbox]=useState([]),[media,library]=useState([]),[archive,toggle]=useState(false);
 const [lang,language]=useState('fa');
 const cfg=l=>all.find(x=>x.slug==='studio-settings-'+l)||{kind:'settings',locale:l,title:'تنظیمات',slug:'studio-settings-'+l};
 const [conf,config]=useState(()=>cfg('fa'));
 const change=v=>config({...conf,...v});
 const load=async n=>{
   if(n===0)stats(await api('/rest/v1/cr_days?order=day.desc&limit=14'));
   if(n===1)inbox(await api('/rest/v1/cr_inbox?order=created.desc'));
   if(n===2){
    const list=await api('/storage/v1/object/list/codroom-media',{method:'POST',body:JSON.stringify({prefix:'',limit:1000,sortBy:{column:'created_at',order:'desc'}})});
    library([...new Set([...list.filter(x=>x.id).map(x=>url+'/storage/v1/object/public/codroom-media/'+encodeURIComponent(x.name)),...all.flatMap(x=>[x.cover,x.audio_url]).filter(Boolean)])]);
   }
 };
 useEffect(()=>{load(0).catch(()=>stats(false))},[]);
 function update(m,v){run(async()=>{await api('/rest/v1/cr_inbox?id=eq.'+m.id,{method:'PATCH',body:JSON.stringify(v)});await load(1)})}
 const values=Array.from({length:14},(_,i)=>{
 const date=new Date(Date.now()-(13-i)*86400000).toLocaleDateString('sv-SE',{timeZone:'Asia/Tehran'});
 return [date,Number(days?.find?.(r=>r.day===date)?.hits||0)]});
 const max=Math.max(1,...values.map(x=>x[1]));
 const order=conf.order||Object.keys(menus);
 return <section className="panel"><div className="strip">{tabs.map((t,i)=><button key={t} aria-pressed={i===tab} onClick={()=>{show(i);run(()=>load(i))}}>{t}</button>)}</div>
 {tab===0&&<><b>سلام ریحانه · {all.filter(x=>x.kind==='article'&&!x.hidden&&x.state==='published').length} مقاله · {all.filter(x=>x.state==='draft').length} پیش‌نویس</b>
 {!days?<p>{days===false?'آمار دریافت نشد':'در حال دریافت آمار…'}</p>:<><p>بازدید صفحات در ۱۴ روز اخیر · {values.reduce((a,x)=>a+x[1],0).toLocaleString('fa')} بار</p>
 <div className="bars" dir="ltr">{values.map(([d,v])=><div key={d} title={d+' · '+v}>{v}<i style={{height:2+58*v/max}}/>{d.slice(-2)}</div>)}</div><small>روز ماه میلادی به وقت تهران · شمارش از زمان فعال‌سازی</small></>}</>}
 {tab===1&&<><button onClick={()=>toggle(!archive)}>{archive?'بازگشت به صندوق':'بایگانی'}</button>{!mail.some(m=>m.archived===archive)&&<p>پیامی در این بخش نیست.</p>}{mail.filter(m=>m.archived===archive).map(m=><details key={m.id}><summary>{!m.seen&&'● '}{m.subject} · {m.name} · {new Date(m.created).toLocaleDateString('fa')}</summary><p dir="auto">{m.message}</p><a href={'mailto:'+encodeURIComponent(m.email)}>{m.email}</a><div className="strip"><button onClick={()=>update(m,{seen:!m.seen})}>{m.seen?'خوانده‌نشده':'خوانده شد'}</button><button onClick={()=>update(m,{archived:!m.archived})}>{archive?'بازگردانی':'بایگانی'}</button></div></details>)}</>}
 {tab===2&&<><small>ابتدا نوشته را انتخاب کنید. انتخاب رسانه روی نوشتهٔ باز اعمال می‌شود.</small><div className="library">{media.map(src=>{const audio=/\.(m4a|mp3)$/i.test(src);return <div key={src}>{audio?<audio controls preload="none" src={src}/>:<img loading="lazy" src={src} alt={src.split('/').pop()}/>}<button disabled={audio?item.kind!=='podcast':!['article','podcast'].includes(item.kind)} onClick={()=>{patch({[audio?'audio_url':'cover']:src});show(0)}}>{audio?'انتخاب صدا':'انتخاب جلد'}</button></div>})}</div></>}
 {tab===3&&<><select aria-label="زبان تنظیمات" value={lang} onChange={e=>{language(e.target.value);config(cfg(e.target.value))}}><option value="fa">فارسی</option><option value="en">English</option></select>
 <label>متن پایین صفحه<input dir="auto" value={conf.footer||''} onChange={e=>change({footer:e.target.value})}/></label>
 <label>رنگ تأکیدی<select value={conf.palette||''} onChange={e=>change({palette:e.target.value})}><option value="">اصلی</option><option value="blue">آبی</option><option value="violet">بنفش</option></select></label>
 {order.map((k,i)=><div className="strip" key={k}><label><input type="checkbox" checked={!conf.hide?.includes(k)} onChange={e=>change({hide:e.target.checked?conf.hide.filter(x=>x!==k):[...(conf.hide||[]),k]})}/>{menus[k]}</label><button disabled={!i} onClick={()=>{const a=[...order];a.splice(i,1);a.splice(i-1,0,k);change({order:a})}}>بالاتر ↑</button></div>)}
 <button onClick={()=>saveConfig(conf)}>ذخیرهٔ تنظیمات</button></>}
 </section>
}
export function Editor({item,patch}){
 const ref=useRef(null),[raw,mode]=useState(false),[hint,setHint]=useState(''),[draft,result]=useState('');
 // Sanitize before rendering imported HTML in the authenticated editor.
 useEffect(()=>{if(!raw&&ref.current&&ref.current!==document.activeElement)ref.current.innerHTML=sanitize(item.html||'',{allowedTags:[...sanitize.defaults.allowedTags,'img','details','summary'],allowedAttributes:{a:['href'],img:['src','alt']}})},[item.html,raw]);
 const prompt=(item.locale==='fa'?'یک پیش‌نویس آموزشی فارسی با تیتر، مثال و جمع‌بندی بنویس. منبع و آمار ساختگی ننویس. ':'Write an educational draft in English with headings, an example and a conclusion. Do not invent references or statistics. ')+item.title+' '+(item.description||'');
 async function assist(){
  if(!item.title)return setHint('ابتدا عنوان را بنویسید.');
  try{
   if(!window.LanguageModel||await window.LanguageModel.availability()!=='available')throw Error();
   setHint('در حال نگارش روی دستگاه…');
   const model=await window.LanguageModel.create();
   try{result(await model.prompt(prompt));setHint('متن را پیش از افزودن بررسی کنید.')}finally{model.destroy()}
  }catch{setHint('مدل محلی برای این مرورگر یا زبان آماده نیست. دستور زیر را در ChatGPT وارد کنید و پاسخ را در کادر دوم بگذارید.')}
 }
 return <><details><summary>دستیار نگارش با هوش مصنوعی</summary><button onClick={assist}>تولید روی دستگاه</button><small>{hint}</small><textarea readOnly value={prompt}/><button onClick={()=>navigator.clipboard.writeText(prompt).then(()=>setHint('دستور کپی شد.')).catch(()=>setHint('متن را دستی کپی کنید.'))}>کپی دستور</button><textarea rows={5} placeholder="پیش‌نویس پیشنهادی" value={draft} onChange={e=>result(e.target.value)}/><button disabled={!draft} onClick={()=>{const p=document.createElement('p');p.innerText=draft;patch({html:item.html+p.outerHTML});result('')}}>افزودن به انتهای متن</button></details>
 <div className="strip"><button onClick={()=>mode(!raw)}>{raw?'دیداری':'HTML'}</button>{!raw&&[['bold','پررنگ'],['italic','مورب'],['formatBlock','تیتر','h2'],['formatBlock','بند','p'],['insertUnorderedList','فهرست'],['createLink','پیوند'],['undo','برگشت']].map(([cmd,title,val])=><button key={title} onMouseDown={e=>e.preventDefault()} onClick={()=>{ref.current.focus();if(cmd==='createLink'){val=promptLink();if(!val)return}document.execCommand(cmd,false,val);patch({html:ref.current.innerHTML})}}>{title}</button>)}</div>
 {raw?<textarea rows="12" dir="ltr" value={item.html} onChange={e=>patch({html:e.target.value})}/>:<div role="textbox" aria-label="متن نوشته" dir={item.locale==='fa'?'rtl':'ltr'} className="visual" ref={ref} contentEditable suppressContentEditableWarning onDrop={e=>e.preventDefault()} onPaste={e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}} onInput={e=>patch({html:e.currentTarget.innerHTML})}/>}</>
}
function promptLink(){const v=window.prompt('https://');return /^https?:\/\//i.test(v)?v:null}
