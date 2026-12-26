/* بنك أسئلة MAR101 — كل الأسئلة من ملفات المادة. لإضافة سؤال أضف كائنًا جديدًا إلى QUESTIONS.
   الأنواع المدعومة: mcq, tf, complete, match, compare, calc, define, explain, short, essay, label, draft */
const TYPES = {
  mcq:'اختيار من متعدد', tf:'صح أو خطأ', complete:'أكمل', match:'توصيل', compare:'قارن',
  calc:'مسائل حسابية', define:'تعريفات', explain:'علل', short:'إجابة قصيرة', essay:'أسئلة مقالية',
  label:'تسمية الرسم', draft:'قراءة الغاطس'
};
const GROUPS = { a1:'Assignment 1', a2:'Assignment 2', a3:'Assignment 3', lab:'امتحان العملي', lec:'أمثلة وأسئلة المحاضرات', rv:'مراجعة قراءة الغاطس' };
const QUESTIONS = [];
(function(){
const add = q => QUESTIONS.push(q);
const n = (label,value,unit,tol) => ({label,value,unit:unit||'',tol});
const dir = (label,value) => ({label,value,options:['زيادة (Increase)','نقصان (Decrease)']});
const F = s => '<div class="formula">'+s+'</div>';

/* ---------- Assignment 1 ---------- */
add({id:'a1-1a',g:'a1',type:'explain',src:'ورقة أسئلة 1 (صورة) · homework.pdf ص1 · محاضرة 2 ص9',
en:'Explain why the draught of a ship decreases when it passes from fresh water to seawater, and vice versa.',
ar:'علل: يقل غاطس السفينة عند انتقالها من المياه العذبة إلى مياه البحر، والعكس.',
answer:'<p class="en">Seawater (1025 kg/m³) is denser than fresh water (1000 kg/m³). The ship must displace a mass of water equal to her own weight, so in seawater she needs a smaller volume and the draught decreases. From seawater to fresh water she must displace a larger volume, so the draught increases.</p><p>كثافة مياه البحر أكبر، فتحتاج السفينة إلى إزاحة حجم أقل لتحمل وزنها نفسه فيقل الغاطس، ويحدث العكس في المياه العذبة.</p>',
why:'وزن السفينة ثابت، و Δ = ρ × ∇. إذا زادت الكثافة ρ قل حجم الإزاحة ∇ فقل الغاطس.'});
add({id:'a1-1b',g:'a1',type:'define',src:'ورقة أسئلة 1 · homework.pdf ص1 · محاضرة 2 ص12',img:'loadline.jpg',imgAfter:true,
en:'What is Fresh Water Allowance (FWA)? Explain it using a suitable diagram.',
ar:'ما هو سماح المياه العذبة (FWA)؟ اشرحه باستخدام رسم مناسب.',
answer:'<p class="en">FWA is the number of millimetres by which a ship’s mean draught changes when she passes from salt water to fresh water, or from fresh water to salt water, while loaded to her Summer displacement.</p><p>في الرسم: المسافة الرأسية بين خط S وخط F.</p>',
why:'FWA يقيس أثر الفرق الكامل في الكثافة بين 1.025 و 1.000 على الغاطس عند إزاحة الصيف.'});
add({id:'a1-1c',g:'a1',type:'define',src:'ورقة أسئلة 1 · homework.pdf ص2 · محاضرة 2 ص12',img:'loadline.jpg',imgAfter:true,
en:'What is Dock Water Allowance (DWA)? Explain it using a suitable diagram.',
ar:'ما هو سماح مياه الميناء (DWA)؟ اشرحه باستخدام رسم مناسب.',
answer:'<p class="en">DWA is the number of millimetres by which a ship’s mean draught changes when she passes from salt water to dock water, or from dock water to salt water, while loaded to her Summer displacement.</p>'+F('DWA = FWA × (1.025 − RD<sub>DW</sub>) / 0.025'),
why:'مياه الميناء كثافتها بين 1.000 و 1.025، لذلك يكون DWA جزءًا من FWA بنسبة فرق الكثافة.'});
add({id:'a1-1d',g:'a1',type:'define',src:'ورقة أسئلة 1 · homework.pdf ص2 · محاضرة 2 ص10',
en:'Define the relative density of fresh water and seawater.',
ar:'عرّف الكثافة النسبية للمياه العذبة ولمياه البحر.',
answer:'<p class="en">Relative density (RD) is the ratio of the density of a water or substance to the density of fresh water. It is dimensionless.</p>'+F('Fresh water: RD = 1.000 (1000 kg/m³)<br>Seawater: RD = 1.025 (1025 kg/m³)'),
why:'لأنها نسبة بين كثافتين فليس لها وحدة قياس.'});
add({id:'a1-2',g:'a1',type:'calc',src:'ورقة أسئلة 1 · homework.pdf ص3',
en:'A ship has FWA of 200 mm. Calculate the change in draft that will occur if the ship proceeds from SW to a berth where the RD of the dock water is 1.018.',
ar:'سفينة لها FWA = 200 مم. احسب التغير في الغاطس إذا انتقلت من مياه البحر إلى رصيف كثافة مياهه النسبية 1.018.',
nums:[n('التغير في الغاطس',56,'mm',.5),dir('نوع التغير',0)],
answer:F('DWA = 200 × (1.025 − 1.018)/0.025 = <b>56 mm</b> (زيادة / Increase)'),
why:'السفينة تنتقل إلى ماء أقل كثافة فتغوص أكثر.'});
add({id:'a1-3',g:'a1',type:'calc',src:'ورقة أسئلة 1 · homework.pdf ص4',
en:'A ship is loaded to its summer displacement and is to proceed down river from a berth where the dock water RD is 1.004 to another berth where the dock water RD is 1.016. if the FWA is 260 mm, calculate the change in draught that will occur and state whether it is an increase or a decrease.',
ar:'سفينة محملة حتى إزاحة الصيف تتحرك من رصيف كثافة مياهه 1.004 إلى رصيف كثافة مياهه 1.016. إذا كان FWA = 260 مم فاحسب التغير في الغاطس وحدد هل هو زيادة أم نقصان.',
nums:[n('التغير في الغاطس',124.8,'mm',.5),dir('نوع التغير',1)],
answer:F('Change = 260 × (1.016 − 1.004)/0.025 = <b>124.8 mm</b> (نقصان / Decrease)'),
why:'الانتقال إلى ماء أعلى كثافة يقلل الغاطس.',
review:'في homework.pdf كُتبت المعطيات FWA = 200 مم بينما ورقة الأسئلة والحساب نفسه 260 مم. اعتمدنا 260.'});
add({id:'a1-4',g:'a1',type:'calc',src:'ورقة أسئلة 1 · homework.pdf ص5-6',
en:'A vessel is being loaded in dock water and is required to arrive at sea at her Summer Load Line. The dock water has a relative density of 1.009. The vessel’s current mean draught is 5.67 m. Her Summer Load Draught is 6.20 m, with an FWA of 161 mm and a seawater TPC of 22.14 tonnes/cm. Before departure, 50 tonnes of fuel will also be taken on board. Determine the maximum quantity of cargo that may be loaded at the present berth while ensuring that the vessel will be at her Summer Load Line when she reaches seawater.',
ar:'سفينة يتم تحميلها في مياه ميناء كثافتها النسبية 1.009 ويجب أن تصل إلى البحر على خط تحميل الصيف. الغاطس الحالي 5.67 م، وغاطس الصيف 6.20 م، و FWA = 161 مم، و TPC لمياه البحر 22.14 طن/سم. سيتم تحميل 50 طن وقود قبل المغادرة. احسب أقصى كمية بضاعة يمكن تحميلها.',
nums:[n('أقصى كمية بضاعة',1329.67,'t',2)],
answer:F('DWA = 161 × (1.025 − 1.009)/0.025 = 103.04 mm')+F('Permitted draught = 6.20 + 0.103 = 6.303 m<br>Sinkage = 6.303 − 5.67 = 63.3 cm')+F('TPC<sub>DW</sub> = 22.14 × 1.009/1.025 = 21.79 t/cm')+F('Cargo = 63.3 × 21.79 − 50 = <b>1329.67 t</b>'),
why:'قيمة TPC المعطاة خاصة بمياه البحر، والتحميل يتم في مياه الميناء، لذلك يجب تصحيحها قبل ضربها في الانغمار.',
review:'إجابة homework.pdf هي 1351.46 طن لأنها لم تطبق تصحيح TPC. الإجابة المصححة وفق قانون المحاضرة هي 1329.67 طن.'});

/* ---------- Assignment 2 ---------- */
add({id:'a2-1',g:'a2',type:'calc',src:'Assignment 2 ص1 (س1)',
en:'A rectangular floating barge has a length of 72 m and a breadth of 14 m. It floats in seawater at a draft of 4.50 m. Determine:\n1. The displacement of the barge in seawater.\n2. The new draft when the barge moves into fresh water.',
ar:'بارج مستطيل طوله 72 م وعرضه 14 م يطفو في مياه البحر بغاطس 4.50 م. أوجد: (1) الإزاحة في مياه البحر. (2) الغاطس الجديد في المياه العذبة.',
nums:[n('1. الإزاحة',4649.4,'t',1),n('2. الغاطس في العذبة',4.6125,'m',.006)],
answer:F('∇ = 72×14×4.5 = 4536 m³<br>Δ = 4536 × 1.025 = <b>4649.4 t</b>')+F('T<sub>FW</sub> = 4.50 × 1.025/1.000 = <b>4.61 m</b>'),
why:'الوزن ثابت، فيتناسب الغاطس عكسيًا مع الكثافة للجسم المستطيل.'});
add({id:'a2-2',g:'a2',type:'calc',src:'Assignment 2 ص1 (س2)',
en:'A ship has a length between perpendiculars (LBP) of 68 m, a moulded breadth of 13 m, and a mean draft of 4.2 m. Its block coefficient (CB) is 0.76. Determine the displacement of the ship when floating in seawater. Take the density of seawater as 1.025 tonnes/m³.',
ar:'سفينة طولها بين العمودين 68 م وعرضها 13 م ومتوسط غاطسها 4.2 م ومعامل الكتلة 0.76. احسب الإزاحة في مياه البحر (الكثافة 1.025 طن/م³).',
nums:[n('الإزاحة',2892.27,'t',1)],
answer:F('∇ = 68×13×4.2×0.76 = 2821.73 m³<br>Δ = 2821.73 × 1.025 = <b>2892.27 t</b>'),
why:'معامل الكتلة CB يحول حجم الصندوق L×B×T إلى حجم الإزاحة الحقيقي.'});
add({id:'a2-3',g:'a2',type:'calc',src:'Assignment 2 ص1 (س3)',
en:'A rectangular floating barge has a length of 80 m and a breadth of 15 m. When floating in seawater, its measured draft is 4.80 m. Determine:\n1. The total displacement of the barge in tonnes.\n2. The draft when the same barge floats in fresh water.',
ar:'بارج مستطيل طوله 80 م وعرضه 15 م وغاطسه في مياه البحر 4.80 م. أوجد: (1) الإزاحة الكلية بالطن. (2) الغاطس في المياه العذبة.',
nums:[n('1. الإزاحة',5904,'t',1),n('2. الغاطس في العذبة',4.92,'m',.006)],
answer:F('Δ = 80×15×4.8×1.025 = <b>5904 t</b><br>T<sub>FW</sub> = 4.8 × 1.025 = <b>4.92 m</b>'),
why:'في المياه العذبة الأقل كثافة يزيد حجم الإزاحة المطلوب فيزيد الغاطس.'});
add({id:'a2-4',g:'a2',type:'calc',src:'Assignment 2 ص1 (س4)',
en:'A vessel has a length between perpendiculars (LBP) of 60 m, a breadth of 12 m, and a draft of 4.0 m. The block coefficient (CB) is 0.75. Calculate the displacement of the vessel in seawater.',
ar:'سفينة طولها بين العمودين 60 م وعرضها 12 م وغاطسها 4.0 م ومعامل الكتلة 0.75. احسب إزاحتها في مياه البحر.',
nums:[n('الإزاحة',2214,'t',1)],
answer:F('Δ = 60×12×4×0.75×1.025 = <b>2214 t</b>'),why:'Δ = L × B × T × CB × ρ.'});
add({id:'a2-5a',g:'a2',type:'explain',src:'Assignment 2 ص2 (س5-A) · محاضرة 5',img:'buoyancy.jpg',
en:'Explain why a solid block of steel sinks when placed in water, while a steel ship with the same weight is able to float.',
ar:'علل: تغرق كتلة الصلب المصمتة في الماء، بينما تطفو سفينة من الصلب لها نفس الوزن.',
answer:'<p class="en">The solid block has a small volume, so the weight of water it displaces is less than its weight and it sinks. The ship is hollow with air-filled spaces: its shape and large volume displace enough water for the buoyant force to equal its weight, and its overall density is less than that of water.</p>',
why:'المادة وحدها لا تحدد الطفو؛ الحجم والشكل والكثافة الكلية هي المؤثرة.'});
add({id:'a2-5b',g:'a2',type:'define',src:'Assignment 2 ص2 (س5-B)',
en:'Define Archimedes’ principle and explain its relationship to buoyant force.',
ar:'عرّف قاعدة أرشميدس ووضح علاقتها بقوة الطفو.',
answer:'<p class="en">A body wholly or partially immersed in a fluid experiences an upward force, called the buoyant force, equal in magnitude to the weight of the displaced fluid. A floating body is in equilibrium when this force equals its weight.</p>'+F('F<sub>B</sub> = ρ g ∇'),
why:'قوة الطفو ناتجة عن فرق الضغط بين أسفل الجسم وأعلاه، ومقدارها وزن السائل المزاح.'});
add({id:'a2-5c',g:'a2',type:'short',src:'Assignment 2 ص2 (س5-C) · محاضرة 4 ص1-5',
en:'What are the principal types of ships?',
ar:'ما الأنواع الرئيسية للسفن؟ (وفقًا لوظيفتها)',
answer:'<ul class="en"><li><b>Cargo carrying ships:</b> general/dry cargo, bulk carriers (liquid tankers, solid: colliers, ore and grain), ore/bulk/oil carriers, container ships, Ro-Ro ships, car ferries.</li><li><b>Passenger carrying ships:</b> cargo–passenger, passenger–cargo, passenger ferries.</li><li><b>Warships.</b></li><li><b>Special types:</b> tugs, fishing vessels, barges, yachts, dredgers, ice breakers, crane vessels, surfboats.</li></ul>',
why:'التصنيف في المحاضرة قائم على وظيفة السفينة.'});
add({id:'a2-5d',g:'a2',type:'short',src:'Assignment 2 ص2 (س5-D) · محاضرة 4 ص6',
en:'What are the three main factors that determine a ship’s function?',
ar:'ما العوامل الرئيسية الثلاثة التي تحدد وظيفة السفينة؟',
answer:'<ol class="en"><li>Type of cargo carried</li><li>Construction type and materials used</li><li>Area of operation</li></ol><p>نوع البضاعة، ونوع الإنشاء والمواد، ومنطقة التشغيل.</p>',
why:'هذه العوامل تحدد شكل السفينة وتجهيزاتها ومادة بنائها.'});
add({id:'a2-5e',g:'a2',type:'short',src:'Assignment 2 ص2 (س5-E) · محاضرة 4 ص7',
en:'What are the three main types of framing arrangements used in ship construction?',
ar:'ما أنواع أنظمة الإطارات الرئيسية الثلاثة المستخدمة في بناء السفن؟',
answer:'<ol class="en"><li>Longitudinal framing</li><li>Transverse framing</li><li>Combined framing</li></ol><p>طولي، وعرضي، ومختلط.</p>',
why:'نظام الإطارات هو طريقة تقوية ألواح الغلاف الخارجي.'});

/* ---------- Assignment 3 ---------- */
add({id:'a3-1',g:'a3',type:'define',src:'Assignment 3 (س1)',
en:'By using a simple sketch draw a ship side view and give a definition (in words) of:\n(a) The center of buoyancy of a structure, B,\n(b) The center of gravity of a structure, G,\n(c) The initial metacenter, M, and',
ar:'باستخدام رسم بسيط ارسم منظرًا جانبيًا للسفينة، وعرّف بالكلمات: (أ) مركز الطفو B. (ب) مركز الثقل G. (ج) المركز البيني الابتدائي M، و...',
answer:'<svg viewBox="0 0 420 180" class="sketch" role="img" aria-label="منظر جانبي للسفينة"><path d="M20 70H380L405 62L375 135H55L20 100Z"/><path class="wl" d="M5 100H415"/><circle cx="210" cy="118" r="4"/><text x="220" y="123">B</text><circle cx="210" cy="86" r="4"/><text x="220" y="90">G</text><circle cx="210" cy="30" r="4"/><text x="220" y="34">M</text><path class="ax" d="M210 30V135"/><text x="200" y="154">K</text></svg><ul class="en"><li><b>B:</b> the centroid of the underwater (displaced) volume, through which the buoyant force acts upwards.</li><li><b>G:</b> the point through which the total weight of the structure acts vertically downwards.</li><li><b>M (initial metacentre):</b> the point of intersection of the line of buoyant force at a small angle of heel with the original vertical centre line.</li></ul>',
why:'العلاقة بين M و G (أي GM) هي التي تحدد اتزان السفينة.',
review:'السؤال في الملف ينتهي بعبارة "M, and" والبند التالي ناقص، ولم نخمّن محتواه.'});
add({id:'a3-2',g:'a3',type:'calc',src:'Assignment 3 (س2)',
en:'A rectangular barge 60 m long and 10 m wide floats in sea water of density 1025 kg/m³ at a draft of 4.80 m. Calculate:\n1. The underwater volume of the barge.\n2. The displacement of the barge in tonnes.\n3. The buoyant force acting on the barge in Newtons.\n4. The draft when the barge enters fresh water of density 1000 kg/m³.\n5. The vertical position of the Centre of Buoyancy (KB) in the seawater.',
ar:'بارج مستطيل طوله 60 م وعرضه 10 م يطفو في مياه بحر كثافتها 1025 كجم/م³ بغاطس 4.80 م. احسب: (1) الحجم المغمور. (2) الإزاحة بالطن. (3) قوة الطفو بالنيوتن. (4) الغاطس في مياه عذبة. (5) ارتفاع مركز الطفو KB.',
nums:[n('1. الحجم المغمور',2880,'m³',1),n('2. الإزاحة',2952,'t',1),n('3. قوة الطفو',28959120,'N',30000),n('4. الغاطس في العذبة',4.92,'m',.006),n('5. KB',2.4,'m',.006)],
answer:F('∇ = 60×10×4.8 = <b>2880 m³</b><br>Δ = 2880×1.025 = <b>2952 t</b><br>F<sub>B</sub> = 1025×2880×9.81 = <b>28,959,120 N</b><br>T<sub>FW</sub> = 4.8×1025/1000 = <b>4.92 m</b><br>KB = T/2 = <b>2.40 m</b>'),
why:'للبارج المستطيل يقع مركز الطفو عند منتصف الغاطس.'});

/* ---------- Lab exam ---------- */
const mcq=(i,en,ar,opts,c,why)=>add({id:'lab-'+i,g:'lab',type:'mcq',src:'امتحان العملي 2024-2025 (س'+i+')',en,ar,options:opts,correct:c,why});
mcq(1,'The center of the ship’s underwater volume is called center of …………..…… .','يسمى مركز الحجم المغمور من السفينة مركز ......',[['Gravity','الثقل'],['Buoyancy','الطفو'],['Floatation','التعويم'],['Area','المساحة']],1,'مركز الطفو B هو المركز الهندسي للحجم المغمور.');
mcq(2,'………………….. is the ratio of the displaced volume to a circumscribing volume generated by multiplying the midship section area by the length of the ship.','...... هو نسبة حجم الإزاحة إلى الحجم الناتج من ضرب مساحة قطاع المنتصف في طول السفينة.',[['CB','معامل الكتلة'],['CM','معامل قطاع المنتصف'],['CP','المعامل المنشوري'],['CWL','معامل مساحة خط الماء']],2,'CP = ∇ / (AM × L).');
mcq(3,'There are three plans included in "ship lines": the sheer plan, the half-breadth plan, and ………………….. .','تتضمن خطوط السفينة ثلاثة مساقط: مسقط الشير، ومسقط نصف العرض، و ......',[['Vertical plan','المسقط الرأسي'],['Middle line plane','مستوى خط المنتصف'],['Body plan','مسقط الجسم (القطاعات)'],['Profile','المنظر الجانبي']],2,'مسقط الجسم Body plan يبين القطاعات العرضية.');
mcq(4,'………………….. is the weight required to cause the ship sink or rise by one centimeter from any draft.','...... هو الوزن اللازم لجعل السفينة تغوص أو ترتفع سنتيمترًا واحدًا عند أي غاطس.',[['Displacement','الإزاحة'],['MCT1cm','عزم تغيير الترم 1 سم'],['SAC','منحنى مساحات القطاعات'],['TPC','أطنان الانغمار لكل سم']],3,'TPC = Tonnes Per Centimetre immersion.');
mcq(5,'Most ships have ………………….. plane(s) of symmetry.','معظم السفن لها ...... مستوى تماثل.',[['One','واحد'],['Two','اثنان'],['Three','ثلاثة'],['Four','أربعة']],0,'السفينة متماثلة حول مستوى المنتصف الطولي فقط (اليمين واليسار).');
mcq(6,'………………….. is a "temporary" inclination of a ship, caused by external forces such as winds, waves, or during a ship’s turn.','...... هو ميل مؤقت للسفينة بسبب قوى خارجية مثل الرياح أو الأمواج أو أثناء الدوران.',[['Heel','الميل المؤقت'],['Trim','الترم'],['List','الميل الدائم'],['Stability','الاتزان']],0,'Heel مؤقت بسبب قوى خارجية، أما List فناتج عن توزيع الأوزان.');
mcq(7,'…………………… are cargo ships designed to carry wheeled cargo, such as vehicles, trucks, buses, boats, and agricultural machinery.','...... سفن بضائع مصممة لنقل البضائع ذات العجلات مثل السيارات والشاحنات والحافلات والقوارب والآلات الزراعية.',[['VLCC','ناقلة خام عملاقة'],['Ro-Ro','سفن الدحرجة'],['LPG','ناقلة غاز البترول المسال'],['LNG','ناقلة الغاز الطبيعي المسال']],1,'Ro-Ro اختصار Roll-on / Roll-off.');
mcq(8,'…………………… is a vertical line drawn at the point of intersection of the load waterline and the stem of the ship.','...... خط رأسي مرسوم عند تقاطع خط التحميل المائي مع مقدم السفينة.',[['AP','العمود الخلفي'],['KB','ارتفاع مركز الطفو'],['FP','العمود الأمامي'],['KM','ارتفاع المركز البيني']],2,'FP = Forward Perpendicular.');
mcq(9,'The purpose of the inclining experiment is to determine …………………… .','الغرض من تجربة الإمالة هو تحديد ......',[['KM','KM'],['KB','KB'],['KG','ارتفاع مركز الثقل KG'],['BM','BM']],2,'تجربة الإمالة تحدد موضع مركز ثقل السفينة.');
mcq(10,'If the ship has a large GMT she will tend to be …………………… .','إذا كانت قيمة GM العرضية كبيرة فإن السفينة تميل لأن تكون ......',[['Tender','رخوة'],['Upright','قائمة'],['Unstable','غير متزنة'],['Stiff','صلبة (سريعة الاعتدال)']],3,'GM الكبير يعطي عزم اعتدال كبيرًا وحركة دحرجة سريعة.');
mcq(11,'Fitting …………………… bulkheads in partially filled tanks does have a very effective influence in reducing free surface effects.','تركيب حواجز ...... في الخزانات المملوءة جزئيًا له تأثير فعال جدًا في تقليل تأثير السطح الحر.',[['Longitudinal','طولية'],['Transverse','عرضية'],['Horizontal','أفقية'],['Inclined','مائلة']],0,'الحواجز الطولية تقلل عرض السطح الحر، وتأثيره يتناسب مع مكعب العرض.');
mcq(12,'When a tank is partially filled with a liquid, the ship suffers a virtual loss in ………………….. .','عندما يُملأ خزان جزئيًا بسائل تعاني السفينة من فقد ظاهري في ......',[['GM','ارتفاع المركز البيني GM'],['KB','KB'],['BM','BM'],['KG','KG']],0,'السطح الحر يرفع مركز الثقل ظاهريًا فيقل GM.');

/* ---------- Lectures ---------- */
add({id:'l1-1',g:'lec',type:'label',src:'محاضرة 1 ص11 · review.pdf ص4',img:'parts.jpg',
en:'Name the 5 items refer in the following figure (type on the figure).',
ar:'سمِّ العناصر الخمسة المشار إليها في الشكل التالي.',
labels:[['(1)',['breadth','beam','b','العرض'],'Breadth (B) العرض'],['(2)',['draught','draft','t','الغاطس'],'Draught (T) الغاطس'],['(3)',['depth','d','العمق'],'Depth (D) العمق'],['(4)',['length overall','loa','overall length','الطول الكلي'],'Length overall (LOA) الطول الكلي'],['(5)',null,'Sheer reference line (الأرجح)']],
why:'(1) أفقي بعرض القطاع، (2) من القاعدة إلى خط الماء، (3) من القاعدة إلى السطح، (4) من أقصى المؤخرة إلى أقصى المقدم.',
review:'المقصود بالخط رقم (5) غير واضح في الرسم، لذلك لا يدخل في التصحيح الآلي. راجعه مع الدكتورة.'});
add({id:'l2-1',g:'lec',type:'calc',src:'محاضرة 2 ص13 (Example 1)',
en:'A ship is loaded to her summer load draft of 9.80 m while sailing in seawater with a relative density (RD) of 1.025. She then proceeds to a berth where the water is fresh, with an RD of 1.000. The ship’s Fresh Water Allowance (FWA) is 231 mm. Determine the ship’s arrival draft in fresh water, assuming that changes in draft due to fuel consumption and other onboard consumptions are negligible.',
ar:'سفينة محملة حتى غاطس الصيف 9.80 م في مياه البحر (1.025) ثم تتجه إلى رصيف مياهه عذبة (1.000). إذا كان FWA = 231 مم فأوجد غاطس الوصول.',
nums:[n('غاطس الوصول',10.031,'m',.002)],answer:F('T = 9.80 + 0.231 = <b>10.031 m</b>'),why:'من المالح إلى العذب يزيد الغاطس بمقدار FWA كاملًا.'});
add({id:'l2-2',g:'lec',type:'calc',src:'محاضرة 2 ص14-16 (Example 2)',
en:'A ship leaves seawater at a summer load draft of 10.300 m and sails to a berth where the dock water has a relative density (RD) of 1.014. Given that the ship’s Fresh Water Allowance (FWA) is 246 mm, determine the change in draught and her draught on arrival.',
ar:'سفينة تغادر مياه البحر بغاطس صيف 10.300 م إلى رصيف كثافة مياهه 1.014، و FWA = 246 مم. أوجد التغير في الغاطس وغاطس الوصول.',
nums:[n('التغير في الغاطس',108.24,'mm',.5),n('غاطس الوصول',10.408,'m',.002)],
answer:F('DWA = 246 × (1.025 − 1.014)/0.025 = <b>108.24 mm</b> (زيادة)<br>T = 10.300 + 0.108 = <b>10.408 m</b>'),why:'الماء الأقل كثافة يزيد الغاطس.'});
add({id:'l4-3',g:'lec',type:'calc',src:'محاضرة 4 ص10 · محاضرة د. بسمة ص8 (Example 3)',
en:'A ship has a summer load draught of 5.80 m, FWA = 140 mm and TPC of 21.82. the ship is loading at a berth in dock water RD 1.007 and the present draught is 5.74 m. Calculate the maximum amount of cargo that can still be loaded for the ship to be at the summer load line mark on reaching the sea allowing for 26 tons of fuel still to be loaded prior to sailing',
ar:'سفينة غاطس صيفها 5.80 م و FWA = 140 مم و TPC = 21.82، تُحمَّل في مياه كثافتها 1.007 وغاطسها الحالي 5.74 م. احسب أقصى بضاعة يمكن تحميلها لتكون على خط الصيف عند وصولها البحر مع تحميل 26 طن وقود قبل الإبحار.',
nums:[n('أقصى كمية بضاعة',318.7,'t',1.5)],
answer:F('DWA = 140 × 0.018/0.025 = 100.8 mm<br>Permitted draught = 5.901 m → sinkage = 16.08 cm<br>TPC<sub>DW</sub> = 21.82 × 1.007/1.025 = 21.44<br>Cargo = 16.08 × 21.44 − 26 = <b>318.7 t</b>'),why:'نصحح TPC لمياه الميناء ثم نطرح وزن الوقود.'});
add({id:'l4-4',g:'lec',type:'calc',src:'محاضرة 4 ص11 (Example 4)',
en:'A ship is floating in dock water RD 1.002at a draught of 4.30 m. How much more cargo must be loaded to ensure that the ship will be at the winter load line mark given that the winter draught corresponding to the winter displacement is 4.32 m and the TPC is 21.60 and the FWA is 100 mm.',
ar:'سفينة تطفو في مياه كثافتها 1.002 بغاطس 4.30 م. كم من البضاعة يجب تحميلها لتكون على خط الشتاء، علمًا بأن غاطس الشتاء 4.32 م و TPC = 21.60 و FWA = 100 مم؟',
nums:[n('البضاعة الإضافية',236.5,'t',1.5)],
answer:F('DWA = 100 × 0.023/0.025 = 92 mm<br>Permitted = 4.32 + 0.092 = 4.412 m → sinkage = 11.2 cm<br>TPC<sub>DW</sub> = 21.60 × 1.002/1.025 = 21.12<br>Cargo = 11.2 × 21.12 = <b>236.5 t</b>'),why:'نضيف DWA إلى غاطس الشتاء ونستخدم TPC المصحح.'});
add({id:'l5-1',g:'lec',type:'calc',src:'محاضرة 5 ص11-15 (Example 1)',
en:'A ship 100 m long, 15 m beam and 12 m deep is floating on an even keel at a draft of 6 m. The block coefficient is 0.8. The ship is floating in salt water. Find the cargo to discharge so that the ship will float at the same draft in fresh water.',
ar:'سفينة طولها 100 م وعرضها 15 م وعمقها 12 م تطفو مستوية بغاطس 6 م في مياه مالحة ومعامل كتلتها 0.8. أوجد البضاعة الواجب تفريغها لتطفو بنفس الغاطس في مياه عذبة.',
nums:[n('البضاعة المفرغة',180,'t',.5)],answer:F('∇ = 100×15×6×0.8 = 7200 m³<br>Cargo = 7200 × (1.025 − 1.000) = <b>180 t</b>'),why:'بنفس الغاطس يحمل الماء العذب وزنًا أقل.'});
add({id:'l5-2',g:'lec',type:'calc',src:'محاضرة 5 ص16 (Example 2)',
en:'A ship floats at an even-keel draught of 3.86 m in salt water of relative density (RD) 1.025. The length and breadth at the waterline are 84.0 m and 14.0 m, respectively. If the block coefficient (CB) is 0.742, calculate:\n(a) The displacement of the ship in tonnes.\n(b) The draught of the ship when floating in dock water of relative density (RD) 1.006, assuming that the block coefficient remains constant over the range of draughts concerned.',
ar:'سفينة تطفو بغاطس 3.86 م في مياه مالحة (1.025)، وطولها وعرضها عند خط الماء 84 م و 14 م ومعامل الكتلة 0.742. احسب: (أ) الإزاحة بالطن. (ب) الغاطس في مياه ميناء كثافتها 1.006 مع ثبات معامل الكتلة.',
nums:[n('(a) الإزاحة',3452.41,'t',1),n('(b) الغاطس',3.933,'m',.004)],answer:F('Δ = 84×14×3.86×0.742×1.025 = <b>3452.4 t</b><br>T = 3.86 × 1.025/1.006 = <b>3.933 m</b>'),why:'مع ثبات CB يتناسب الغاطس عكسيًا مع الكثافة.'});
add({id:'l6-w',g:'lec',type:'calc',src:'محاضرة 6 ص13',
en:'Find the area of the water-plane of a ship 200 meters long, 30 meters beam, which has a water plane area coefficient of 0.8.',
ar:'أوجد مساحة مستوى خط الماء لسفينة طولها 200 م وعرضها 30 م ومعامل مساحة خط الماء 0.8.',
nums:[n('المساحة',4800,'m²',1)],answer:F('A<sub>WP</sub> = 0.8×200×30 = <b>4800 m²</b>'),why:'CW = AWP / (L×B).'});
add({id:'l6-2',g:'lec',type:'calc',src:'محاضرة 6 ص19-23 (Example 2)',
en:'A ship has a length between perpendiculars (LBP) of 150 m and a moulded breadth of 20.5 m. It floats at a mean draught of 8 m and has a displacement mass of 19,500 tonnes. The midship section coefficient CM is 0.94. Taking the density of seawater as 1.025 tonnes/m³, calculate:\nA. The block coefficient CB.\nB. The prismatic coefficient CP.',
ar:'سفينة طولها بين العمودين 150 م وعرضها 20.5 م وغاطسها 8 م وإزاحتها 19500 طن و CM = 0.94. احسب معامل الكتلة CB والمعامل المنشوري CP.',
nums:[n('CB',.773,'',.003),n('CP',.823,'',.003)],answer:F('∇ = 19500/1.025 = 19024.39 m³<br>CB = ∇/(150×20.5×8) = <b>0.773</b><br>CP = CB/CM = <b>0.823</b>'),why:'CP = CB / CM.'});
add({id:'l6-3',g:'lec',type:'calc',src:'محاضرة 6 ص24 (Example 3)',
en:'A ship has a length between perpendiculars (LBP) of 160 m and a breadth of 22 m. It floats at a draft of 9 m and displaces 25,000 tonnes. The midship section area coefficient is 0.96. Taking the density of seawater as 1.025 tonnes/m³, calculate:\nA. The block coefficient.\nB. The prismatic coefficient.',
ar:'سفينة طولها 160 م وعرضها 22 م وغاطسها 9 م وإزاحتها 25000 طن ومعامل قطاع المنتصف 0.96. احسب معامل الكتلة والمعامل المنشوري.',
nums:[n('CB',.77,'',.003),n('CP',.802,'',.003)],answer:F('∇ = 25000/1.025 = 24390.24 m³<br>CB = <b>0.770</b><br>CP = 0.770/0.96 = <b>0.802</b>'),why:'نحول الإزاحة إلى حجم ثم نطبق تعريف المعاملات.'});
add({id:'l6-4',g:'lec',type:'calc',src:'محاضرة 6 ص25 (Example 4)',
en:'Given\n1. Length of ship, (L = 135 m)\n2. Beam, (B = 18 m)\n3. Draught, (T = 7.6 m)\n4. Displacement, (14000 tonnes)\n5. Load water-plane area, (1925 m²)\n6. Immersed amidships section area, (130 m²)\n7. Seawater density, (1.025 tonnes/m³)\nRequired\na. CWL, b. CM, c. CB, d. CP.',
ar:'المعطيات: الطول 135 م، العرض 18 م، الغاطس 7.6 م، الإزاحة 14000 طن، مساحة خط الماء 1925 م²، مساحة قطاع المنتصف المغمور 130 م²، كثافة البحر 1.025. المطلوب: CWL و CM و CB و CP.',
nums:[n('CWL',.792,'',.003),n('CM',.95,'',.003),n('CB',.74,'',.003),n('CP',.778,'',.003)],answer:F('CWL = 1925/(135×18) = <b>0.792</b><br>CM = 130/(18×7.6) = <b>0.950</b><br>∇ = 13658.5 m³<br>CB = <b>0.740</b><br>CP = ∇/(135×130) = <b>0.778</b>'),why:'كل معامل هو نسبة المساحة أو الحجم الفعلي إلى الشكل المنتظم المحيط به.'});
add({id:'l6-5',g:'lec',type:'calc',src:'محاضرة 6 ص26 (Example 5)',
en:'A ship displaces 9450 tons and has a block coefficient of 0.7. The area of the immersed mid-ship section is 106 m². If the beam is 18 m and the draught is 6.7m, calculate\na. the length of the ship and,\nb. the Prismatic coefficient.',
ar:'سفينة إزاحتها 9450 طن ومعامل كتلتها 0.7 ومساحة قطاع المنتصف المغمور 106 م². إذا كان العرض 18 م والغاطس 6.7 م فاحسب طول السفينة والمعامل المنشوري.',
nums:[n('a. الطول',109.21,'m',.2),n('b. CP',.796,'',.003)],answer:F('∇ = 9450/1.025 = 9219.5 m³<br>L = ∇/(0.7×18×6.7) = <b>109.2 m</b><br>CP = ∇/(106×L) = <b>0.796</b>'),why:'اعتبرنا المياه مالحة (1.025) كما في أمثلة المحاضرة.'});
add({id:'l7-1',g:'lec',type:'short',src:'محاضرة 7-8 ص2 · محاضرة 6 ص27',
en:'Imagine we separate this water column from the rest of the fluid. Which forces can we find on this separated part?',
ar:'تخيل أننا فصلنا عمود الماء هذا عن باقي السائل. ما القوى المؤثرة على هذا الجزء المفصول؟',
answer:'<ol class="en"><li>Atmospheric pressure force at the top (downward): p₀ dx dy</li><li>Weight of the column (downward): ρ g z dx dy</li><li>Pressure force at the bottom (upward): p dx dy</li><li>Horizontal pressure forces on all sides (they cancel each other)</li></ol>'+F('p = p₀ + ρ g z'),why:'العمود متزن، لذلك القوة لأعلى تساوي مجموع القوى لأسفل.'});
add({id:'l9-q',g:'lec',type:'essay',src:'محاضرة 9 ص3 (Quiz — Stability)',
en:'A rectangular barge is floating freely in still water. With a neat sketch, indicate the positions of B, G, and M for the three equilibrium conditions and state the sign of GM in each case.',
ar:'بارج مستطيل يطفو بحرية في ماء ساكن. وضح برسم مرتب مواضع B و G و M لحالات الاتزان الثلاث، واذكر إشارة GM في كل حالة.',
answer:'<svg viewBox="0 0 420 190" class="sketch" role="img" aria-label="حالات الاتزان الثلاث">'+[[0,30,90,'Stable: GM > 0'],[140,70,70,'Neutral: GM = 0'],[280,105,60,'Unstable: GM < 0']].map(([x,m,g,t])=>`<rect x="${x+20}" y="50" width="100" height="100"/><path class="wl" d="M${x+5} 100H${x+135}"/><path class="ax" d="M${x+70} 20V150"/><circle cx="${x+70}" cy="125" r="3"/><text x="${x+77}" y="129">B</text><circle cx="${x+70}" cy="${g}" r="3"/><text x="${x+53}" y="${g+4}">G</text><circle cx="${x+70}" cy="${m}" r="3"/><text x="${x+77}" y="${m+4}">M</text><text x="${x+22}" y="175">${t}</text>`).join('')+'</svg><ul class="en"><li>Stable (positive): M above G, GM positive.</li><li>Neutral: M coincides with G, GM = 0.</li><li>Unstable (negative): M below G, GM negative.</li></ul>',
why:'موضع M بالنسبة إلى G يحدد هل العزم الناتج يعيد السفينة أم يقلبها.'});
add({id:'l10-1a',g:'lec',type:'calc',src:'محاضرة 9-10 ص11',
en:'Find the shift of center of gravity of a ship of 1500 tons displacement when a weight of 25 tons mass shifted from the starboard side of the lower hold to the portside on deck through a distance of 15 m.',
ar:'أوجد إزاحة مركز ثقل سفينة إزاحتها 1500 طن عند نقل وزن 25 طن من الجانب الأيمن للعنبر السفلي إلى الجانب الأيسر على السطح لمسافة 15 م.',
nums:[n('G0G1',.25,'m',.003)],answer:F('G₀G₁ = p·d/m = 25×15/1500 = <b>0.25 m</b>'),why:'قانون نقل الأوزان.'});
add({id:'l10-1b',g:'lec',type:'calc',src:'محاضرة 9-10 ص13 · محاضرة 11 ص6-7',
en:'A ship of 6000 tonnes displacement has KM = 7.3m, and KG = 6.7m, and is floating upright. A weight of 60 tonnes already on board is shifted 12m transversely. Find the shift of center of gravity from G0 to G1. Calculate the metacentric height GM.',
ar:'سفينة إزاحتها 6000 طن و KM = 7.3 م و KG = 6.7 م وتطفو قائمة. نُقل وزن 60 طن موجود على متنها مسافة 12 م عرضيًا. أوجد إزاحة مركز الثقل وارتفاع المركز البيني GM.',
nums:[n('G0G1',.12,'m',.003),n('GM',.6,'m',.005)],answer:F('G₀G₁ = 60×12/6000 = <b>0.12 m</b><br>GM = KM − KG = <b>0.6 m</b>'),why:'GM موجب فالسفينة متزنة ابتدائيًا.'});
add({id:'l10-2',g:'lec',type:'calc',src:'محاضرة 9-10 ص17',
en:'A ship of 6000 tonnes displacement has KB = 3m, KM = 5.5m, and GZ = 0.35 m. Find the moment of statical stability.',
ar:'سفينة إزاحتها 6000 طن و KB = 3 م و KM = 5.5 م و GZ = 0.35 م. أوجد عزم الاتزان الاستاتيكي.',
nums:[n('Ms',2100,'t·m',1)],answer:F('Ms = GZ × Δ = 0.35×6000 = <b>2100 t·m</b>'),why:'KB و KM غير مطلوبين لأن GZ معطى مباشرة.'});
add({id:'l10-3',g:'lec',type:'calc',src:'محاضرة 9-10 ص18 (Example 3)',
en:'A box-shaped vessel 65m x 12m x 8m has a KG = 4m, and floats in salt water upright on an even keel at 4 m draft and has a GM = 1m. Find the righting lever GZ at 5 degrees',
ar:'سفينة صندوقية 65×12×8 م و KG = 4 م تطفو قائمة بغاطس 4 م و GM = 1 م. أوجد ذراع الاعتدال GZ عند 5 درجات.',
nums:[n('GZ',.087,'m',.001)],answer:F('GZ = GM·sin φ = 1×sin5° = <b>0.087 m</b>'),why:'صالح لزوايا الميل الصغيرة (الاتزان الابتدائي).'});
add({id:'l10-4',g:'lec',type:'calc',src:'محاضرة 9-10 ص19 (Example 4)',
en:'A box-shaped vessel 65m x 12m x 8m has a KG = 4m, and floats in salt water upright on an even keel at 4 m draft. Calculate GM, and find the righting lever GZ at 7 degrees',
ar:'سفينة صندوقية 65×12×8 م و KG = 4 م وغاطسها 4 م. احسب GM وأوجد ذراع الاعتدال GZ عند 7 درجات.',
nums:[n('GM',1,'m',.005),n('GZ',.122,'m',.003)],answer:F('KB = T/2 = 2 m<br>BM = B²/12T = 3 m<br>GM = 2+3−4 = <b>1 m</b><br>GZ = 1×sin7° = <b>0.122 m</b>'),why:'GM = KB + BM − KG.'});
add({id:'l11-bm',g:'lec',type:'calc',src:'محاضرة 11 ص8',
en:'A box shaped-vessel with a dimensions of 75m long, 12m breadth, and 7m depth, float on an even keel of 6m draft. Calculate the transverse metacenter BM.',
ar:'سفينة صندوقية طولها 75 م وعرضها 12 م وعمقها 7 م تطفو بغاطس 6 م. احسب BM العرضي.',
nums:[n('BM',2,'m',.005)],answer:F('BM = B²/(12T) = 144/(12×6) = <b>2 m</b>'),why:'BM = It/∇ ويختصر للصندوق إلى B²/12T.',
review:'الشريحة تذكر الإجابة 3 م، لكنها لا تتحقق إلا عند غاطس 4 م. بالمعطيات المكتوبة الناتج 2 م.'});
add({id:'l11-kg',g:'lec',type:'calc',src:'محاضرة 11 ص10-11',
en:'Calculate the final KG if 2000 tons of cargo is loaded in the upper deck at VCG 11.2 meters. The ship’s initial displacement is 18000 tons, with an initial KG of 8.75 meters.',
ar:'احسب KG النهائي عند تحميل 2000 طن على السطح العلوي عند VCG = 11.2 م، علمًا بأن الإزاحة الابتدائية 18000 طن و KG الابتدائي 8.75 م.',
nums:[n('KG النهائي',8.995,'m',.003)],answer:F('d = 11.2−8.75 = 2.45 m<br>GG<sub>v</sub> = 2000×2.45/20000 = 0.245 m<br>KG = <b>8.995 m</b>'),why:'مركز الثقل يتحرك نحو الوزن المضاف.'});
add({id:'l11-r',g:'lec',type:'calc',src:'محاضرة 11 ص13',
en:'A ship has displacement of 2400 tonnes and KG = 10.80 m. Find the new KG if a weight of 50 tonnes mass already on board is raised 12 meters vertically.',
ar:'سفينة إزاحتها 2400 طن و KG = 10.80 م. أوجد KG الجديد إذا رُفع وزن 50 طن موجود على متنها 12 م رأسيًا.',
nums:[n('KG الجديد',11.05,'m',.003)],answer:F('GG₁ = 50×12/2400 = 0.25 m<br>KG = 10.80+0.25 = <b>11.05 m</b>'),why:'الوزن موجود على السفينة فالإزاحة لا تتغير.'});

/* ---------- Draft readings ---------- */
[[1,1.7,6,true],[2,6.9,7],[3,12.65,8],[4,7.4,9]].forEach(([i,v,p,unsure])=>add({id:'rv-'+i,g:'rv',type:'draft',src:'review.pdf ص'+p,img:'draft'+i+'.jpg',
en:'',ar:'صورة علامات الغاطس رقم '+i+' (الملف لا يحتوي على نص سؤال): ما قراءة الغاطس عند المنطقة المحددة؟',
nums:[n('قراءة الغاطس',v,'m',.051)],noauto:!!unsure,
answer:F('Draught ≈ <b>'+v.toFixed(2)+' m</b>'),
why:'ارتفاع كل رقم 10 سم والمسافة بين رقمين 10 سم؛ أسفل الرقم هو قيمته وأعلاه قيمته + 0.10 م.',
review:unsure?'القراءة مبدئية وثقتها منخفضة، لذلك لا تدخل في التصحيح الآلي. راجعها مع الدكتورة.':'القراءة مستنتجة من الصورة، فالملف لا يتضمن إجابة.'}));
})();
