import {coachReply} from '../../../lib/engine.mjs';
export async function POST(req){try{const b=await req.json();return Response.json(coachReply(b.message,b.topic))}catch{return Response.json({error:'Ujumbe haukubaliki.'},{status:400})}}
