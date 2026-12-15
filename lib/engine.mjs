export const VERSION='pilot-1';
export const dimensions=[
['identity','Kujitambua','Self-awareness','Ninaweza kueleza uwezo na mapendeleo yangu.'],
['decisions','Maamuzi','Decision making','Ninaweza kuangalia taarifa kabla ya kufanya uamuzi.'],
['direction','Mwelekeo','Life direction','Nina lengo linaloeleweka na hatua ndogo ya kuanza.'],
['discipline','Nidhamu','Self-discipline','Ninaweza kuendeleza mpango mdogo kwa utaratibu.'],
['learning','Kujifunza','Learning readiness','Ninaweza kujifunza kwa kutumia rasilimali nilizonazo.'],
['skills','Ujuzi','Skills & talent','Nina ujuzi ninaoweza kuonyesha kwa vitendo.'],
['resources','Rasilimali','Resources','Ninaweza kutambua na kutumia rasilimali nilizonazo.'],
['opportunity','Uhakiki wa fursa','Opportunity literacy','Ninaweza kuhakiki fursa kabla ya kutoa pesa au taarifa.'],
['problem','Kutatua matatizo','Problem solving','Ninaweza kutambua tatizo na kupendekeza suluhisho.'],
['value','Kuunda thamani','Value creation','Ninaweza kuunda kitu kinachomsaidia mtu mwingine.'],
['money','Maarifa ya pesa','Money literacy','Ninaweza kutofautisha gharama, mapato na faida.'],
['market','Soko','Market readiness','Ninaweza kutambua watu wanaohitaji suluhisho.']];
export const answers=['Bado sijaanza','Ninaanza kujifunza','Nina uwezo wa msingi','Ninaweza kuonyesha kwa vitendo'];
export const prices=Object.freeze({report:3000,'30':15000,'90':30000,membership:5000,'7':0});
export const pathways=['Huduma za kidigitali','Bidhaa za kidigitali','Bidhaa za kimwili','Huduma za kitaalamu','Biashara iliyopo'];
export const tracks=['Zero to capability','Skill to income','Idea to business','Business to system','Career & personal growth'];
export function score(input){
 if(!Array.isArray(input)||input.length!==dimensions.length||input.some(v=>!Number.isInteger(v)||v<1||v>4))throw Error('Majibu 12 halali yanahitajika.');
 const scores=dimensions.map(([id,sw,en],i)=>({id,sw,en,level:input[i],percent:Math.round((input[i]-1)*100/3)}));
 const priority=[...scores].sort((a,b)=>a.level-b.level).slice(0,3);
 return {version:VERSION,kind:'self-report-pilot',scores,priority:priority.map(x=>x.id),recommendation:priority[0].id==='opportunity'?'Hakiki fursa kwa orodha ya maswali kabla ya kutoa fedha.':'Anza Foundation Challenge na kazi ndogo inayolingana na mazingira yako.',disclaimer:'Tathmini ya kujitathmini, haijathibitishwa kisayansi; si utambuzi wa afya au kipimo cha thamani yako.'}
}
export function orderQuote(product){if(typeof product!=='string'||!Object.hasOwn(prices,product))throw Error('Bidhaa haipo.');return {product,amount:prices[product],currency:'TZS',mode:'sandbox',charge:false}}
export function canEnroll(program,entitlements=[]){return program==='7'||(['30','90'].includes(program)&&entitlements.includes(program))}
export function validateEvidence(text){if(typeof text!=='string'||text.trim().length<10||text.length>4000)throw Error('Andika ushahidi wa herufi 10–4000.');return text.trim()}
export function reviewStatus(reviews,dayCount){return Array.from({length:dayCount},(_,i)=>reviews[i+1]==='approved').every(Boolean)}
export function coachReply(message,topic='foundation'){
 if(typeof message!=='string'||!message.trim()||message.length>1000)throw Error('Ujumbe usizidi herufi 1,000.');
 const t=message.toLowerCase();
 if(/(kujiua|kujidhuru|suicide|kill myself|self.harm)/.test(t))return {mode:'safety',text:'Pole kwa hali unayopitia. Tafuta mtu unayemwamini au mtaalamu wa afya sasa; ikiwa uko katika hatari ya haraka, wasiliana na huduma za dharura za eneo lako. Coach hii si huduma ya dharura.'};
 if(/(loan|mkopo|crypto|forex|pesa za haraka|guarantee|faida ya uhakika)/.test(t))return {mode:'curated',text:'Hakuna faida ya uhakika. Kabla ya kutumia fedha, hakiki chanzo, gharama, hatari na masharti. Usitumie fedha muhimu kwa maisha kwa zoezi hili.'};
 const tips={foundation:'Andika ujuzi mmoja, rasilimali moja na hatua ya dakika 15 unayoweza kufanya leo.',value:'Chagua tatizo moja. Uliza mtu mmoja kwa idhini yake kama tatizo hilo linamsumbua; andika ulichojifunza.',money:'Andika gharama na mapato ya mfano bila taarifa nyeti. Tofautisha mapato na faida.'};
 return {mode:'curated',text:tips[topic]||tips.foundation};
}
