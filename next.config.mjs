export default {
  poweredByHeader:false,
  async rewrites(){return ['assessment','programs','dashboard','start/direction','start/opportunity','start/value','program/7','program/30','program/90'].map(path=>({source:'/'+path,destination:'/'}))},
  async headers(){return [{source:'/:path*',headers:[
    {key:'X-Content-Type-Options',value:'nosniff'},
    {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
    {key:'X-Frame-Options',value:'DENY'},
    {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}
  ]}]}
}
