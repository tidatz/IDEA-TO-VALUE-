const paths=[
 ['direction','Nataka kujitambua','Tambua ujuzi unaotumia kila siku bila hata kuutambua.','Discover my strengths','Recognize skills you already use every day.','◎'],
 ['opportunity','Nataka kuhakiki fursa','Jifunze cha kuuliza kabla ya kutoa pesa au taarifa zako.','Check an opportunity','Know what to ask before sharing money or personal details.','◇'],
 ['value','Nina wazo tayari','Chagua tatizo moja na tengeneza mfano wa suluhisho.','Test my idea','Choose a problem and make a sample solution.','↗']
]
export default function Welcome({tr,navigate,landing,g,children}){
return <>
{children}
<section className="intro">
 <div className="copy">
 <p className="kicker">{tr('Ukuaji binafsi','Personal development')}</p>
 <h1>{landing?g[0]:tr(<>Geuza ujuzi wako<br/> kuwa <em>thamani.</em></>,<>Turn your skills<br/> into <em>value.</em></>)}</h1>
 <p className="lead">{landing?g[1]:tr('Hujui uanzie wapi? Gundua uwezo ulionao na upate zoezi la kuanza nalo leo, hata bila mtaji mpya.','Not sure where to start? Discover your strengths and get a practical task for today, using what you already have.')}</p>
 <div className="actions"><button className="button" onClick={()=>navigate('assessment')}>{tr('Anza tathmini bure','Start free assessment')} <span>→</span></button><button className="learn" onClick={()=>document.getElementById('paths').scrollIntoView()}>{tr('Jinsi inavyofanya kazi','How it works')} ↓</button></div>
 <p className="note">{tr('Maswali 12 na mfano mmoja · Bila akaunti','12 questions and one scenario · No account needed')}</p>
 </div>
 <div className="portrait"><img src="/learner.jpg" alt="" fetchPriority="high" width="1100" height="733"/>
 <button className="lessonLink" onClick={()=>navigate('program/7')}><span className="sun">✳</span><span><small>{tr('SIKU 7 BURE','7 FREE DAYS')}</small><strong>{tr('Safari ya kujitambua','Discover yourself')}</strong></span><span>↗</span></button></div>
</section>
<section id="paths"><p className="kicker">{tr('Hatua ya kwanza','First step')}</p><h2>{tr('Unataka kuanzia wapi?','Where would you like to start?')}</h2><p>{tr('Chagua lengo, jibu maswali kisha pata hatua inayokufaa.','Pick a goal, answer the questions and get your next step.')}</p>
<div className="paths">{paths.map(([key,title,desc,en,body,icon])=><button key={key} onClick={()=>navigate('start/'+key)}><span aria-hidden="true">{icon}</span><b>{tr(title,en)}</b><p>{tr(desc,body)}</p><i aria-hidden="true">↗</i></button>)}</div></section>
</>}
