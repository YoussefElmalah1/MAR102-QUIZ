/* رسومات توضيحية متحركة (SVG) لكل سؤال — ليست بمقياس رسم، وتعرض المعطيات فقط دون الإجابة */
const ART=(()=>{
const T=(x,y,s,c='')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="middle">${s}</text>`;
const arrow=(x1,y1,x2,y2,c='am')=>{const a=Math.atan2(y2-y1,x2-x1),h=(d)=>`${x2-9*Math.cos(a+d)},${y2-9*Math.sin(a+d)}`;return `<path class="ln ${c}" d="M${x1} ${y1}L${x2} ${y2}"/><polygon class="f-${c}" points="${x2},${y2} ${h(.45)} ${h(-.45)}"/>`};
const sea=(y,c='sea')=>{let d=`M-80 ${y}`;for(let x=-80;x<480;x+=80)d+=`q20 -7 40 0t40 0`;return `<path class="wv ${c}" d="${d}V220H-80Z"/>`};
const hull=(x,y)=>`<g transform="translate(${x} ${y})"><path class="house" d="M22 0V-30H58V0ZM32-30V-44H46V-30"/><path class="cargo" d="M78 0V-16H106V0ZM110 0V-24H138V0ZM142 0V-16H170V0Z"/><path class="hl" d="M5 0H200L225-9L200 34H28Z"/><path class="boot" d="M17 18H210L200 34H28Z"/></g>`;
const bob=s=>`<g class="bob">${s}</g>`;
const section=(extra,cls='roll')=>`${sea(105)}<g class="${cls}"><path class="hl sec" d="M130 45H270V135Q270 160 245 160H155Q130 160 130 135Z"/>${extra}</g>`;
const dot=(x,y,l)=>`<circle class="f-am" cx="${x}" cy="${y}" r="4"/>${T(x+13,y+4,l,'dk')}`;
const S={
 ship:o=>`${bob(hull(85,95))}${sea(112)}${o.cap?T(200,185,o.cap):''}`,
 draught:o=>`${bob(hull(85,95)+arrow(325,112,325,129)+arrow(325,129,325,112)+T(348,125,'T ?'))}${sea(112,o.c||'sea')}${T(100,185,o.a)}${arrow(180,180,220,180,'cy')}${T(300,185,o.b)}`,
 barge:o=>`<g class="bob"><path class="house" d="M90 80L125 55H335L300 80Z"/><path class="hl" d="M90 80H300V140H90Z"/><path class="boot" d="M300 80L335 55V115L300 140Z"/></g>${sea(108)}${T(195,165,'L = '+o.l)}${T(352,95,'B = '+o.b)}${arrow(70,108,70,140)}${T(42,130,'T='+o.t)}`,
 cargo:o=>`${bob(hull(60,108))}<path class="ln wh" d="M345 170V20H170"/><g class="hoist"><path class="ln wh" d="M185 20V55"/><rect class="f-cy" x="168" y="55" width="34" height="20"/></g>${sea(128,o.c)}${T(200,188,o.cap)}`,
 buoy:()=>`${bob(hull(85,95)+arrow(200,30,200,88,'rd')+T(235,40,'Weight'))}${sea(112)}${arrow(200,190,200,138,'cy')}${T(268,175,'Buoyant force')}`,
 sink:()=>`${bob(hull(30,90))}${sea(105)}<g class="sink"><rect class="f-gr" x="305" y="70" width="42" height="42"/></g>${T(140,185,'Steel ship')}${T(326,185,'Steel block')}`,
 stab:o=>section((o.m?dot(200,25,'M')+`<path class="ln wh dash" d="M200 20V165"/>`:'')+dot(200,82,'G')+dot(200,132,'B'))+(o.cap?T(200,190,o.cap):''),
 shift:o=>section(o.v?`<g class="lift"><rect class="f-rd" x="185" y="125" width="30" height="20"/></g>${arrow(245,140,245,70)}`:`<g class="slide"><rect class="f-rd" x="142" y="56" width="30" height="20"/></g>${arrow(165,38,235,38)}`,'still')+T(200,190,o.cap),
 gz:o=>section(dot(200,80,'G')+dot(225,130,'B')+arrow(200,80,200,112,'rd')+arrow(225,130,225,90,'cy'),'heel')+T(200,190,o.cap),
 plan:o=>`<rect class="ln wh dash" x="60" y="55" width="280" height="90"/><path class="draw ln cy" d="M60 70C80 52 250 50 340 100C250 150 80 148 60 130Z"/>${T(200,175,'L = '+o.l)}${T(372,104,'B')}${T(200,104,'A<tspan baseline-shift="sub">WP</tspan>')}`,
 form:o=>`<path class="ln wh dash" d="M60 70H290V165H60ZM60 70L115 35H345L290 70M345 35V130L290 165"/><g class="bob"><path class="draw ln cy" d="M70 90Q180 70 330 75Q310 135 250 155H110Q80 140 70 90Z"/></g>${T(200,192,o.cap)}`,
 cars:()=>`${bob(hull(130,95))}${sea(125)}<path class="ln wh" d="M20 118H105L150 118"/><g class="drive"><path class="f-am" d="M20 112V102H30L36 94H52L60 102H68V112Z"/><circle class="f-gr" cx="32" cy="113" r="5"/><circle class="f-gr" cx="56" cy="113" r="5"/></g>${T(200,185,'Wheeled cargo')}`,
 fp:()=>`${bob(hull(85,95))}${sea(112)}<path class="ln am dash" d="M300 40V165"/>${T(322,52,'?')}`,
 tank:()=>`${sea(105)}<g class="roll"><path class="hl sec" d="M110 45H290V160H110Z"/><path class="slosh" d="M118 115Q160 100 200 115T282 115V152H118Z"/></g>${T(200,190,'Partially filled tank')}`,
 column:()=>`${sea(55)}<rect class="f-or" x="175" y="55" width="50" height="115"/>${arrow(200,12,200,52,'am')}${arrow(130,120,172,120,'rd')}${arrow(270,120,228,120,'rd')}${arrow(200,210,200,173,'cy')}${T(250,112,'?')}`,
 fleet:()=>`${sea(75)}<g class="bob"><g transform="scale(.6)">${hull(30,120)}${hull(390,120)}</g></g><g class="bob b2"><g transform="scale(.75)">${hull(150,190)}</g></g>`
};
const D=(a,b,c)=>['draught',{a,b,c}], C=(cap,c)=>['cargo',{cap,c}], B=(l,b,t)=>['barge',{l,b,t}], P=cap=>['ship',{cap}];
const MAP={
'a1-1a':D('Fresh water 1.000','Sea water 1.025'),'a1-1b':D('Salt water','Fresh water','fresh'),'a1-1c':D('Salt water','Dock water','dock'),'a1-1d':D('FW 1000 kg/m³','SW 1025 kg/m³'),
'a1-2':D('SW 1.025','DW 1.018','dock'),'a1-3':D('DW 1.004','DW 1.016','dock'),'a1-4':C('DW 1.009 · T = 5.67 m → 6.20 m','dock'),
'a2-1':B('72 m','14 m','4.5'),'a2-2':P('LBP 68 · B 13 · T 4.2 · CB 0.76'),'a2-3':B('80 m','15 m','4.8'),'a2-4':P('LBP 60 · B 12 · T 4.0 · CB 0.75'),
'a2-5a':['sink'],'a2-5b':['buoy'],'a2-5c':['fleet'],'a2-5d':C('Cargo · Construction · Area'),'a2-5e':P('Framing arrangement'),
'a3-1':P('Draw B, G and M'),'a3-2':B('60 m','10 m','4.8'),
'lab-1':P('Underwater volume — centre = ?'),'lab-2':['form',{cap:'Volume ∇ vs. prism'}],'lab-3':P('Ship lines plan'),'lab-4':C('Sinkage of 1 cm'),'lab-5':P('Planes of symmetry ?'),
'lab-6':['gz',{cap:'Temporary inclination'}],'lab-7':['cars'],'lab-8':['fp'],'lab-9':['shift',{cap:'Inclining experiment'}],'lab-10':['gz',{cap:'Large GM'}],'lab-11':['tank'],'lab-12':['tank'],
'l2-1':D('SW · 9.80 m','Fresh water','fresh'),'l2-2':D('SW · 10.300 m','DW 1.014','dock'),'l4-3':C('DW 1.007 · cargo + 26 t fuel','dock'),'l4-4':C('DW 1.002 · load to Winter mark','dock'),
'l5-1':C('Discharge cargo: SW → FW'),'l5-2':D('SW · 3.86 m','DW 1.006','dock'),
'l6-w':['plan',{l:'200 m (B = 30 m)'}],'l6-2':['form',{cap:'150 × 20.5 × 8 m · 19500 t'}],'l6-3':['form',{cap:'160 × 22 × 9 m · 25000 t'}],'l6-4':['form',{cap:'135 × 18 × 7.6 m · 14000 t'}],'l6-5':['form',{cap:'9450 t · B 18 · T 6.7'}],
'l7-1':['column'],'l9-q':['stab',{m:1,cap:'B · G · M'}],
'l10-1a':['shift',{cap:'p = 25 t · d = 15 m'}],'l10-1b':['shift',{cap:'p = 60 t · d = 12 m'}],'l10-2':['gz',{cap:'GZ = 0.35 m · Δ = 6000 t'}],'l10-3':['gz',{cap:'GM = 1 m · φ = 5°'}],'l10-4':['gz',{cap:'KG = 4 m · φ = 7°'}],
'l11-bm':B('75 m','12 m','6'),'l11-kg':C('2000 t at VCG 11.2 m'),'l11-r':['shift',{v:1,cap:'50 t raised 12 m'}]};
return id=>{const m=MAP[id];return m?`<svg class="art" viewBox="0 0 400 200" role="img" aria-label="رسم توضيحي للسؤال" direction="ltr">${S[m[0]](m[1]||{})}</svg>`:''};
})();

/* English explanations */
const WHY_EN={
'a1-1a':'The weight is constant and Δ = ρ × ∇, so a higher density needs less displaced volume.',
'a1-1b':'FWA measures the effect of the full density difference (1.025 to 1.000) on the draught.',
'a1-1c':'Dock water density lies between 1.000 and 1.025, so DWA is a proportion of FWA.',
'a1-1d':'It is a ratio of two densities, so it has no unit.',
'a1-2':'The ship moves into less dense water, so she sinks deeper.',
'a1-3':'Moving into denser water reduces the draught.',
'a1-4':'The given TPC is for seawater but loading is in dock water, so TPC must be corrected.',
'a2-1':'The weight is constant, so the draught of a box barge is inversely proportional to density.',
'a2-2':'CB converts the box volume L×B×T into the true displaced volume.',
'a2-3':'Fresh water is less dense, so more volume must be displaced.',
'a2-4':'Δ = L × B × T × CB × ρ.',
'a2-5a':'Material alone does not decide floating; volume, shape and overall density do.',
'a2-5b':'The buoyant force comes from the pressure difference between bottom and top.',
'a2-5c':'The classification is based on the function of the ship.',
'a2-5d':'These factors decide the ship’s shape, equipment and building material.',
'a2-5e':'The framing system is the way the outer shell plating is stiffened.',
'a3-1':'The position of M relative to G (GM) decides the stability of the ship.',
'a3-2':'For a box barge, B is at half the draught.',
'lab-1':'B is the centroid of the underwater volume.','lab-2':'CP = ∇ / (AM × L).','lab-3':'The body plan shows the transverse sections.','lab-4':'TPC means Tonnes Per Centimetre immersion.','lab-5':'A ship is symmetrical only between port and starboard.','lab-6':'Heel is temporary and due to external forces; list is due to weight distribution.','lab-7':'Ro-Ro means Roll-on / Roll-off.','lab-8':'FP means Forward Perpendicular.','lab-9':'The inclining experiment locates the ship’s centre of gravity.','lab-10':'A large GM gives a large righting moment and quick rolling.','lab-11':'Longitudinal bulkheads reduce the breadth of the free surface; the effect varies with breadth cubed.','lab-12':'Free surface causes a virtual rise of G, so GM is reduced.',
'l1-1':'(1) is across the section, (2) keel to waterline, (3) keel to deck, (4) extreme end to end.',
'l2-1':'From salt to fresh water the draught increases by the full FWA.','l2-2':'Less dense water increases the draught.','l4-3':'Correct TPC for dock water, then deduct the fuel.','l4-4':'Add DWA to the winter draught and use the corrected TPC.','l5-1':'At the same draught fresh water supports less weight.','l5-2':'With constant CB, draught is inversely proportional to density.','l6-w':'CW = AWP / (L × B).','l6-2':'CP = CB / CM.','l6-3':'Convert displacement to volume, then apply the coefficient definitions.','l6-4':'Each coefficient compares the real area or volume with the regular shape around it.','l6-5':'Seawater (1.025) is assumed, as in the lecture examples.','l7-1':'The column is in equilibrium, so the upward force equals the downward forces.','l9-q':'The position of M relative to G decides whether the moment rights or capsizes the ship.','l10-1a':'Law of shifting masses.','l10-1b':'GM is positive, so the ship is initially stable.','l10-2':'KB and KM are not needed because GZ is given.','l10-3':'GZ = GM sin φ is valid for small angles of heel.','l10-4':'GM = KB + BM − KG.','l11-bm':'BM = I/∇, which reduces to B²/12T for a box.','l11-kg':'G moves towards the added weight.','l11-r':'The weight is already on board, so displacement does not change.',
'rv-1':'Each figure is 10 cm high with a 10 cm gap; its bottom edge is its value.'};
['rv-2','rv-3','rv-4'].forEach(k=>WHY_EN[k]=WHY_EN['rv-1']);
const LABEL_EN={'نوع التغير':'Type of change','التغير في الغاطس':'Change in draught','أقصى كمية بضاعة':'Maximum cargo','1. الإزاحة':'1. Displacement','2. الغاطس في العذبة':'2. Fresh water draught','الإزاحة':'Displacement','1. الحجم المغمور':'1. Underwater volume','2. الإزاحة':'2. Displacement','3. قوة الطفو':'3. Buoyant force','4. الغاطس في العذبة':'4. Fresh water draught','5. KB':'5. KB','غاطس الوصول':'Arrival draught','البضاعة الإضافية':'Additional cargo','البضاعة المفرغة':'Cargo to discharge','(a) الإزاحة':'(a) Displacement','(b) الغاطس':'(b) Draught','المساحة':'Water-plane area','a. الطول':'a. Length','b. CP':'b. CP','KG النهائي':'Final KG','KG الجديد':'New KG','قراءة الغاطس':'Draught reading'};
function finalAnswer(q){
  if(!q.nums)return '';
  const row=ar=>q.nums.map(f=>`${ar?f.label:(LABEL_EN[f.label]||f.label)}: <b dir="ltr">${f.options?f.options[f.value].replace(ar?/\s*\(.*\)/:/^.*\((.*)\)/,ar?'':'$1'):f.value.toLocaleString('en',{maximumFractionDigits:4})+' '+f.unit}</b>`).join(ar?'، ':', ');
  return `<div class="final"><p class="en"><b>Final answer —</b> ${row(false)}</p><p><b>الإجابة النهائية —</b> ${row(true)}</p></div>`;
}
