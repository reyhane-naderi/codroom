import Desk from './desk';
export const metadata={title:'مدیریت کدروم',robots:{index:false,follow:false}};
export default function Page(){
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && key?.startsWith('sb_publishable_') ? <Desk url={url} apiKey={key}/> : <main className="wrap"><h1>مدیریت کدروم</h1>اتصال به سامانهٔ مدیریت هنوز فعال نشده است.</main>
}
