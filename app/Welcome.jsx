export default function Welcome({tr,navigate,landing,g,resume,label}){
 return <section className="intro">
 <div className="copy">
 <h1>{resume?tr('Karibu tena.','Welcome back.'):landing?g[0]:<>{tr('Unajua','What can you')} <em>{tr('kufanya nini?','do well?')}</em></>}</h1>
 <p>{resume?label:landing?g[1]:tr('Jibu maswali 12 kuhusu maisha yako ya kila siku. Utapata zoezi la kujaribu leo.','Answer 12 questions about everyday life and get an exercise to try today.')}</p>
 <button className="button" onClick={resume||(()=>navigate('assessment'))}>{resume?tr('Endelea nilipoishia','Continue'):tr('Anza tathmini bure','Start free assessment')}</button>
 {!resume&&<small>{tr('Huhitaji kufungua akaunti.','No account needed.')}</small>}
 </div>
 <div className="portrait"><img src="/learner.jpg" alt="" fetchPriority="high" width="1100" height="733"/></div>
 </section>
}
