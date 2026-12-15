export const dynamic='force-dynamic';
export function GET(){
 const url=!!process.env.NEXT_PUBLIC_SUPABASE_URL;
 const key=!!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 const configuration=url&&key?'configured':url||key?'incomplete':'absent';
 return Response.json({
  status:url===key?'ok':'misconfigured',app:'IDEA TO VALUE',
  mode:url&&key?'connected-config':'preview',supabaseConfiguration:configuration,
  payments:'disabled',ai:'curated'
 },{status:url===key?200:503,headers:{'Cache-Control':'no-store'}});
}
