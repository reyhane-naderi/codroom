import '@fontsource-variable/inter';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import {headers} from 'next/headers';
export const metadata={
  metadataBase:new URL('https://codroom.com'),
  title:{default:'Codroom | مجله فناوری، شبکه و امنیت',template:'%s | Codroom'},
  description:'آموزش‌های کاربردی شبکه، امنیت سایبری، برنامه‌نویسی، هوش مصنوعی و فناوری به فارسی و انگلیسی.',
  applicationName:'Codroom',
  icons:{icon:[{url:'/favicon.ico',sizes:'48x48'},{url:'/icon-192.png',type:'image/png',sizes:'192x192'}],apple:'/apple-touch-icon.png'},
  openGraph:{type:'website',siteName:'Codroom',title:'Codroom | فناوری، فراتر از خبر',description:'آموزش‌های کاربردی شبکه، امنیت، برنامه‌نویسی و هوش مصنوعی.',url:'https://codroom.com/fa',images:[{url:'/opengraph-image.png',width:1200,height:630,alt:'Codroom technology magazine'}]},
  twitter:{card:'summary_large_image'}
};
export default async function RootLayout({children}){const locale=(await headers()).get('x-codroom-locale')==='en'?'en':'fa';return <html lang={locale} dir={locale==='fa'?'rtl':'ltr'} suppressHydrationWarning><body>{children}</body></html>}
