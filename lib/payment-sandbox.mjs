import {createHmac,timingSafeEqual} from 'node:crypto';
import {orderQuote} from './engine.mjs';
/** Local-only contract simulator; NOT a live payment provider. Events never grant DB entitlements. */
export function signEvent(raw,secret,timestamp){return createHmac('sha256',secret).update(String(timestamp)+'.'+raw).digest('hex')}
export function verifyEvent(raw,signature,secret,timestamp,now=Date.now()){
 if(typeof secret!=='string'||secret.length<32||typeof raw!=='string'||raw.length>8192||typeof signature!=='string'||!/^[a-f0-9]{64}$/.test(signature)||!Number.isSafeInteger(timestamp)||Math.abs(now-timestamp)>300000)throw Error('Invalid sandbox signature');
 const expected=signEvent(raw,secret,timestamp);if(!timingSafeEqual(Buffer.from(signature,'hex'),Buffer.from(expected,'hex')))throw Error('Invalid sandbox signature');
 const event=JSON.parse(raw);
 if(!event||typeof event.eventId!=='string'||!event.eventId||event.eventId.length>100||typeof event.orderId!=='string'||typeof event.product!=='string'||!['verified','failed','expired','refunded'].includes(event.status)||!Number.isSafeInteger(event.amount)||event.currency!=='TZS')throw Error('Invalid sandbox event');
 return event;
}
export function createSandboxOrder(id,product){
 const quote=orderQuote(product);if(typeof id!=='string'||!id||quote.amount===0)throw Error('Invalid sandbox order');
 return {...quote,id,status:'pending',eventIds:[],simulatedEntitlement:false};
}
export function applySandboxEvent(order,event){
 if(order.id!==event.orderId||order.product!==event.product||order.amount!==event.amount||order.currency!==event.currency)throw Error('Sandbox order mismatch');
 if(order.eventIds.includes(event.eventId))return order;
 const allowed={pending:['verified','failed','expired'],verified:['refunded'],failed:[],expired:[],refunded:[]};
 if(!allowed[order.status]?.includes(event.status))throw Error('Invalid sandbox transition');
 return {...order,status:event.status,eventIds:[...order.eventIds,event.eventId],simulatedEntitlement:event.status==='verified'};
}
