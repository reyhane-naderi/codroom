import 'server-only';
import {live} from './live';
import {cache} from 'react';
import sanitizeHtml from 'sanitize-html';
import drafts from '../content/wordpress-drafts.json';
import taxonomy from '../wordpress/codroom-core/categories.json';
import {extraContent} from './extra-content';
export const baseUrl=process.env.SITE_URL||'https://codroom.com';
const empty={site:{},categories:[],posts:[],podcasts:[],products:[],shop:{},connected:false};
// WordPress takes over when WP_URL is configured. Until then the reviewed,
// bundled bilingual starter library powers both preview and production.
const bundledContentEnabled=()=>!process.env.WP_URL;
async function bundledContent(locale,page=1,search='',category=''){
  let id=1;
  const categories=taxonomy.flatMap(root=>{const rid=id++;return [{id:rid,parent:0,slug:root.slug,name:root[locale],translation_slug:root.slug,description:'',count:0},...root.children.map(c=>({id:id++,parent:rid,slug:c.slug,name:c[locale],translation_slug:c.slug,description:'',count:0}))]});
  const current=(await live()).filter(r=>r.slug.endsWith('-'+locale));
  const settings=current.find(x=>x.slug==='studio-settings-'+locale)?.data;
  const about=current.find(r=>r.data.kind==='about')?.data.html;
  for(const {data:c} of current.filter(r=>r.data.kind==='category')){
    const old=categories.find(x=>x.slug===c.key);
    if(old)old.name=c.title;
    else categories.push({id:id++,parent:0,name:c.title,slug:c.key,count:0,translation_slug:c.key});
  }
  const rows=[...current.filter(r=>r.data.kind==='article'&&!r.data.hidden).map(r=>({...r.data,slug:r.slug,status:'published',modified:r.changed})),
    ...[...drafts,...extraContent].filter(x=>!current.some(r=>r.slug===x.slug))];
  const podcasts=current.filter(r=>r.data.kind==='podcast').map(({slug,data:x,changed},i)=>({...x,id:50000+i,slug,lang:locale,excerpt:x.description,content:x.html,seo:x.seo,noindex:x.noindex,meta_description:x.meta||x.description,date:changed,modified:changed,image:{url:x.cover,alt:x.alt||x.title},category_ids:[]}));
  const posts=rows.filter(x=>x.locale===locale&&['draft','published'].includes(x.status)).map((x,i)=>{
    const cat=categories.find(c=>`${c.slug}-${locale}`===x.category),parent=categories.find(c=>c.id===cat?.parent);
    if(cat)cat.count++;if(parent)parent.count++;
    return {id:i+1,slug:x.slug,title:x.title,excerpt:x.description,content:x.html,date:x.modified||null,modified:x.modified||null,seo:x.seo,noindex:x.noindex,meta_description:x.meta||x.description,category_ids:cat?[cat.id]:[],image:{url:x.cover||`/cover-${x.slug.replace(/-(fa|en)$/,'')}.webp`,alt:x.alt||plain(x.title)},featured:x.featured??[0,12,23].includes(i),recommended:x.recommended??[1,15,28].includes(i),translation_slug:x.translation_slug,lang:locale};
  });
  const query=String(search).trim().toLowerCase(),catId=Number(category);
  const ids=new Set([catId,...categories.filter(c=>c.parent===catId).map(c=>c.id)]);
  const filtered=posts.filter(p=>(!query||`${p.title} ${p.excerpt} ${plain(p.content)}`.toLowerCase().includes(query))&&(!category||p.category_ids.some(id=>ids.has(id))));
  const limit=30;
  return {...empty,site:{about,settings,footer_text:settings?.footer,profile_image:'/reyhane-profile.webp',contact_email:'Reyhane.naderinejad@gmail.com'},categories,posts:filtered.slice((page-1)*limit,page*limit),posts_pages:Math.max(1,Math.ceil(filtered.length/limit)),podcasts:podcasts.slice((page-1)*limit,page*limit),podcasts_pages:Math.ceil(podcasts.length/limit),shop:{checkout_enabled:false},connected:false};
}
const request=async(path,params)=>{if(!process.env.WP_URL)return null;try{const url=new URL(`${process.env.WP_URL.replace(/\/$/,'')}/wp-json/codroom/v1/${path}`);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));const response=await fetch(url,{next:{revalidate:120},signal:AbortSignal.timeout(6000)});return response.ok?await response.json():null}catch{return null}};
export const getContent=cache(async(locale,page=1,search='',category='')=>{if(bundledContentEnabled())return bundledContent(locale,page,search,category);const data=await request('content',{lang:locale,limit:30,page,search,...(category?{category}:{})});if(data?.site?.local_preview&&(process.env.ALLOW_LOCAL_DRAFT_PREVIEW!=='1'||process.env.INDEXABLE==='1'))return empty;return data?{...empty,...data,connected:true}:empty});
export const getEntry=cache(async(locale,kind,slug)=>{if(bundledContentEnabled()){const first=await bundledContent(locale);const list=kind==='podcast'?'podcasts':'posts';for(let page=1;page<=first[list+"_pages"];page++){const found=(page===1?first:await bundledContent(locale,page))[list].find(p=>p.slug===slug);if(found)return found;}return null;}const data=await getContent(locale);if(!data.connected)return null;return request(`${kind}/${encodeURIComponent(slug)}`,{lang:locale});});
export function clean(html=''){return sanitizeHtml(html||'',{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','details','summary','h1','h2','h3','pre','code'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','width','height','loading'],a:['href','rel'],code:['class']},allowedSchemes:['https','http','mailto'],transformTags:{img:(tagName,attribs)=>({tagName,attribs:{...attribs,loading:'lazy'}}),a:(tagName,attribs)=>({tagName,attribs:{...attribs,rel:'noopener noreferrer'}})}})}
export function plain(html=''){return sanitizeHtml(String(html||''),{allowedTags:[],allowedAttributes:{}}).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');}
export function safeUrl(url){if(typeof url==='string'&&(/^\/editorial\/(network|cybersecurity|development|server-room|learning|podcast)\.webp$/.test(url)||/^\/covers\/[a-z0-9-]+\.png$/.test(url)||/^\/cover-[a-z0-9-]+\.webp$/.test(url)||url==='/reyhane-profile.webp'||url==='/opengraph-image.png'))return url;try{let u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
export function jsonLd(data){return JSON.stringify(data).replace(/</g,'\\u003c')}
