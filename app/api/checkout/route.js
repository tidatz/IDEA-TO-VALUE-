import {orderQuote} from '../../../lib/engine.mjs';
export async function POST(req){try{const {product}=await req.json();return Response.json({...orderQuote(product),status:'not_charged',live:false,message:'Quotation only. No payment provider connected or entitlement granted.'})}catch{return Response.json({error:'Bidhaa haipo.'},{status:400})}}
