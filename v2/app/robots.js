import {baseUrl} from '../lib/cms';
export default function robots(){return {rules:{userAgent:'*',allow:process.env.INDEXABLE==='1'?'/':undefined,disallow:process.env.INDEXABLE==='1'?'/api/':'/'},sitemap:`${baseUrl}/sitemap.xml`}}
