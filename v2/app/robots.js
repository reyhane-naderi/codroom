import {baseUrl} from '../lib/cms';
export default function robots(){const live=process.env.VERCEL_ENV==='production'&&process.env.INDEXABLE!=='0';return {rules:{userAgent:'*',allow:live?'/':undefined,disallow:live?'/api/':'/'},sitemap:`${baseUrl}/sitemap.xml`}}
