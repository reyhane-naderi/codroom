import {cache} from 'react';
// Public browser configuration. Never use a service-role key here.
export const endpoint=process.env.SUPABASE_URL||'https://jhfxhsndourdzaianbtp.supabase.co';
export const publishable=process.env.SUPABASE_PUBLISHABLE_KEY||'sb_publishable_WdJBAabhS6tt95BOGGZR6Q_iGl5D5Sn';
// Only public rows are visible with the publishable key. Fallback to bundled articles on outage.
export const live=cache(async()=>{
 const url=endpoint,apikey=publishable;
 if(!url||!apikey?.startsWith('sb_publishable_'))return [];
 try{
 const r=await fetch(url+'/rest/v1/codroom_entries?state=eq.published&order=changed.desc',{headers:{apikey},cache:'no-store',signal:AbortSignal.timeout(4500)});
 if(r.ok)return (await r.json()).filter(row=>row.state==='published');
 }catch{}
 console.error('Codroom content unavailable');return [];
});
