import {cache} from 'react';
// Only public rows are visible with the publishable key. Fallback to bundled articles on outage.
export const live=cache(async()=>{
 const url=process.env.SUPABASE_URL,apikey=process.env.SUPABASE_PUBLISHABLE_KEY;
 if(!url||!apikey?.startsWith('sb_publishable_'))return [];
 try{
 const r=await fetch(url+'/rest/v1/codroom_entries?state=eq.published&order=changed.desc',{headers:{apikey},cache:'no-store',signal:AbortSignal.timeout(4500)});
 if(r.ok)return (await r.json()).filter(row=>row.state==='published');
 }catch{}
 console.error('Codroom content unavailable');return [];
});
