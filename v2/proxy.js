import {NextResponse} from 'next/server';
// Set the locale on the initial HTML response, before JavaScript executes.
export function proxy(request){const h=new Headers(request.headers);const locale=request.nextUrl.pathname.split('/')[1];h.set('x-codroom-locale',locale==='en'?'en':'fa');return NextResponse.next({request:{headers:h}})}
export const config={matcher:['/fa/:path*','/en/:path*']};
