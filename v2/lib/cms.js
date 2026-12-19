import 'server-only';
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
const covers={'network-infrastructure':'network','cybersecurity':'cybersecurity','programming-development':'development','artificial-intelligence':'server-room','technology-people':'learning'};
function bundledContent(locale,page=1,search='',category=''){
  let id=1;
  const categories=taxonomy.flatMap(root=>{const rid=id++;return [{id:rid,parent:0,slug:root.slug,name:root[locale],translation_slug:root.slug,description:'',count:0},...root.children.map(c=>({id:id++,parent:rid,slug:c.slug,name:c[locale],translation_slug:c.slug,description:'',count:0}))]});
  const rows=[...drafts,...extraContent];
  const posts=rows.filter(x=>x.locale===locale&&['draft','published'].includes(x.status)).map((x,i)=>{
    const cat=categories.find(c=>`${c.slug}-${locale}`===x.category),parent=categories.find(c=>c.id===cat?.parent);
    if(cat)cat.count++;if(parent)parent.count++;
    return {id:i+1,slug:x.slug,title:x.title,excerpt:x.description,content:x.html,date:null,modified:null,meta_description:x.description,category_ids:cat?[cat.id]:[],image:{url:`/editorial/${covers[parent?.slug]||'learning'}.webp`,alt:''},featured:[0,12,23].includes(i),recommended:[1,15,28].includes(i),translation_slug:x.translation_slug,lang:locale};
  });
  const query=String(search).trim().toLowerCase(),catId=Number(category);
  const ids=new Set([catId,...categories.filter(c=>c.parent===catId).map(c=>c.id)]);
  const filtered=posts.filter(p=>(!query||`${p.title} ${p.excerpt} ${plain(p.content)}`.toLowerCase().includes(query))&&(!category||p.category_ids.some(id=>ids.has(id))));
  const limit=30;
  return {...empty,site:{profile_image:'/reyhane-profile.webp',contact_email:'Reyhane.naderinejad@gmail.com'},categories,posts:filtered.slice((page-1)*limit,page*limit),posts_pages:Math.max(1,Math.ceil(filtered.length/limit)),podcasts_pages:0,shop:{checkout_enabled:false},connected:false};
}
const request=async(path,params)=>{if(!process.env.WP_URL)return null;try{const url=new URL(`${process.env.WP_URL.replace(/\/$/,'')}/wp-json/codroom/v1/${path}`);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));const response=await fetch(url,{next:{revalidate:120},signal:AbortSignal.timeout(6000)});return response.ok?await response.json():null}catch{return null}};
export const getContent=cache(async(locale,page=1,search='',category='')=>{if(bundledContentEnabled())return bundledContent(locale,page,search,category);const data=await request('content',{lang:locale,limit:30,page,search,...(category?{category}:{})});if(data?.site?.local_preview&&(process.env.ALLOW_LOCAL_DRAFT_PREVIEW!=='1'||process.env.INDEXABLE==='1'))return empty;return data?{...empty,...data,connected:true}:empty});
export const getEntry=cache(async(locale,kind,slug)=>{if(bundledContentEnabled()){if(kind!=='article')return null;const first=bundledContent(locale);for(let page=1;page<=first.posts_pages;page++){const found=(page===1?first:bundledContent(locale,page)).posts.find(p=>p.slug===slug);if(found)return found;}return null;}const data=await getContent(locale);if(!data.connected)return null;return request(`${kind}/${encodeURIComponent(slug)}`,{lang:locale});});
export function clean(html=''){return sanitizeHtml(html||'',{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','details','summary','h1','h2','h3','pre','code'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','width','height','loading'],a:['href','rel'],code:['class']},allowedSchemes:['https','http','mailto'],transformTags:{img:(tagName,attribs)=>({tagName,attribs:{...attribs,loading:'lazy'}}),a:(tagName,attribs)=>({tagName,attribs:{...attribs,rel:'noopener noreferrer'}})}})}
export function plain(html=''){return sanitizeHtml(String(html||''),{allowedTags:[],allowedAttributes:{}}).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');}
export function safeUrl(url){if(typeof url==='string'&&(/^\/editorial\/(network|cybersecurity|development|server-room|learning|podcast)\.webp$/.test(url)||url==='/reyhane-profile.webp'))return url;try{let u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
export function jsonLd(data){return JSON.stringify(data).replace(/</g,'\\u003c')}
