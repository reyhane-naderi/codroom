'use client';
const rest='https://jhfxhsndourdzaianbtp.supabase.co/rest/v1/',apikey='sb_publishable_WdJBAabhS6tt95BOGGZR6Q_iGl5D5Sn';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {words} from '../lib/i18n';
export function Logo(){return <span className="logo"><span className="logo-icon">&lt;<i>/</i>&gt;</span><span>cod<span className="logo-accent">room</span><b>.</b></span></span>}
export default function Header({locale,categories=[],site={}}){const t=words[locale],pathname=usePathname(),[open,setOpen]=useState(false),[theme,setTheme]=useState('light');useEffect(()=>{const stored=localStorage.getItem('codroom-theme');const value=stored|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');setTheme(value);document.documentElement.dataset.theme=value;document.documentElement.lang=locale;document.documentElement.dir=locale==='fa'?'rtl':'ltr'},[locale]);const toggle=()=>{const v=theme==='dark'?'light':'dark';setTheme(v);document.documentElement.dataset.theme=v;localStorage.setItem('codroom-theme',v)}; useEffect(()=>{
 if(!pathname||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
 fetch(rest+'rpc/cr_visit',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:'{}',keepalive:true}).catch(()=>{});
 },[pathname]);
 const settings=site.settings||{};
 useEffect(()=>{
 const colors={blue:['#165cb1','#8abfff'],violet:['#6938a4','#d7adff']};
 const root=document.documentElement;
 const color=colors[settings.palette]?.[theme==='dark'?1:0];
 if(color)root.style.setProperty('--accent',color);else root.style.removeProperty('--accent');
 return ()=>root.style.removeProperty('--accent');
 },[settings.palette,theme]);
 const nav=[...categories.filter(c=>!c.parent&&(c.count>0||categories.some(x=>x.parent===c.id&&x.count>0))).map(c=>({name:c.name,url:`category/${c.slug}`,children:categories.filter(x=>x.parent===c.id&&x.count>0)})),{name:t.articles,url:'articles'},{name:t.tools,url:'tools'},{name:t.podcast,url:'podcast'},{name:t.shop,url:'shop'},{name:t.about,url:'about'},{name:t.contact,url:'contact'}].filter(n=>!settings.hide?.includes(n.url)).sort((a,b)=>(settings.order||[]).indexOf(a.url)-(settings.order||[]).indexOf(b.url));return <header className="header"><div className="masthead wrap"><Link aria-label={t.home} href={`/${locale}`}><Logo/></Link><form className="search" action={`/${locale}/articles`}><input name="q" type="search" aria-label={t.search} placeholder={t.searchPlaceholder}/><button aria-label={t.search}>⌕</button></form><div className="header-actions"><Link className="lang" href={`/${locale==='fa'?'en':'fa'}${/^\/(fa|en)\/(tools|articles|about|contact|shop)(?:\/|$)/.test(pathname)?pathname.slice(3):''}`}>{locale==='fa'?'EN':'FA'}</Link><button className="icon-btn" onClick={toggle} aria-label={theme==='dark'?t.light:t.dark}>{theme==='dark'?'☀':'☾'}</button><button className="icon-btn menu-btn" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={t.menu}>☰</button></div></div><div className={`navline ${open?'open':''}`}><nav className="wrap" aria-label={t.menu}><Link className={pathname===`/${locale}`?'active':''} href={`/${locale}`}>{t.home}</Link>{nav.map((n)=>n.children?.length?<details className="nav-dropdown" key={n.url}><summary>{n.name} <span>⌄</span></summary><div className="dropdown-panel"><Link href={`/${locale}/${n.url}`}>{n.name} ↗</Link>{n.children.map(c=><Link key={c.id} href={`/${locale}/category/${c.slug}`}>{c.name}</Link>)}</div></details>:<Link key={n.url} href={`/${locale}/${n.url}`}>{n.name}</Link>)}</nav></div></header>}
