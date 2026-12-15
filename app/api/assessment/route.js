import {score} from '../../../lib/engine.mjs';
export async function POST(req){try{const body=await req.json();return Response.json(score(body.answers))}catch{return Response.json({error:'Majibu 12 halali yanahitajika.'},{status:400})}}
