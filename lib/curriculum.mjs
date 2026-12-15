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
