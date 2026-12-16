export const steps=[
'Kumbuka watu wawili waliokuomba msaada. Andika ulichofanya na ujuzi uliotumia.',
'Chagua uamuzi mmoja. Linganisha njia mbili kwa muda, gharama na ushahidi.',
'Weka lengo la wiki hii na matokeo moja utakayoonyesha Ijumaa.',
'Tenga dakika kumi leo. Chagua kazi moja na uandike lini utaianza.',
'Tumia somo moja la bure kutengeneza mfano badala ya kutazama somo jingine.',
'Tengeneza sampuli moja ya kazi unayoweza kufanya kwa simu.',
'Orodhesha vifaa, muda na watu unaoweza kuwaomba ushauri bila gharama.',
'Kabla ya kutoa fedha, eleza bidhaa, mteja na chanzo cha malipo. Usipojua, simama na hakiki.',
'Muulize mtu mmoja ni kazi gani ilimchelewesha jana na kwa nini.',
'Tengeneza mfano mmoja unaopunguza muda wa kazi hiyo. Omba maoni.',
'Kwa mfano wa mauzo ya TSh 10,000 na gharama ya TSh 6,000, hesabu kilichobaki. Orodhesha gharama ulizosahau.',
'Taja kundi moja la wateja. Omba ruhusa ya kuzungumza na mmoja kuhusu tatizo lake.'
]
export function plan(scores){
 const levels=scores.map(x=>x.level)
 const low=Math.min(...levels),high=Math.max(...levels)
 const focus=levels.indexOf(low)
 return {title:low===high?'Umechagua kiwango sawa katika maeneo yote':scores[focus].sw,
 strength:low!==high&&high>=3?scores[levels.indexOf(high)].sw:null,
 action:steps[low===high&&high>=3?9:focus]}
}
export const key='itv:guest:1'
export function snapshot({model,attempt,idx,day,program,drafts,report,follow}){
 const {attempts,enrollments,evidence,projects}=model
 return JSON.stringify({attempts,enrollments:enrollments.filter(e=>e.program==='7'),evidence,projects,attempt,idx,day:program==='7'?day:1,drafts,follow,scores:report?.scores.map(s=>s.level)})
}
export function restore(raw){
 const x=JSON.parse(raw)
 if(!x||!['attempts','enrollments','evidence','projects','attempt'].every(k=>Array.isArray(x[k]))||!Number.isInteger(x.day)||x.day<1||x.day>7||!Number.isInteger(x.idx)||x.idx<0||x.idx>11||x.enrollments.some(e=>e.program!=='7'))throw Error('Invalid snapshot')
 return x
}
