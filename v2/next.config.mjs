const config = {
  poweredByHeader: false,
  async headers() { return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},{key:'X-Frame-Options',value:'DENY'}]}] },
  async redirects() { return [
    {source:'/',destination:'/fa',permanent:false},
    ...Object.entries({news:'category/technology-news',blog:'articles',tutorials:'articles',education:'articles',domains:'shop',store:'shop',about:'about',contact:'contact'}).map(([old,to])=>({source:`/${old}`,destination:`/fa/${to}`,permanent:true}))
  ] }
};
export default config;
