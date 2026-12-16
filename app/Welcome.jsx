export default function Welcome({tr,navigate,landing,g,resume,label}){
 return <section className="intro">
 <div className="copy">
 <h1>{resume?tr('Karibu tena.','Welcome back.'):landing?g[0]:tr('Uanzie wapi?','Where to start?')}</h1>
 <p>{resume?label:landing?g[1]:tr('Tambua uwezo wako na uchague hatua moja ya kuanza nayo leo.','Discover your strengths and choose one step to take today.')}</p>
 <button className="button" onClick={resume||(()=>navigate('assessment'))}>{resume?tr('Endelea nilipoishia','Continue'):tr('Anza tathmini bure','Start free assessment')}</button>
 {!resume&&<small>{tr('Maswali 12 na zoezi moja. Bila akaunti.','12 questions and one exercise. No account needed.')}</small>}
 </div>
 <img src="/learner.jpg" alt="" fetchPriority="high" width="1100" height="733"/>
 </section>
}
