import {endpoint,publishable} from '../../lib/live';
import Desk from './desk';
export const metadata={title:'مدیریت کدروم',robots:{index:false,follow:false}};
export default function Page(){
  const url=endpoint,key=publishable;
  return url && key?.startsWith('sb_publishable_') ? <Desk url={url} apiKey={key}/> : <main className="wrap"><h1>مدیریت کدروم</h1>اتصال به سامانهٔ مدیریت هنوز فعال نشده است.</main>
}
