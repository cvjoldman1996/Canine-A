const systems={
 bone:['Skeletal','#275ce7','scap','Location','Key landmarks','Articulations & attachments'],
 muscles:['Muscular','#e15e57','trap','Origin','Insertion','Innervation'],
 cardio:['Cardiovascular','#dc4360','heart','Location & origin','Course & anatomy','Connections'],
 nerves:['Nervous','#c88a1d','cerebrum','Location & origin','Course & relations','Branches & targets'],
 viscera:['Internal organs','#008e90','stomach'],
 lung:['Respiratory','#399bbd','lungs','Location','Parts & relations','Blood supply & nerves'],
 gut:['Digestive','#d57836','stomach','Location','Parts & relations','Blood supply & nerves'],
 urinary:['Urinary','#8d62d0','kidney','Location','Parts & relations','Blood supply & function'],
 repro:['Reproductive','#d75892','uterus','Location','Parts & relations','Supply & function'],
 lymph:['Lymphatic','#34976b','spleen','Location & origin','Course & relations','Drainage & connections'],
 endo:['Endocrine','#9563c0','thyroid','Location','Parts & relations','Secretions & supply'],
 sense:['Special senses','#418cba','eye','Location','Parts & relations','Nerves & blood supply'],
 skin:['Integumentary','#b17d54','coat','Location','Layers & relations','Nerves & blood supply']
}
const all=Object.values(data).flat()
const uid=r=>r.sys+'.'+r.id
const byId=id=>all.find(r=>uid(r)===id)
const indexOfPart=(s,i)=>data[s].find(r=>r.id===i)
const related=r=>indexOfPart(r.sys,r.rel)
const systemTitle=s=>['viscera','sense'].includes(s)?systems[s][0]:systems[s][0]+' system'
const aliases={scap:'Shoulder blade',hum:'Arm bone',fem:'Thigh bone',patella:'Kneecap',mand:'Lower jaw',maxilla:'Upper jaw',skull:'Cranium',olec:'Point of the elbow',tars:'Hock',calc:'Heel bone',carp:'Wrist',sternum:'Breastbone',tibia:'Shin bone',fib:'Fibula',vertebra:'Spine',tail:'Tail vertebrae',atlas:'First cervical vertebra · C1',axis:'Second cervical vertebra · C2',stifle:'Knee',ribs:'Costae',trap:'M. trapezius',crcl:'CrCL · CCL',cacl:'CaCL',cn10:'CN X',cn11:'CN XI',cn12:'CN XII',jug:'Jugular vein',carot:'Carotid artery',lkid:'Ren sinister'}
let visceralList='nerves.cerebrum lung.trachea lung.lungs cardio.heart lung.diaphragm gut.esophagus gut.liver gut.gallbladder gut.stomach gut.pancreas lymph.spleen gut.duodenum gut.jejunum gut.ileum gut.cecum gut.colon gut.rectum urinary.rkid urinary.lkid urinary.ureter urinary.bladder'.split(' ')
data.viscera=visceralList.map(byId)
const collections={
 'bone.scap':'bone.spine bone.glen bone.acrom bone.shoulder muscles.trap muscles.rhomb muscles.supra muscles.infra',
 'muscles.trap':'muscles.trapc muscles.trapt muscles.rhomb bone.spine nerves.cn11 muscles.lat',
 'muscles.trapc':'muscles.trapt muscles.trap bone.spine nerves.cn11',
 'muscles.trapt':'muscles.trapc muscles.trap bone.spine nerves.cn11',
 'nerves.cn11':'muscles.trap muscles.brachio muscles.stern muscles.omo',
 'cardio.heart':'cardio.ra cardio.rv cardio.la cardio.lv cardio.tric cardio.mit cardio.pv cardio.av cardio.cora cardio.aorta',
 'nerves.cerebrum':'nerves.medulla nerves.midbrain nerves.pons nerves.diencephalon nerves.spinalcord',
 'gut.stomach':'gut.fundus gut.pylorus gut.duodenum gut.greaterom gut.lesserom lymph.spleen',
 'gut.liver':'gut.liverlobes gut.gallbladder gut.bileduct cardio.portal cardio.hepve',
 'urinary.kidney':'urinary.lkid urinary.rkid urinary.pelvis urinary.cortex urinary.medulla urinary.nephron cardio.renalart',
 'lung.lungs':'lung.leftlung lung.rightlung lung.accessory lung.alveoli lung.bronchi lung.pleura',
 'bone.skull':'bone.occ bone.zyg bone.front bone.temp bone.maxilla bone.mand bone.tmj',
 'bone.vertebra':'bone.cerv bone.thor bone.lumbar bone.sacrum bone.tail bone.disc',
 'bone.pelvis':'bone.ilium bone.pubis bone.isch bone.acet bone.hip',
 'bone.stifle':'bone.patella bone.fab bone.men bone.crcl bone.cacl',
 'repro.uterus':'repro.ovary repro.horn repro.uterbody repro.cervix repro.testis repro.prostate',
 'endo.thyroid':'endo.parathy endo.pit endo.adrenal endo.islets',
 'cardio.aorta':'cardio.arch cardio.tha cardio.aba cardio.celiac cardio.renalart cardio.extil'
}
const plateTitle={
115:'Skeleton in lateral view',116:'Atlas from above and behind',117:'Axis from the left',118:'Sixth cervical vertebra',119:'Fourth thoracic vertebra',120:'Fourth lumbar vertebra',121:'Sacrum from above',122:'Base of the skull',123:'Skull from above',124:'Sagittal section of the cranium',125:'Mandible from the right',126:'Short-faced skull from above',127:'Short-faced skull from the side',128:'Right scapula · lateral face',129:'Left scapula · costal face',130:'Left humerus',131:'Radius and ulna',132:'Carpus and forepaw',133:'Middle and distal phalanges',134:'Pelvic bones',135:'Femur from the front',136:'Tibia and fibula',137:'Hock and hind paw',170:'Plantar ligaments and tendons',229:'Head muscles',230:'Superficial muscles',231:'Ventral neck and chest',232:'Medial forelimb',233:'Lateral forearm and paw',234:'Palmar muscles',235:'Perineum and tail',236:'Medial hindlimb',237:'Lateral leg and paw',326:'Tongue',327:'Dentition and roots',329:'Salivary glands',330:'Pharynx and larynx',331:'Stomach · parietal surface',332:'Stomach · visceral surface',333:'Stomach musculature',334:'Gastric mucosal zones',335:'Abdominal organs',336:'Deep abdominal organs',337:'Caecum',338:'Ileal junction',339:'Liver',340:'Liver · visceral surface',341:'Spleen · visceral surface',342:'Left abdominal projection · male',343:'Right abdominal projection · female',372:'Nasal cartilages',373:'Sagittal nasal section',405:'Male external genitalia',406:'Male internal genitalia',485:'Thoracic arteries',486:'Superficial head vessels',487:'Neurovascular supply of the arm',488:'Medial forearm arteries',489:'Dorsal arteries of the forepaw',491:'Terminal aorta and caval tributaries',492:'Medial hindlimb arteries',493:'Dorsal arteries of the hind paw',494:'Plantar arteries of the hind paw',539:'Brain from below',540:'Brainstem from above',541:'Section of the diencephalon',542:'Brain from above',543:'Lateral cerebral sulci',544:'Medial cerebral hemisphere',545:'Trigeminal and hypoglossal nerves',546:'Facial nerves',547:'Dorsal forepaw nerves',548:'Palmar nerves',549:'Dorsal hind paw nerves',550:'Plantar nerves',587:'Forepaw pads',588:'Claw section'}
const plateKeys={128:'a · Supraspinous fossa    b · Infraspinous fossa    c · Spine    e · Acromion    f · Glenoid cavity    g · Supraglenoid tubercle',230:'e · Cervical trapezius    f · Thoracic trapezius    i · Latissimus dorsi    8 · Masseter    o · Long head of triceps    v · Biceps femoris',342:'A and C mark the cranial lung lobe divisions. D marks the caudal lobe. P indicates the pericardium. The dotted line shows the diaphragm.',343:'A, C and D mark the cranial, middle and caudal lung lobes. Pan. marks the right pancreatic lobe. O marks an ovary and U a uterine horn.'}
// Label positions in the unscaled illustration. Alignment denotes which label edge meets its leader.
const layout={
 bone:'skull 30 62 l|mand 98 299 c|scap 386 122 c|lumbar 597 137 c Lumbar vertebrae|pelvis 827 155 c|hum 131 433 c|radius 146 551 c|carp 128 659 c Carpus|ribs 478 559 c|fem 551 445 c|tibia 919 493 c|tars 965 693 c|tail 959 355 c Tail',
 muscles:'mass 74 55 c|trap 368 110 c|lat 579 136 c|glutm 828 161 c Middle gluteal|brachio 97 301 c|delt 114 394 c|tri 147 497 c Triceps|extobl 520 501 c External oblique|bif 919 393 c|gast 945 667 c',
 cardio:'extcar 125 51 c External carotid|carot 389 145 c Carotid artery|jug 102 311 c Jugular vein|aorta 565 157 c Aorta|renalart 771 139 c|heart 484 511 c|ceph 126 515 c|femart 567 488 c|crtibart 916 481 c Cranial tibial a.',
 nerves:'cerebrum 95 58 c|cerebellum 366 99 c|spinalcord 522 152 c|caudaequina 788 157 c|cn10 105 300 c Vagus nerve|brachialplexus 120 419 c|radialn 134 541 c|femoraln 540 459 c|sciatic 912 371 c|tibialn 947 660 c',
 viscera:'cerebrum 95 54 c|trachea 104 325 c|lungs 391 148 c|stomach 511 108 c|lkid 707 159 c Left kidney|bladder 907 291 c Bladder|heart 119 453 c|liver 427 544 c|spleen 550 477 c|jejunum 627 590 c',
 gut:'mouth 103 52 c Mouth|parotid 336 111 c|esophagus 108 335 c|stomach 495 141 c|pancreas 656 107 c|colon 749 180 c|rectum 904 235 c|liver 432 538 c|jejunum 559 601 c|duodenum 601 467 c',
 lung:'nose 48 58 c Nose|nasal 287 60 c|larynx 94 304 c|trachea 108 404 c|bronchi 403 159 c Bronchi|lungs 581 146 c|diaphragm 525 517 c',
 urinary:'rkid 417 164 c Right kidney|lkid 623 134 c Left kidney|ureter 838 166 c|bladder 534 500 c Bladder|urethraf 895 316 c',
 repro:'ovary 471 161 c|horn 649 126 c|uterus 744 186 c|vagina 911 247 c|vulva 903 394 c|mammary 509 540 c',
 male:'prostate 699 157 c|testis 896 420 c|penis 548 536 c|ductus 493 176 c',
 lymph:'mandn 104 301 c Mandibular nodes|cervn 115 416 c Cervical nodes|duct 409 139 c|cistern 576 95 c|iln 766 139 c Iliac nodes|popn 916 383 c Popliteal node|spleen 509 538 c|ingn 627 472 c Inguinal nodes',
 endo:'pit 124 47 c|pineal 368 116 c|thyroid 101 317 c|parathy 397 196 c Parathyroids|adrenal 678 145 c|islets 535 511 c',
 sense:'pinna 312 30 c|eye 50 67 c Eye|earcanal 394 105 c Ear canal|cochlea 477 182 c|olfactory 60 300 c Olfactory lining|taste 161 371 c',
 skin:'planum 84 67 c|whiskers 93 308 c Whiskers|coat 510 123 c Hair follicles|epidermis 749 133 c|dermis 503 503 c|pads 475 714 c|claws 104 655 c'
}
function mapLabels(sys,id){
 let s=sys==='repro'&&data.repro.findIndex(r=>r.id===id)>=13?'male':sys
 let list=(sys==='urinary'&&id==='urethram'?layout.urinary.replace('urethraf','urethram'):layout[s]).split('|').map(item=>{
  let [key,x,y,a,...name]=item.split(' ')
  const row=indexOfPart(sys,key)
  return {row,x:+x,y:+y,a,title:name.join(' ')||row.name}
 })
 if(!list.some(l=>l.row.id===id)){
  const row=indexOfPart(sys,id)
  let near=list.slice().sort((a,b)=>Math.hypot(row.x-a.row.x,row.y-a.row.y)-Math.hypot(row.x-b.row.x,row.y-b.row.y))[0]
  Object.assign(near,{row,title:row.name})
 }
 return list
}
const sources=[
 ['University of Minnesota','Dissection Lab Guide for Dog and Cat Anatomy','https://open.lib.umn.edu/dogcatanatomylabguide/'],
 ['Sheridan College','Dog Skeletal Anatomy','https://ltsa.sheridancollege.ca/apps/vettech/'],
 ['Sharir, Milgram & Shahar','Structure and function of the canine neck muscles','https://doi.org/10.1111/j.1469-7580.2006.00533.x'],
 ['University of Wisconsin–Madison','Forelimb and hindlimb innervation','https://gundersonlab.vetmed.wisc.edu/wp-content/uploads/sites/1815/2024/11/Forelimb-and-Hindlimb-Innervation-Autonomous-Zones-and-Reflexes.pdf'],
 ['Merck Veterinary Manual','The neurologic examination of animals','https://www.merckvetmanual.com/nervous-system/the-neurologic-examination/the-neurologic-examination-of-animals'],
 ['NC State University','A Guided Tour of Veterinary Anatomy','https://repository.lib.ncsu.edu/server/api/core/bitstreams/6051847d-f70e-4cb3-a0e2-088c9c0254eb/content'],
 ['University of Saskatchewan','Baum · The Lymphatic System of the Dog','https://sites.usask.ca/lymphaticsystemofthedog/wp-content/uploads/sites/417/2022/05/Lymphatic-System-of-the-Dog-Baum.pdf'],
 ['Clarkson & Fletcher','Anatomy of the kidney and proximal ureter','https://catalogimages.wiley.com/images/db/pdf/9780813817170.excerpt.pdf'],
 ['University of Wisconsin–Madison','Comparative male reproductive anatomy','https://www.ansci.wisc.edu/jjp1/ansci_repro/lec/lec4_comp_male_anat/comp_male_anat_fa22.pdf'],
 ['MSD Veterinary Manual','Digestive system in animals','https://www.msdvetmanual.com/digestive-system/digestive-system-introduction/the-digestive-system-in-animals'],
 ['MSD Veterinary Manual','Respiratory anatomy in dogs','https://www.msdvetmanual.com/dog-owners/lung-and-airway-disorders-of-dogs/introduction-to-lung-and-airway-disorders-of-dogs'],
 ['MSD Veterinary Manual','Major hormones','https://www.msdvetmanual.com/multimedia/table/major-hormones'],
 ['MSD Veterinary Manual','Canine eye structure and function','https://www.msdvetmanual.com/dog-owners/eye-disorders-of-dogs/eye-structure-and-function-in-dogs'],
 ['MSD Veterinary Manual','Canine ear structure and function','https://www.msdvetmanual.com/dog-owners/ear-disorders-of-dogs/ear-structure-and-function-in-dogs'],
 ['MSD Veterinary Manual','Canine skin structure','https://www.msdvetmanual.com/dog-owners/skin-disorders-of-dogs/structure-of-the-skin-in-dogs'],
 ['WAVA','Nomina Anatomica Veterinaria','https://www.wava-amav.org/wava-documents.html'],
 ['Ellenberger, Baum & Dittrich','Lateral canine skeleton · public domain engraving','https://commons.wikimedia.org/wiki/File:Dog_anatomy_lateral_skeleton_view_(full).jpg'],
 ['Septimus Sisson, 1910','A Text-book of Veterinary Anatomy · historical plates','https://www.gutenberg.org/files/75996/75996-h/75996-h.htm']
]
const shortLabels={'cardio.carot':'Carotid','cardio.jug':'Jugular','cardio.femart':'Femoral a.','cardio.ceph':'Cephalic v.','nerves.sciatic':'Sciatic','nerves.radialn':'Radial n.','nerves.femoraln':'Femoral n.','gut.parotid':'Parotid','muscles.bif':'Biceps femoris','muscles.lat':'Latissimus','muscles.gast':'Gastrocnemius','urinary.urethraf':'Urethra','urinary.urethram':'Urethra','repro.horn':'Horn','repro.mammary':'Mammary','endo.pit':'Pituitary','endo.pineal':'Pineal','endo.adrenal':'Adrenals','endo.islets':'Islets','endo.thyroid':'Thyroid','lymph.cervn':'Neck nodes','lymph.popn':'Popliteal','lymph.iln':'Iliac nodes','skin.epidermis':'Epidermis'}
function trapPair(parts=[byId('muscles.trapc'),byId('muscles.trapt')]){
 return `<div class="twocol trapviews">${parts.map(r=>{
 const cervical=r.id==='trapc'
 const d=cervical?'M620 188 Q680 166 714 126 Q719 185 709 269 Q683 257 651 226Z':'M501 212 Q574 203 620 188 L651 226 Q610 217 501 212Z'
 return `<button class="trapCrop" data-go="${uid(r)}" title="Study ${r.name}"><svg viewBox="456 77 332 238" aria-hidden="true"><image href="plates/230.jpg" width="1037" height="606"/><path d="${d}" fill="#215ff2" fill-opacity=".48" stroke="#2257d6" stroke-width="2.5"/></svg><span>${cervical?'Cervical · e':'Thoracic · f'}</span></button>`
 }).join('')}</div><p class="subtext">The head is to the right in this close-up. Follow the blue areas to the spine of the scapula.</p>`
}
Object.assign(plateKeys,{
116:'a · Atlas wing    b · Dorsal arch    c · Ventral tubercle    f · Surface facing C2',
117:'a · Dens    b · Surface facing C1    c · Transverse process    e · Spinous process',
129:'a · Subscapular fossa    b · Muscle ridges    d · Glenoid cavity    g · Nutrient foramen',
130:'a · Head    b · Neck    d · Greater tubercle    i · Olecranon fossa',
131:'A · Radius    B · Ulna    d · Olecranon    e · Anconeal process    f · Trochlear notch',
132:'4 · Intermedioradial carpal    5 · Ulnar carpal    6 · Accessory carpal    10–14 · Metacarpals',
135:'a · Head    b · Neck    c · Greater trochanter    d · Lesser trochanter    g · Trochlea',
136:'A · Tibia    B · Fibula    c · Tibial crest    e · Medial malleolus    h · Lateral malleolus',
137:'6 · Talus    7 · Calcaneus    8 · Central tarsal bone    12 · Metatarsals',
326:'1 · Tip    2 · Root    b · Vallate papillae    f · Epiglottis',
329:'1 · Parotid gland    2 · Mandibular gland    d · Cut digastricus',
336:'BL · Bladder    O and O′ · Ovaries    C and C′ · Uterine horns    L.K. · Left kidney',
339:'Trace the gallbladder towards its outlet between the quadrate and right medial lobes. The lobes are spread apart here.',
341:'a · Splenic ridge    b · Ventral extremity    c · Dorsal extremity',
485:'a · Aortic arch    a′ · Descending thoracic aorta    b · Brachiocephalic trunk    d · Common carotids',
487:'g · Brachial vein    k · Musculocutaneous nerve    l · Median nerve    m · Ulnar nerve',
492:'a · Abdominal aorta    b · Femoral artery    m · Saphenous artery',
539:'a · Olfactory bulb    b · Optic nerve    e · Trigeminal    g · Facial    k · Vagus    l · Accessory    m · Hypoglossal',
587:'a · Carpal pad    b · Metacarpal pad    c · Digital pads'
})
// Only landmarks that can be distinguished in the lateral projection are quizzed visually.
const visualSets={
 bone:'skull mand scap hum ulna radius carp mcarp phal pelvis fem patella tibia tars mtars hphal cerv lumbar thor sacrum tail ribs sternum',
 muscles:'mass trapc trapt lat brachio delt tri extobl glutm bif gast',
 cardio:'heart arch carot femart ceph jug meda renalart tha aba portal',
 nerves:'cerebrum cerebellum spinalcord caudaequina brachialplexus radialn sciatic tibialn femoraln intercostaln',
 viscera:'cerebrum trachea lungs heart liver stomach spleen jejunum colon rectum lkid bladder',
 gut:'mouth esophagus parotid liver stomach jejunum gallbladder colon rectum',
 lung:'nose nasal larynx trachea bronchi lungs diaphragm',
 lymph:'spleen thymus duct mandn cervn popn jejn iln',
 urinary:'rkid lkid bladder ureter',
 repro:'ovary uterus vagina mammary testis prostate penis',
 endo:'pit thyroid adrenal islets',
 skin:'planum whiskers pads coat',
 sense:'pinna eye taste olfactory'
}
function visualQuizRows(topic){
 if(topic==='saved')return quizPool('saved').filter(r=>visualSets[r.sys].split(' ').includes(r.id))
 if(topic==='all')return Object.keys(visualSets).filter(k=>k!=='viscera').flatMap(visualQuizRows)
 return visualSets[topic].split(' ').map(i=>indexOfPart(topic,i))
}
function visualQuestion(r){
 const section=quiz.topic==='viscera'?'viscera':r.sys
 const id=r.id
 const drawing=plateDefs()+path(outline,'fill="url(#dogFill)" stroke="#b1bfd2" stroke-width="2.5"')+dogDetails+(section==='bone'?osseous(id):'<g opacity=".14">'+osseous()+'</g>'+layer(section,id,id))
 const figure=drawing.replaceAll('id="','id="quiz-').replaceAll('url(#','url(#quiz-').replaceAll('data-part=','data-quiz-part=')
 return `<div class="visualQ"><svg role="img" aria-label="Find the structure at the blue marker on this lateral diagram" viewBox="8 22 961 773">${figure}<circle cx="${r.x}" cy="${r.y}" r="17" fill="none" stroke="white" stroke-width="7"/><circle cx="${r.x}" cy="${r.y}" r="16" fill="none" stroke="#174ed4" stroke-width="4"/><circle cx="${r.x}" cy="${r.y}" r="7" fill="#163fba" stroke="white" stroke-width="3.5"/></svg></div>`
}
