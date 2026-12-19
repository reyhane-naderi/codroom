// Render the original bilingual Markdown into HTML WordPress can import. This writes drafts only.
import fs from 'node:fs/promises';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
const input=JSON.parse(await fs.readFile(new URL('../content/articles.json',import.meta.url),'utf8'));
const categories=JSON.parse(await fs.readFile(new URL('../wordpress/codroom-core/categories.json',import.meta.url),'utf8'));
const rows=[];const slugs=new Set(input.map(x=>x.slug));
if(input.length<30||slugs.size!==input.length)throw Error('Missing or duplicated topics');
for(const article of input){
 if(article.status!=='draft'||article.publishedAt!==null||article.updatedAt!==null)throw Error(`Unsafe status/date: ${article.slug}`);
 const root=categories.find(c=>c.slug===article.category);if(!root||!root.children.some(c=>c.slug===article.subcategory))throw Error(`Unknown taxonomy ${article.category}/${article.subcategory}`);
 for(const locale of ['fa','en']){const p=article.translations[locale];if(!p.title||!p.description||!p.bodyMarkdown||!article.sourceLinks.length)throw Error(`Incomplete ${article.slug} ${locale}`);
 const html=sanitizeHtml(marked.parse(p.bodyMarkdown),{allowedTags:[...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','pre','code','table','thead','tbody','tr','td','th'],allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,code:['class'],img:['src','alt']},allowedSchemes:['https','http','mailto']});
 rows.push({slug:`${article.slug}-${locale}`,translation_slug:`${article.slug}-${locale==='fa'?'en':'fa'}`,title:p.title,description:p.description,html,category:`${article.subcategory}-${locale}`,locale,status:'draft',related:article.relatedSlugs||[]});}}
await fs.writeFile(new URL('../content/wordpress-drafts.json',import.meta.url),JSON.stringify(rows,null,2));console.log(`Prepared ${rows.length} separate draft posts (${input.length} bilingual topics).`);
