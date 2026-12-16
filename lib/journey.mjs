export const scenarios=[
 ['Unataka kuanza lakini huna mtaji. Una nini sasa?',['Nina simu tu','Nina ujuzi lakini sina sampuli','Nina kazi niliyowahi kufanya'],['Andika jambo moja ulilomsaidia mtu kwa simu.','Tengeneza sampuli ndogo kwa ujuzi huo.','Andika tatizo ulilotatua na kilichobadilika.']],
 ['Unapokea kiungo kinachoahidi faida ya haraka. Unachunguza nini kwanza?',['Idadi ya waliojiunga','Picha za malipo','Chanzo cha mapato na gharama'],['Umaarufu si ushahidi. Tambua bidhaa na mtu anayeilipia kabla ya kuamua.','Picha zinaweza kupotosha. Tafuta ushahidi huru bila kutoa taarifa zako.','Andika gharama na hatari ambazo bado hujathibitisha.']],
 ['Umeunda sampuli. Umefanya nini hadi sasa?',['Sijaionyesha mtu','Nimepata maoni','Nimeiboresha tayari'],['Omba ruhusa ya kuonyesha mfano wako kwa mtu mmoja anayehitaji msaada.','Chagua maoni moja na badilisha sehemu moja ya sampuli.','Linganisha matoleo mawili na uulize lipi linatatua tatizo vizuri zaidi.']]
]
export function branch(a){
 if(a[7]<=2||a[1]===1)return 1
 return a[5]>=3&&a[0]>=2?2:0
}
export function nextTask(n,entries,reviews,last){
 const days=new Set(entries.map(e=>e.day))
 const approved=new Set(entries.filter(e=>reviews.some(r=>r.evidence_id===e.id&&r.status==='approved')).map(e=>e.day))
 const revise=entries.find(e=>!approved.has(e.day)&&reviews.some(r=>r.evidence_id===e.id&&r.status==='revise')&&!entries.some(x=>x.day===e.day&&x.created_at>e.created_at))
 const list=Array.from({length:n},(_,i)=>i+1)
 return {day:revise?.day||(!days.has(last)?last:list.find(d=>!days.has(d)))||last,count:days.size,revision:!!revise}
}
