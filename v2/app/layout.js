import '@fontsource-variable/inter';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import {headers} from 'next/headers';
export const metadata={title:{default:'Codroom',template:'%s | Codroom'},description:'Technology, learning and practical tools.',applicationName:'Codroom'};
export default async function RootLayout({children}){const locale=(await headers()).get('x-codroom-locale')==='en'?'en':'fa';return <html lang={locale} dir={locale==='fa'?'rtl':'ltr'} suppressHydrationWarning><body>{children}</body></html>}
