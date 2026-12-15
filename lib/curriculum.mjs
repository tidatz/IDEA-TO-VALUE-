const seven=['Who am I?|Tambua uwezo ulionao|Andika ujuzi na mifano ya vitendo|Orodha ya uwezo',
'My Current Reality|Tambua mazingira yako|Andika rasilimali, muda na vikwazo|Ramani ya hali ya sasa',
'Skills & Resources|Tambua ujuzi na rasilimali|Chagua ujuzi mmoja wa kuendeleza|Orodha ya rasilimali',
'Money & Value|Elewa thamani|Tambua tatizo unaloweza kusaidia kulitatua|Value map',
'Real Opportunities|Jifunze kuhakiki fursa|Tumia orodha ya ukaguzi wa fursa bila malipo|Checklist ya fursa',
'My Idea|Tengeneza wazo|Eleza tatizo, mteja na suluhisho|Value idea',
'Action Plan|Panga hatua zinazofuata|Andika mpango wa wiki inayofuata|Roadmap'];
const thirty=['Roadmap','Tatizo','Mteja','Utafiti','Ushindani','Validation','Chagua mradi','Skill gap','Mpango wa kujifunza','Zana','Mazoezi I','Mazoezi II','Mini project','Competency review','Suluhisho','Value proposition','Product plan','Prototype I','Prototype II','Testing','Improvements','Positioning','Bei na gharama','Offer','Sales communication','Customer acquisition','Launch experiment','Feedback','Review','Portfolio & roadmap'];
const ninety=[
['Reset','Identity','Direction','Constraints','Goals','Habits','Weekly review'],
['Capability','Skill gap','Tools','Practice','Prototype','Feedback','Review'],
['Market','Customer','Problem','Interview','Competitor','Offer','Review'],
['Execution','Action plan','Build','Test','Improve','Document','Review'],
['Month 1 review','Plan Month 2'],
['Acquisition strategy','Audience','Message','Channel','Content','Consent outreach','Review'],
['Offer design','Price','Costs','Sales ethics','Sales practice','Experiment','Review'],
['Customer experience','Delivery','Quality','Support','Feedback','Retention','Review'],
['Money records','Income','Expenses','Profit','Budget','Risk','Review'],
['Month 2 review','Plan Month 3'],
['Work systems','Workflow map','Priorities','Time','Process checklist','Quality','Review'],
['Productivity','Manual first','Automation ideas','Risk check','Approval','Test process','Review'],
['Growth','Market learning','New ideas','Capacity','Partnership','Growth experiment','Review'],
['Sustainability','Resources','Recovery','Risk reduction','Learning','Documentation','Review'],
['Final portfolio','Growth roadmap']].flat();
const make=(name,n)=>({day:n,title:name,objective:'Chunguza '+name+' kwa kuzingatia mazingira na rasilimali ulizonazo.',lesson:'Eleza dhana hii kwa maneno yako. Tambua hatua moja inayowezekana bila gharama mpya; tumia mfano wa mradi au maisha halisi.',action:'Andika au onyesha mfano mmoja wa '+name+'. Ikiwezekana, pata maoni kwa idhini ya mhusika. Usitoe fedha bila kuamua mwenyewe.',evidence:'Andika ulichofanya, ulichojifunza na hatua inayofuata.',rubric:['Lengo linaeleweka','Ushahidi unaonyesha kitendo','Hatua inayofuata ni halisi'],time:'15–45 min'});
export const curriculum={
'7':seven.map((x,i)=>{const [title,objective,action,evidence]=x.split('|');return {...make(title,i+1),title,objective,action,evidence}}),
'30':thirty.map((x,i)=>make(x,i+1)),
'90':ninety.map((x,i)=>make(x,i+1))};
export const programInfo=[{id:'7',name:'Discover Yourself',desc:'Jitambue na jenga msingi',price:0},{id:'30',name:'Create Your Value',desc:'Jenga suluhisho na lifanyie majaribio',price:15000},{id:'90',name:'Transform Your Life',desc:'Jenga mifumo ya maendeleo',price:30000}];

const foundation=[
['Uwezo ninaotumia','Kazi inayoonekana rahisi kwako inaweza kuwa ngumu kwa mtu mwingine. Mfano: ukipanga oda za jirani kwenye simu, unatumia ujuzi wa kupanga taarifa.','Andika matukio mawili: nani aliomba msaada, ulifanya nini, na nini kilibadilika? Usitumie majina halisi.','Matukio mawili na ujuzi mmoja unaojirudia'],
['Muda wangu halisi','Mpango unaanza na muda ulionao. Kama una dakika 15 baada ya kazi, panga kazi moja ndogo badala ya kozi nzima.','Chora ratiba ya kesho. Chagua dakika 15 na muda mbadala ukipata dharura.','Nyakati mbili na kazi moja inayowezekana'],
['Ninaweza kuonyesha nini?','Sampuli inaeleza zaidi ya kauli. Badala ya kusema unaweza kupanga oda, tengeneza jedwali lenye oda tatu za mfano.','Tumia ujuzi wa siku ya kwanza kuunda mfano kwa kifaa ulicho nacho. Eleza sehemu unayotaka kuboresha.','Mfano wa kazi, zana na jambo la kuboresha'],
['Tatizo lenye maana','Thamani inaweza kuwa muda uliookolewa au makosa yaliyopungua. Jedwali linaweza kumsaidia muuzaji kuona oda ambazo hajapeleka.','Omba ruhusa kumhoji mtu mmoja. Uliza kuhusu mara ya mwisho alipokutana na tatizo hilo. Andika alichosema tofauti na mawazo yako.','Tatizo, athari na ushahidi au swali lililobaki'],
['Kabla ya kuamini fursa','Tangazo linalodai mapato ya uhakika si ushahidi. Tofautisha anayelipia bidhaa na anayeombwa kulipia kujiunga.','Chagua tangazo bila kubofya kiungo. Nani analipa? Anapata nini? Gharama ni zipi? Ni taarifa gani unaweza kuhakiki kwa njia huru?','Majibu manne na sababu ya kuendelea kuchunguza au kusitisha'],
['Wazo linalojaribika','Wazo zuri lina mtumiaji na matokeo yanayoweza kuonekana. Mfano: nitamsaidia muuzaji kufuatilia oda kwa orodha moja ya kila siku.','Jaza: Ninamsaidia ___ kufanya ___ kwa kutumia ___. Eleza namna ya kujua kama imesaidia.','Sentensi ya wazo na kipimo kimoja'],
['Jaribio la wiki ijayo','Lengo la jaribio ni kujifunza. Mtu akikataa sampuli, uliza kwa hiari yake nini hakikumfaa. Kutouza si kushindwa kujifunza.','Panga siku ya kuonyesha sampuli, siku ya kukusanya maoni na siku ya kuiboresha. Weka njia mbadala bila gharama.','Ratiba ya hatua tatu, kipimo cha mafanikio na mpango mbadala']
]
foundation.forEach(([title,lesson,action,evidence],i)=>Object.assign(curriculum['7'][i],{title,lesson,action,evidence,rubric:[evidence,'Mfano unatokana na kitendo chako','Umeeleza ulichojifunza bila kutoa taarifa binafsi']}))
