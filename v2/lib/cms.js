import 'server-only';
import {cache} from 'react';
import sanitizeHtml from 'sanitize-html';
export const baseUrl=process.env.SITE_URL||'https://codroom.com';
const empty={site:{},categories:[],posts:[],podcasts:[],products:[],shop:{},connected:false};
// WordPress is the only public content source. Draft JSON is never read by the application.
const request=async(path,params)=>{if(!process.env.WP_URL)return null;try{const url=new URL(`${process.env.WP_URL.replace(/\/$/,'')}/wp-json/codroom/v1/${path}`);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));const response=await fetch(url,{next:{revalidate:120},signal:AbortSignal.timeout(6000)});return response.ok?await response.json():null}catch{return null}};
export const getContent=cache(async(locale,page=1,search='',category='')=>{const data=await request('content',{lang:locale,limit:30,page,search,...(category?{category}:{})});if(data?.site?.local_preview&&(process.env.ALLOW_LOCAL_DRAFT_PREVIEW!=='1'||process.env.INDEXABLE==='1'))return empty;return data?{...empty,...data,connected:true}:empty});
export const getEntry=cache(async(locale,kind,slug)=>{const data=await getContent(locale);if(!data.connected)return null;return request(`${kind}/${encodeURIComponent(slug)}`,{lang:locale});});
export function clean(html=''){return sanitizeHtml(html||'',{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','details','summary','h1','h2','h3','pre','code'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,img:['src','alt','width','height','loading'],a:['href','rel'],code:['class']},allowedSchemes:['https','http','mailto'],transformTags:{img:(tagName,attribs)=>({tagName,attribs:{...attribs,loading:'lazy'}}),a:(tagName,attribs)=>({tagName,attribs:{...attribs,rel:'noopener noreferrer'}})}})}
export function plain(html=''){return sanitizeHtml(String(html||''),{allowedTags:[],allowedAttributes:{}}).replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');}
export function safeUrl(url){try{let u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
export function jsonLd(data){return JSON.stringify(data).replace(/</g,'\\u003c')}
