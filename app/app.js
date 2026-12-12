'use strict';
{
/* ---------- utilities ---------- */
const $=s=>document.querySelector(s);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const NAMES=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const nn=n=>NAMES[((n%12)+12)%12]+(Math.floor(n/12)-1);
const mtof=n=>440*2**((n-69)/12);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isBlack=n=>[1,3,6,8,10].includes(((n%12)+12)%12);
let toastT;
function toast(msg,undoable){const t=$('#toast'),hide=()=>{t.classList.remove('on');t.querySelector('button')?.remove()};t.textContent=msg;if(undoable){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{undo();hide()};t.appendChild(b)}t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(hide,undoable?5000:2600)}
const errMsg=e=>String(e?.message||e||'Unknown error').replace(/^Error invoking remote method '[^']+': (Error: )?/,'');

/* ---------- sound definitions ---------- */
const BASE={engine:'analog',name:'Init',vol:.8,pan:0,rev:.2,dly:0,cho:0,a:.005,d:.4,s:.7,r:.3,
 cut:8000,res:.7,fenv:0,fa:.005,fd:.3,fs:0,ftype:'lowpass',ktrack:.5,
 w1:'sawtooth',w2:'sawtooth',semi2:0,cent2:7,mix2:.5,sub:0,noise:0,uni:1,spread:12,vibR:5,vibD:0,
 tone:.6,hard:.5,str:1.2,width:.5,dlen:1,index:2,ratio:3.5,tine:.4,trem:0,damp:.5,body:.5,tune:0,dmul:1,
 b0:8,b1:8,b2:8,b3:0,b4:0,b5:0,b6:0,b7:0,b8:0,perc:0,click:.3,rot:0,pump:0,prog:0,real:0};
const FACTORY=[
 {name:'Grand Piano',engine:'piano',a:.002,r:.28,tone:.6,hard:.5,width:.6,rev:.22},
 {name:'Concert Grand',engine:'grand',a:.001,r:.35,tone:.72,width:.5,rev:.22},
 {name:'Mellow Grand',engine:'grand',a:.002,r:.5,tone:.42,width:.6,rev:.32},
 {name:'Bright Grand',engine:'grand',a:.001,r:.3,tone:.95,width:.45,rev:.16},
 {name:'Bright Piano',engine:'piano',a:.002,r:.22,tone:.92,hard:.85,width:.5,str:2,rev:.15},
 {name:'Electric Piano',engine:'epiano',a:.002,d:2.6,s:.12,r:.45,index:2.2,tine:.45,trem:.25,tone:.5,rev:.2,cho:.35},
 {name:'Drawbar Organ',engine:'organ',a:.006,d:1,s:1,r:.06,b0:8,b1:8,b2:8,b3:6,b4:0,b5:4,b6:0,b7:0,b8:3,perc:.45,click:.35,rot:.35,rev:.2},
 {name:'Strings',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:9,mix2:.5,uni:3,spread:16,a:.35,d:.6,s:.85,r:.9,cut:3200,res:.5,fenv:.6,fa:.4,fd:.8,fs:.5,vibR:5.2,vibD:7,rev:.45,cho:.3},
 {name:'Warm Pad',engine:'analog',w1:'sawtooth',w2:'triangle',semi2:12,cent2:4,mix2:.45,uni:3,spread:24,a:.9,d:1.5,s:.8,r:1.8,cut:1300,res:1.2,fenv:1.4,fa:1,fd:1.6,fs:.3,rev:.6,cho:.4,dly:.12},
 {name:'Synth Lead',engine:'analog',w1:'square',w2:'sawtooth',cent2:8,mix2:.5,a:.004,d:.3,s:.9,r:.15,cut:3800,res:4,fenv:2,fa:.001,fd:.25,fs:.3,vibR:5.5,vibD:10,dly:.3,rev:.18},
 {name:'Synth Bass',engine:'analog',w1:'sawtooth',w2:'square',semi2:-12,cent2:0,mix2:.4,sub:.5,a:.002,d:.3,s:.8,r:.08,cut:520,res:5,fenv:2.6,fa:.001,fd:.22,fs:.15,ktrack:.3,rev:0,vol:.85},
 {name:'Brass',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:6,mix2:.5,uni:2,spread:8,a:.06,d:.5,s:.85,r:.2,cut:850,res:1,fenv:2.3,fa:.08,fd:.45,fs:.6,vibR:5,vibD:5,rev:.25},
 {name:'Nylon Guitar',engine:'pluck',a:.001,r:.35,damp:.45,body:.55,tone:.5,dlen:1,width:.3,rev:.22},
 {name:'Bells',engine:'fm',a:.001,d:4,s:0,r:2,ratio:3.5,index:4,tone:.5,rev:.45,dly:.1},
 {name:'Marimba',engine:'fm',a:.001,d:.7,s:0,r:.4,ratio:4,index:1.6,tone:.2,rev:.25},
 {name:'Drum Kit',engine:'drums',rev:.12,tone:.6,tune:0,dmul:1,vol:.9},
 {name:'Soft Piano',engine:'piano',a:.004,r:.4,tone:.3,hard:.2,width:.6,str:.8,rev:.35},
 {name:'Rhodes Soft',engine:'epiano',a:.002,d:3.2,s:.15,r:.5,index:1.4,tine:.25,trem:.4,tone:.35,rev:.25,cho:.2},
 {name:'Jazz Organ',engine:'organ',a:.005,d:1,s:1,r:.05,b0:8,b1:8,b2:8,b3:0,b4:0,b5:0,b6:0,b7:0,b8:0,perc:.65,click:.5,rot:.5,rev:.15},
 {name:'Glass Keys',engine:'fm',a:.001,d:2.5,s:.1,r:1.2,ratio:7,index:2.5,tone:.6,rev:.4,dly:.15},
 {name:'Supersaw',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:12,mix2:.5,uni:7,spread:28,a:.01,d:.5,s:.85,r:.35,cut:6000,res:.8,fenv:.5,fa:.01,fd:.4,fs:.6,rev:.35,dly:.2,cho:.2},
 {name:'Pluck Synth',engine:'analog',w1:'sawtooth',w2:'square',semi2:12,cent2:0,mix2:.3,a:.001,d:.35,s:0,r:.25,cut:900,res:2,fenv:3.5,fa:.001,fd:.18,fs:0,rev:.3,dly:.3},
 {name:'Chip Lead',engine:'analog',w1:'square',w2:'square',semi2:12,cent2:0,mix2:.2,a:.001,d:.1,s:.9,r:.05,cut:12000,res:.7,vibR:6,vibD:12,dly:.15,rev:.1},
 {name:'Sub Bass',engine:'analog',w1:'sine',w2:'triangle',semi2:0,cent2:0,mix2:.2,sub:.6,a:.004,d:.4,s:.9,r:.12,cut:900,res:.7,rev:0,vol:.9},
 {name:'808 Bass',engine:'analog',w1:'sine',w2:'sine',semi2:12,cent2:0,mix2:.15,sub:.3,a:.002,d:1.8,s:0,r:.4,cut:2000,res:.7,rev:0,vol:1},
 {name:'Acid Bass',engine:'analog',w1:'sawtooth',w2:'sawtooth',mix2:0,a:.002,d:.25,s:.6,r:.08,cut:350,res:14,fenv:4,fa:.001,fd:.2,fs:.1,ktrack:.4,dly:.15,rev:0},
 {name:'Choir Pad',engine:'analog',w1:'triangle',w2:'sawtooth',semi2:12,cent2:6,mix2:.25,uni:5,spread:18,a:.7,d:1,s:.9,r:1.6,cut:1800,res:1.5,fenv:.4,fa:.8,fd:1.2,fs:.6,vibR:4.5,vibD:9,rev:.65,cho:.5},
 {name:'Dark Pad',engine:'analog',w1:'sawtooth',w2:'sawtooth',semi2:-12,cent2:5,uni:4,spread:20,a:1.5,d:2,s:.8,r:2.5,cut:700,res:1,fenv:.8,fa:2,fd:2,fs:.5,rev:.7,dly:.2,cho:.3},
 {name:'Cello Section',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:7,mix2:.5,uni:3,spread:12,a:.2,d:.5,s:.9,r:.6,cut:1600,res:.6,fenv:.5,fa:.3,fd:.6,fs:.7,vibR:5,vibD:8,rev:.4},
 {name:'Steel Guitar',engine:'pluck',a:.001,r:.4,damp:.2,body:.35,tone:.8,dlen:1.3,width:.4,rev:.2},
 {name:'Harp',engine:'pluck',a:.001,r:1,damp:.1,body:.2,tone:.75,dlen:1.6,width:.7,rev:.45},
 {name:'Vibraphone',engine:'fm',a:.001,d:3,s:0,r:1.5,ratio:4,index:1.2,tone:.3,rev:.35,cho:.15},
 {name:'Kalimba',engine:'fm',a:.001,d:1.2,s:0,r:.6,ratio:5.4,index:1.8,tone:.4,rev:.3},
 {name:'808 Kit',engine:'drums',tune:-3,dmul:1.8,tone:.4,rev:.08,vol:.95},
 {name:'Tight Kit',engine:'drums',tune:1,dmul:.6,tone:.8,rev:.1},
 {name:'Lo-fi Kit',engine:'drums',tune:-1,dmul:.8,tone:.25,rev:.15},
 {name:'House Kit',engine:'drums',tune:-1,dmul:1.15,tone:.75,rev:.1,vol:.95},
 {name:'Club Stab',engine:'analog',w1:'sawtooth',w2:'square',cent2:10,mix2:.45,uni:3,spread:14,a:.002,d:.3,s:.15,r:.18,cut:1900,res:2,fenv:2.2,fa:.001,fd:.16,fs:.1,rev:.3,dly:.15,pump:.75},
 {name:'Rolling Bass',engine:'analog',w1:'sawtooth',w2:'square',semi2:-12,cent2:0,mix2:.35,sub:.6,a:.002,d:.18,s:.5,r:.06,cut:380,res:3,fenv:2.2,fa:.001,fd:.12,fs:.1,ktrack:.4,rev:0,vol:.85,pump:.5},
 {name:'Garage Organ',engine:'organ',a:.004,d:1,s:1,r:.06,b0:8,b1:0,b2:8,b3:8,b4:0,b5:0,b6:0,b7:0,b8:6,perc:.5,click:.5,rot:.2,rev:.2,pump:.6},
 {name:'Deep Keys',engine:'epiano',a:.002,d:2.6,s:.12,r:.45,index:1.8,tine:.35,trem:.1,tone:.45,rev:.3,cho:.25,dly:.12,pump:.55},
 {name:'Vox Chop',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:8,mix2:.5,uni:2,spread:10,ftype:'bandpass',cut:1100,res:4,fenv:1.2,fa:.01,fd:.15,fs:.3,a:.005,d:.2,s:.5,r:.1,vibR:5,vibD:8,rev:.35,dly:.3},
 {name:'Club Pad',engine:'analog',w1:'sawtooth',w2:'sawtooth',cent2:10,mix2:.5,uni:5,spread:22,a:.05,d:.8,s:.8,r:.5,cut:2600,res:.8,fenv:.5,fa:.1,fd:.6,fs:.6,rev:.45,cho:.3,pump:.8}
].map(p=>({...BASE,...p}));
const PCATS=['All sounds','Real instruments','Keys','Guitars','Bass','Strings & orchestra','Brass & winds','Synth','Pads & choirs','Plucked & mallets','World','Drums & percussion','Sound effects'];
const PCAT={'Grand Piano':2,'Concert Grand':2,'Mellow Grand':2,'Bright Grand':2,'Bright Piano':2,'Electric Piano':2,'Drawbar Organ':2,'Soft Piano':2,'Rhodes Soft':2,'Jazz Organ':2,'Glass Keys':2,'Garage Organ':2,'Deep Keys':2,
 'Synth Lead':7,'Supersaw':7,'Pluck Synth':7,'Chip Lead':7,'Club Stab':7,'Vox Chop':7,'Synth Bass':4,'Sub Bass':4,'808 Bass':4,'Acid Bass':4,'Rolling Bass':4,
 'Strings':5,'Cello Section':5,'Brass':6,'Warm Pad':8,'Choir Pad':8,'Dark Pad':8,'Club Pad':8,'Nylon Guitar':3,'Steel Guitar':3,'Bells':9,'Marimba':9,'Harp':9,'Vibraphone':9,'Kalimba':9,
 'Drum Kit':11,'808 Kit':11,'Tight Kit':11,'Lo-fi Kit':11,'House Kit':11};
/* real instruments: General MIDI programs played from recordings (the MuseScore General sound bank, in vendor/gm/).
   [program, name, category, reverb]; programs 0, 1 and 3 are the concert grand's job */
const GMI=[[2,'Electric Grand',2],[4,'Tine Piano',2],[5,'FM Piano',2],[6,'Harpsichord',2],[7,'Clavinet',2],[8,'Celesta',9],[9,'Glockenspiel',9],[10,'Music Box',9],[11,'Vibes',9],[12,'Wood Marimba',9],[13,'Xylophone',9],[14,'Tubular Bells',9],[15,'Dulcimer',9],
 [16,'Tonewheel Organ',2],[17,'Percussive Organ',2],[18,'Rock Organ',2],[19,'Church Organ',2,.45],[20,'Reed Organ',2],[21,'Accordion',10],[22,'Harmonica',6],[23,'Bandoneon',10],
 [24,'Classical Guitar',3],[25,'Acoustic Guitar',3],[26,'Jazz Guitar',3],[27,'Clean Electric Guitar',3],[28,'Muted Guitar',3],[29,'Overdrive Guitar',3],[30,'Distortion Guitar',3],[31,'Guitar Harmonics',3],
 [32,'Upright Bass',4,.12],[33,'Finger Bass',4,.08],[34,'Pick Bass',4,.08],[35,'Fretless Bass',4,.1],[36,'Slap Bass',4,.08],[37,'Pop Bass',4,.08],[38,'Analog Bass',4,.05],[39,'Digital Bass',4,.05],
 [40,'Violin',5,.3],[41,'Viola',5,.3],[42,'Cello',5,.3],[43,'Contrabass',5,.3],[44,'Tremolo Strings',5,.35],[45,'Pizzicato Strings',5,.3],[46,'Concert Harp',9,.35],[47,'Timpani',5,.35],
 [48,'String Ensemble',5,.35],[49,'Slow Strings',5,.4],[50,'Synth Strings',8,.35],[51,'Synth Strings 2',8,.35],[52,'Choir Aahs',8,.45],[53,'Voice Oohs',8,.4],[54,'Synth Voice',8,.4],[55,'Orchestra Hit',5,.3],
 [56,'Trumpet',6,.25],[57,'Trombone',6,.25],[58,'Tuba',6,.25],[59,'Muted Trumpet',6,.25],[60,'French Horn',6,.35],[61,'Brass Section',6,.25],[62,'Synth Brass',7],[63,'Synth Brass 2',7],
 [64,'Soprano Sax',6],[65,'Alto Sax',6],[66,'Tenor Sax',6],[67,'Baritone Sax',6],[68,'Oboe',6,.3],[69,'English Horn',6,.3],[70,'Bassoon',6,.3],[71,'Clarinet',6,.3],
 [72,'Piccolo',6,.3],[73,'Flute',6,.3],[74,'Recorder',6,.25],[75,'Pan Flute',10,.35],[76,'Blown Bottle',10,.35],[77,'Shakuhachi',10,.35],[78,'Whistle',6,.25],[79,'Ocarina',10,.3],
 [80,'Square Lead',7],[81,'Saw Lead',7],[82,'Calliope Lead',7],[83,'Chiff Lead',7],[84,'Charang',7],[85,'Voice Lead',7],[86,'Fifths Lead',7],[87,'Bass & Lead',7],
 [88,'New Age Pad',8,.45],[89,'Analog Warm Pad',8,.45],[90,'Polysynth Pad',8,.4],[91,'Space Voice Pad',8,.5],[92,'Bowed Pad',8,.45],[93,'Metallic Pad',8,.45],[94,'Halo Pad',8,.5],[95,'Sweep Pad',8,.5],
 [96,'Rain',12,.4],[97,'Soundtrack',12,.45],[98,'Crystal',12,.45],[99,'Atmosphere',12,.45],[100,'Brightness',12,.4],[101,'Goblins',12,.45],[102,'Echoes',12,.45],[103,'Sci-fi',12,.45],
 [104,'Sitar',10],[105,'Banjo',10],[106,'Shamisen',10],[107,'Koto',10],[108,'Thumb Piano',10],[109,'Bagpipe',10],[110,'Fiddle',10],[111,'Shanai',10],
 [112,'Tinkle Bell',9],[113,'Agogo',11],[114,'Steel Drums',10],[115,'Woodblock',11],[116,'Taiko Drum',11,.3],[117,'Melodic Tom',11],[118,'Synth Drum',11],[119,'Reverse Cymbal',11],
 [120,'Guitar Fret Noise',12],[121,'Breath Noise',12],[122,'Seashore',12],[123,'Bird Tweet',12],[124,'Telephone Ring',12],[125,'Helicopter',12],[126,'Applause',12],[127,'Gunshot',12]];
GMI.forEach(([prog,name,c,rev])=>{FACTORY.push({...BASE,engine:'gm',name,prog,a:.001,r:1,tone:1,rev:rev??.2,cho:0});PCAT[name]=c});
FACTORY.push(...[{name:'Studio Kit',real:1,tone:.75,rev:.12,vol:.9},{name:'Big Room Kit',real:1,tune:-1,dmul:1.2,tone:.65,rev:.32,vol:.9},{name:'Tight Studio Kit',real:1,tune:1,dmul:.7,tone:.85,rev:.08,vol:.9}].map(p=>({...BASE,engine:'drums',dmul:1,tune:0,...p})));
['Studio Kit','Big Room Kit','Tight Studio Kit'].forEach(n=>PCAT[n]=11);
const isReal=p=>p.engine==='gm'||p.engine==='grand'||(p.engine==='drums'&&p.real);
let psq='';
const inCat=(p,c)=>(!c||(c===1?isReal(p):PCAT[p.name]===c))&&(!psq||p.name.toLowerCase().includes(psq));
let pcat=0;
const ENGL={gm:'S',grand:'G',piano:'P',epiano:'E',organ:'O',analog:'A',pluck:'K',fm:'F',drums:'D'};
const WAVES=['sawtooth','square','triangle','sine'];
const DRUMN=['Kick','Rim','Snare','Clap','Snare 2','Low tom','Closed hat','Mid tom','Pedal hat','High tom','Open hat','Crash'];
const SND=[
 ['Character',[['tone','Brightness',0,1,.6,{u:'%',e:'PEKFDGS'}],['hard','Hammer',0,1,.5,{u:'%',e:'P'}],['str','Detune',0,6,1.2,{u:'ct',e:'P'}],['width','Stereo',0,1,.5,{u:'%',e:'PKG'}],['dlen','Length',.2,3,1,{u:'×',e:'PK'}],['index','FM depth',0,10,2,{e:'EF'}],['ratio','Mod ratio',.5,12,3.5,{st:.01,e:'F'}],['tine','Tine',0,1,.4,{u:'%',e:'E'}],['trem','Tremolo',0,1,0,{u:'%',e:'E'}],['damp','Damping',0,1,.5,{u:'%',e:'K'}],['body','Body',0,1,.5,{u:'%',e:'K'}],['tune','Tune',-12,12,0,{u:'st',st:1,e:'D'}],['dmul','Decay',.25,3,1,{u:'×',e:'D'}]]],
 ['Drawbars',['16′','5⅓′','8′','4′','2⅔′','2′','1⅗′','1⅓′','1′'].map((l,i)=>['b'+i,l,0,8,i<3?8:0,{st:1,e:'O'}])],
 ['Organ',[['perc','Percussion',0,1,0,{u:'%',e:'O'}],['click','Key click',0,1,.3,{u:'%',e:'O'}],['rot','Rotary',0,1,0,{u:'%',e:'O'}]]],
 ['Oscillators',[['w1','Osc 1',WAVES,null,'sawtooth',{e:'A'}],['w2','Osc 2',WAVES,null,'sawtooth',{e:'A'}],['mix2','Osc 2 mix',0,1,.5,{u:'%',e:'A'}],['semi2','Osc 2 tune',-24,24,0,{u:'st',st:1,e:'A'}],['cent2','Osc 2 fine',-50,50,7,{u:'ct',st:1,e:'A'}],['uni','Unison',1,7,1,{st:1,e:'A'}],['spread','Spread',0,50,12,{u:'ct',e:'A'}],['sub','Sub',0,1,0,{u:'%',e:'A'}],['noise','Noise',0,1,0,{u:'%',e:'A'}]]],
 ['Filter',[['ftype','Type',['lowpass','highpass','bandpass','notch'],null,'lowpass',{e:'A'}],['cut','Cutoff',20,20000,8000,{u:'Hz',log:1,e:'A'}],['res','Resonance',.1,20,.7,{log:1,e:'A'}],['fenv','Env amount',-4,6,0,{u:'oct',st:.1,e:'A'}],['fa','Attack',.001,5,.005,{u:'s',log:1,e:'A'}],['fd','Decay',.01,10,.3,{u:'s',log:1,e:'A'}],['fs','Sustain',0,1,0,{u:'%',e:'A'}],['ktrack','Key track',0,1,.5,{u:'%',e:'A'}]]],
 ['Amp envelope',[['a','Attack',.001,5,.005,{u:'s',log:1,e:'PEOAKFGS'}],['d','Decay',.01,10,.4,{u:'s',log:1,e:'EOAF'}],['s','Sustain',0,1,.7,{u:'%',e:'EOAF'}],['r','Release',.005,8,.3,{u:'s',log:1,e:'PEOAKFGS'}]]],
 ['Vibrato',[['vibR','Rate',.1,12,5,{u:'Hz',log:1,e:'A'}],['vibD','Depth',0,50,0,{u:'ct',e:'A'}]]],
 ['Output',[['vol','Level',0,1.5,.8,{u:'%'}],['pan','Pan',-1,1,0,{u:'pan'}],['rev','Reverb',0,1,.2,{u:'%'}],['dly','Delay',0,1,0,{u:'%'}],['cho','Chorus',0,1,0,{u:'%'}],['pump','Pump',0,1,0,{u:'%'}]]]
];
const DIVS={'1/4':1,'1/8':.5,'1/8 dotted':.75,'1/16':.25,'1/4 triplet':2/3,'1/8 triplet':1/3};
const FXDEF={rsize:2.4,rdamp:.5,rpre:.02,rlvl:1,ddiv:'1/8 dotted',dfb:.35,dtone:4000,dlvl:.8,crate:.7,cdep:.5,clvl:.8,eqlo:0,eqmid:0,eqhi:0,cthr:-14,crat:1,lim:'on',mvol:.85};
const FXS=[
 ['Reverb',[['rsize','Size',.3,8,2.4,{u:'s',log:1}],['rdamp','Damping',0,1,.5,{u:'%'}],['rpre','Pre-delay',0,.15,.02,{u:'s'}],['rlvl','Return',0,1.5,1,{u:'%'}]]],
 ['Delay',[['ddiv','Time',Object.keys(DIVS),null,'1/8 dotted',{}],['dfb','Feedback',0,.9,.35,{u:'%'}],['dtone','Tone',400,16000,4000,{u:'Hz',log:1}],['dlvl','Return',0,1.5,.8,{u:'%'}]]],
 ['Chorus',[['crate','Rate',.05,4,.7,{u:'Hz',log:1}],['cdep','Depth',0,1,.5,{u:'%'}],['clvl','Return',0,1.5,.8,{u:'%'}]]],
 ['Master EQ',[['eqlo','Low',-12,12,0,{u:'dB',st:.5}],['eqmid','Mid',-12,12,0,{u:'dB',st:.5}],['eqhi','High',-12,12,0,{u:'dB',st:.5}]]],
 ['Master dynamics',[['cthr','Threshold',-40,0,-14,{u:'dB',st:.5}],['crat','Ratio',1,20,1,{u:':1',log:1}],['lim','Limiter',['on','off'],null,'on',{}],['mvol','Master',0,1.5,.85,{u:'%'}]]]
];
const CHORDS={'Off':[0],'Major':[0,4,7],'Minor':[0,3,7],'7th':[0,4,7,10],'Major 7th':[0,4,7,11],'Minor 7th':[0,3,7,10],'Sus2':[0,2,7],'Sus4':[0,5,7],'Add9':[0,4,7,14],'Diminished':[0,3,6],'Power':[0,7,12],'Octave':[0,12]};
const SCALES={'Off':null,'Major':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Harmonic minor':[0,2,3,5,7,8,11],'Dorian':[0,2,3,5,7,9,10],'Mixolydian':[0,2,4,5,7,9,10],'Major pentatonic':[0,2,4,7,9],'Minor pentatonic':[0,3,5,7,10],'Blues':[0,3,5,6,7,10]};
const ARPR={'1/4':1,'1/8':.5,'1/16':.25,'1/32':.125,'1/8 triplet':1/3,'1/16 triplet':1/6};
const PERFDEF={trans:0,bendr:2,mvel:'position',chord:'Off',arp:'Off',arpR:'1/16',arpO:1,arpG:.6,root:'C',scale:'Off',snap:'off',poly:48,recq:'off',recm:'add',knames:'C only',split:'off',sp2n:'Synth Bass',spAt:0,sp2o:0};
const PERF=[
 ['Keyboard',[['trans','Transpose',-12,12,0,{u:'st',st:1}],['bendr','Bend range',1,12,2,{u:'st',st:1}],['mvel','Mouse velocity',['position','fixed'],null,'position',{}],['poly','Polyphony',4,96,48,{st:1}],['knames','Note names on keys',['C only','all keys'],null,'C only',{}]]],
 ['Chords',[['chord','Chord',Object.keys(CHORDS),null,'Off',{}]]],
 ['Arpeggiator',[['arp','Mode',['Off','Up','Down','Up and down','Random','As played'],null,'Off',{}],['arpR','Rate',Object.keys(ARPR),null,'1/16',{}],['arpO','Octaves',1,4,1,{st:1}],['arpG','Gate',.1,1,.6,{u:'%'}]]],
 ['Scale guide',[['root','Root',NAMES,null,'C',{}],['scale','Scale',Object.keys(SCALES),null,'Off',{}],['snap','Snap to scale',['off','on'],null,'off',{}]]],
 ['Recording',[['recq','Quantize on record',['off','1/8','1/16'],null,'off',{}],['recm','Recording over notes',['add','replace'],null,'add',{}]]]
];
const COLORS=['#ff5a36','#8ab4ff','#f2c14e','#c792ea','#5fd3c6','#ff8fa3','#b5d86a','#f59f5b'];

/* ---------- state ---------- */
let uid=1;
const LY={i:-1,sync:null},GT={on:false,v:'tab',tab:null,shp:{},q:-1,stop:null,tun:'standard',capo:0};
const S={name:'Untitled song',bpm:96,sig:4,loop:{on:true,a:0,b:16},head:0,fx:{...FXDEF},perf:{...PERFDEF},oct:3,vel:96,metro:false,countIn:true,punch:false,tracks:[],sel:0,tab:'sound',vox:[],vsel:-1,chords:[],lyr:[],secs:[]};
const mkTrack=(patch,name)=>({id:uid++,name:name||patch.name,color:COLORS[(uid-2)%COLORS.length],patch:{...BASE,...patch},notes:[],vol:.85,mute:false,solo:false,eql:0,eqm:0,eqh:0});
const cur=()=>S.tracks[S.sel]||S.tracks[0];
function demo(){
 S.tracks=[];const fp=n=>FACTORY.find(p=>p.name===n);
 const pi=mkTrack(fp('Grand Piano'),'Piano'),st=mkTrack(fp('Strings'),'Strings'),bs=mkTrack(fp('Synth Bass'),'Bass'),dr=mkTrack(fp('Drum Kit'),'Drums');
 const ch=[[57,60,64],[57,60,65],[55,60,64],[55,59,62]],rt=[45,41,36,43];
 ch.forEach((c,b)=>{const o=b*4;
  pi.notes.push({t:o,n:rt[b]-12,v:.7,d:2},{t:o+2,n:rt[b],v:.6,d:2});
  [[0,1,.78],[1.5,.5,.6],[2.5,1,.7],[3.5,.5,.55]].forEach(([x,d,v])=>c.forEach(n=>pi.notes.push({t:o+x,n:n+12,v,d})));
  st.notes.push({t:o,n:c[0]+12,v:.5,d:4},{t:o,n:c[2]+12,v:.45,d:4});
  [[0,.4],[1.5,.4],[2,.3],[3,.4],[3.5,.35]].forEach(([x,d])=>bs.notes.push({t:o+x,n:rt[b]-12+12*(x===3.5?1:0),v:x?.7:.9,d}));
  [0,2.5,2.75].forEach(x=>dr.notes.push({t:o+x,n:36,v:x===2.75?.6:.95,d:.25}));
  [1,3].forEach(x=>dr.notes.push({t:o+x,n:38,v:.85,d:.25}));
  for(let h=0;h<8;h++)if(!(b===3&&h===7))dr.notes.push({t:o+h/2,n:42,v:h%2?.45:.7,d:.25});
  if(b===3)dr.notes.push({t:o+3.5,n:46,v:.6,d:.5});});
 dr.notes.push({t:0,n:47,v:.7,d:1});
 st.vol=.6;S.tracks.push(pi,st,bs,dr);S.sel=0;S.bpm=96;S.sig=4;S.loop={on:true,a:0,b:16};S.head=0;
}

/* ---------- audio engine ---------- */
const NOISE=new WeakMap();
function noiseBuf(ctx){let b=NOISE.get(ctx);if(!b){const n=ctx.sampleRate*2;b=ctx.createBuffer(1,n,ctx.sampleRate);const d=b.getChannelData(0);let s=12345;for(let i=0;i<n;i++){s=s*16807%2147483647;d[i]=s/1073741823.5-1}NOISE.set(ctx,b)}return b}
function mkEnv(param,t0,base,peak,a,d,sus){a=Math.max(a,.001);const tc=Math.max(d,.005)/4;
 param.setValueAtTime(base,t0);param.linearRampToValueAtTime(peak,t0+a);param.setTargetAtTime(sus,t0+a,tc);
 const val=t=>t<=t0?base:t<t0+a?base+(peak-base)*(t-t0)/a:sus+(peak-sus)*Math.exp(-(t-t0-a)/tc);
 return{release(t,r){r=Math.max(r,.005);const v=val(t);param.cancelScheduledValues(t0);param.setValueAtTime(base,t0);
  if(t<t0+a)param.linearRampToValueAtTime(v,t);else{param.linearRampToValueAtTime(peak,t0+a);param.setTargetAtTime(sus,t0+a,tc);param.setValueAtTime(v,t)}
  param.setTargetAtTime(base,t,r/5);return t+r*1.25+.02}}}
class Voice{
 constructor(ctx,out,t,p,n,vel){Object.assign(this,{ctx,t,p,n,vel,srcs:[],envs:[],endAt:Infinity,hard:Infinity});
  this.amp=ctx.createGain();this.amp.gain.value=0;this.out=ctx.createStereoPanner();
  let pan=p.pan||0;if(p.engine==='piano'||p.engine==='pluck'||p.engine==='grand')pan+=p.width*clamp((n-64)/40,-1,1)*.7;this.out.pan.value=clamp(pan,-1,1);
  this.amp.connect(this.out);this.out.connect(out)}
 osc(type,f,dest){const o=this.ctx.createOscillator();if(typeof type==='string')o.type=type;else o.setPeriodicWave(type);o.frequency.value=f;if(dest)o.connect(dest);o.start(this.t);this.srcs.push(o);return o}
 lfo(rate){const o=this.osc('sine',rate,null);o.__lfo=1;return o}
 noise(dest,dur){const s=this.ctx.createBufferSource();s.buffer=noiseBuf(this.ctx);s.loop=true;s.connect(dest);s.start(this.t,(this.n*.173)%1.9);if(dur){s.stop(this.t+dur);(this.xs||(this.xs=[])).push(s)}else this.srcs.push(s);return s}
 gain(v,dest){const g=this.ctx.createGain();g.gain.value=v;if(dest)g.connect(dest);return g}
 filt(type,f,q,dest){const b=this.ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;if(dest)b.connect(dest);return b}
 env(param,base,peak,a,d,s,r){const e=mkEnv(param,this.t,base,peak,a,d,s);e.r=r;this.envs.push(e);return e}
 natural(end){this.hard=end;for(const s of this.srcs)s.stop(end);this.cleanup()}
 cleanup(){if(this.srcs[0])this.srcs[0].onended=()=>{try{this.out.disconnect()}catch{}}}
 stop(t){if(this.stopped)return this.endAt;this.stopped=true;if(this.oneShot)return this.endAt=this.hard;t=Math.max(t,this.t);let end=t+.02;
  for(const e of this.envs)end=Math.max(end,e.release(t,e.r));end=Math.min(end,this.hard);for(const s of this.srcs)s.stop(end);this.endAt=end;this.cleanup();return end}
 kill(t){this.stopped=true;const g=this.amp.gain;if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(t);else g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.006);
  for(const s of this.srcs.concat(this.xs||[]))try{s.stop(t+.05)}catch{}this.endAt=t+.05;this.hard=Math.min(this.hard,t+.05);this.cleanup()}
 get end(){return Math.min(this.endAt,this.hard)}
}
const ENG={};
ENG.piano=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),f=mtof(n),br=p.tone*(.3+.7*vel);
 const lp=v.filt('lowpass',Math.min(18000,f*(1.5+br*16)+400),.3,v.amp);const fc=lp.frequency.value;lp.frequency.setValueAtTime(fc,t);lp.frequency.setTargetAtTime(Math.min(fc,f*2.2+600),t+.03,.5+1.4*p.dlen);
 const base=Math.max(.45,10*2**(-(n-21)/20))*p.dlen,B=.00008*2**((n-21)/16),N=Math.max(1,Math.min(10,Math.floor(15000/f)));let sum=0;
 for(let k=1;k<=N;k++){const fk=k*f*Math.sqrt(1+B*k*k),a=(1/k**(1.5-br*.8))*(Math.abs(Math.sin(Math.PI*k*.13))+.15),T=base/(1+(k-1)*.45);sum+=a;
  const g=v.gain(0,lp);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.003);g.gain.setTargetAtTime(a*.4,t+.003,T*.06+.02);g.gain.setTargetAtTime(0,t+T*.2,T*.45);
  v.osc('sine',fk,g);if(k<=3&&p.str>0){const o=v.osc('sine',fk,g);o.detune.value=p.str*(k===2?-1:1)*(1+.3*k)}}
 const hg=v.gain(0,null),bp=v.filt('bandpass',Math.min(9000,f*3+900),.8,v.amp);hg.connect(bp);hg.gain.setValueAtTime(p.hard*vel*.6,t);hg.gain.setTargetAtTime(0,t,.006+.02*(1-vel));v.noise(hg,.15);
 const pk=.36*(.12+.88*vel**1.6)*p.vol/Math.max(1,sum**.55);v.env(v.amp.gain,0,pk,p.a,.05,pk,p.r);v.natural(t+p.a+base*2.6+.3);return v};
/* Concert Grand: recordings of a real grand piano (three loudness layers, one every minor third), loaded the first time it is needed */
const GR={st:0,lay:null,p:null,near:null};
function grandLoad(){if(GR.st===2)return Promise.resolve(true);if(GR.p)return GR.p;GR.st=1;
 return GR.p=(async()=>{try{const ctx=audio(),lay=[];for(const v of[4,9,14]){if(!window.KS_GRAND?.[v])await loadJS('vendor/grand-v'+v+'.js');const src=window.KS_GRAND[v],m=new Map();
   await Promise.all(Object.entries(src).map(async([k,b])=>{m.set(+k,await ctx.decodeAudioData(unb64(b).buffer))}));delete window.KS_GRAND[v];lay.push(m)}
  const ks=[...lay[0].keys()];GR.near=Array.from({length:128},(_,n)=>ks.reduce((a,k)=>Math.abs(k-n)<Math.abs(a-n)?k:a,ks[0]));GR.lay=lay;GR.st=2;return true}
  catch(e){console.error(e);GR.st=0;GR.p=null;toast('The concert grand could not be loaded, so the synth piano plays instead');return false}})()}
const usesGrand=()=>S.tracks.some(t=>t.patch.engine==='grand')||cur()?.patch.engine==='grand';
ENG.grand=(ctx,out,n,vel,t,p)=>{if(GR.st!==2){grandLoad();return ENG.piano(ctx,out,n,vel,t,{...p,hard:.45,str:1,dlen:1})}
 const v=new Voice(ctx,out,t,p,n,vel),L=GR.lay[vel<.4?0:vel<.75?1:2],r=GR.near[n],s=ctx.createBufferSource();s.buffer=L.get(r);s.playbackRate.value=2**((n-r)/12);
 const lp=v.filt('lowpass',clamp(700*2**(p.tone*5)*(.55+.45*vel),300,20000),.5,v.amp);s.connect(lp);s.start(t);v.srcs.push(s);
 const pk=.74*p.vol*(.45+.55*vel);v.env(v.amp.gain,0,pk,p.a,.05,pk,p.r);v.natural(t+s.buffer.duration/s.playbackRate.value);return v};
/* ---------- recorded instruments: General MIDI programs from the MuseScore General bank (SoundFont 3 files in vendor/gm/, one per group of instruments that share recordings) ---------- */
const SF_DEF=(()=>{const d=new Array(60).fill(0);d[8]=13500;for(const i of[21,23,25,26,27,28,30,33,34,35,36,38])d[i]=-12000;d[46]=d[47]=d[58]=-1;d[56]=100;return d})();
const SF_INST_ONLY=new Set([0,1,2,3,4,12,45,46,47,50,54,57,58]);/* generators that are not allowed at preset level */
const sfClamp=(v,a,b)=>v<a?a:v>b?b:v,sfTc=(v,max=8000)=>v<=-12000?.001:2**(Math.min(v,max)/1200),sfTc0=v=>v<=-12000?0:sfTc(v,5000),sfHz=c=>8.176*2**(c/1200);

/* Modulators [source, destination generator, amount, amount source, transform]. Only note-on velocity (2) and key number (3) are live sources here
   (MIDI controllers rest at neutral), which is what this kind of bank uses to shape loudness, brightness and attack by velocity.
   Default: velocity -> attenuation, 960 cB concave (gain = velocity squared); an instrument modulator with the same identity replaces it, a preset one adds. */
const SF_DEFMOD=[[0x502,48,960,0,0]];
const sfModMerge=(a,b)=>a.filter(x=>!b.some(y=>y[0]===x[0]&&y[1]===x[1]&&y[3]===x[3]&&y[4]===x[4])).concat(b);
const sfModOk=m=>m[2]&&m[1]<60&&!m[4]&&[m[0],m[3]].every(s=>!(s&128)&&[0,2,3].includes(s&127))&&(m[0]&127);
function sfSrc(s,vel,key){const i=s&127;if(!i)return 1;let n=i===2?vel:key/127;if(s&256)n=1-n;if(s&512)n=2*n-1;
 const a=Math.abs(n),t=s>>10,cc=x=>x>=1?1:Math.min(1,-(40/96)*Math.log10(1-x)),f=t===1?cc(a):t===2?1-cc(1-a):t===3?(a>=.5?1:0):a;return n<0?-f:f}

/* One playable zone from the resolved generator array g (instrument value + preset offset), ranges and sample header */
function sfZone(g,kr,vr,s,mods){return{keyLo:kr[0],keyHi:kr[1],velLo:vr[0],velHi:vr[1],sample:s,mods,
 root:g[58]>=0?g[58]:s.pitch>127?60:s.pitch,tune:g[51]*100+g[52]+s.corr,scale:g[56],keynum:g[46],velocity:g[47],
 mode:g[54]&3,loopStart:s.loopStart+g[2]+g[45]*32768,loopEnd:s.loopEnd+g[3]+g[50]*32768,startOff:Math.max(0,g[0]+g[4]*32768),
 delay:sfTc0(g[33]),attack:sfTc(g[34]),hold:sfTc0(g[35]),decay:sfTc(g[36]),sustain:sfClamp(g[37],0,1440),release:sfTc(g[38]),keyHold:g[39],keyDecay:g[40],
 atten:sfClamp(g[48],0,1440),pan:sfClamp(g[17],-500,500)/500,fc:sfClamp(g[8],1500,13500),q:sfClamp(g[9],0,960),excl:g[57],reverb:g[16]/1000,chorus:g[15]/1000,
 vib:{toPitch:g[6],delay:sfTc0(g[23]),freq:sfHz(g[24])},lfo:{toPitch:g[5],toFc:g[10],toVol:g[13],delay:sfTc0(g[21]),freq:sfHz(g[22])},
 menv:{toPitch:g[7],toFc:g[11],delay:sfTc0(g[25]),attack:sfTc(g[26]),hold:sfTc0(g[27]),decay:sfTc(g[28]),sustain:1-sfClamp(g[29],0,1000)/1000,release:sfTc(g[30])}}}

/* ArrayBuffer of a .sf2/.sf3 -> {name,sf3,samples[],instruments[],presets[{bank,program,name,zones[]}]} (no audio decoded yet) */
function sfParse(ab){const dv=new DataView(ab),u8=new Uint8Array(ab),ch={},u16=o=>dv.getUint16(o,true),i16=o=>dv.getInt16(o,true),u32=o=>dv.getUint32(o,true);
 const str=(o,n)=>{let s='';for(let i=0;i<n&&u8[o+i];i++)s+=String.fromCharCode(u8[o+i]);return s.trim()};
 (function walk(o,e){while(o+8<=e){const id=str(o,4),sz=u32(o+4);if(id==='RIFF'||id==='LIST')walk(o+12,Math.min(e,o+8+sz));else ch[id]={o:o+8,n:sz};o+=8+sz+(sz&1)}})(0,ab.byteLength);
 for(const k of['phdr','pbag','pgen','inst','ibag','igen','shdr','smpl'])if(!ch[k])throw new Error('SoundFont: chunk '+k+' is missing');
 const samples=[];for(let o=ch.shdr.o,e=o+ch.shdr.n-46;o<e;o+=46){const type=u16(o+44);
  samples.push({name:str(o,20),start:u32(o+20),end:u32(o+24),loopStart:u32(o+28),loopEnd:u32(o+32),rate:u32(o+36)||44100,pitch:u8[o+40],corr:dv.getInt8(o+41),link:u16(o+42),type,ogg:!!(type&16),buf:null})}
 const sf3=samples.some(s=>s.ogg);
 for(const s of samples)if(!s.ogg){s.loopStart-=s.start;s.loopEnd-=s.start}/* SF2: absolute sample points -> relative, as SF3 stores them */
 /* zones of bags b0..b1: {generator: amount}; `last` is the generator that ends a real zone (41 instrument / 53 sampleID); a first zone without it is the global zone */
 const zones=(bag,gen,mod,b0,b1,last)=>{let glob={mods:[]};const out=[];for(let b=b0;b<b1;b++){const z={mods:[]},bo=ch[bag].o+b*4;
   if(ch[mod])for(let m=u16(bo+2),m1=u16(bo+6);m<m1;m++){const o=ch[mod].o+m*10;z.mods.push([u16(o),u16(o+2),i16(o+4),u16(o+6),u16(o+8)])}
   for(let g=u16(bo),g1=u16(bo+4);g<g1;g++){const o=ch[gen].o+g*4,op=u16(o);z[op]=op===43||op===44?[u8[o+2],u8[o+3]]:op===41||op===53?u16(o+2):i16(o+2)}
   if(z[last]!==undefined)out.push(z);else if(b===b0)glob=z}
  return out.map(z=>({...glob,...z,mods:sfModMerge(glob.mods,z.mods)}))};
 const instruments=[];for(let i=0,o=ch.inst.o;i<ch.inst.n/22-1;i++,o+=22)instruments.push({name:str(o,20),zones:zones('ibag','igen','imod',u16(o+20),u16(o+42),53).filter(z=>samples[z[53]]).map(z=>{
   const g=SF_DEF.slice();for(const k in z)if(k<60&&k!=43&&k!=44)g[k]=z[k];return{g,kr:z[43]||[0,127],vr:z[44]||[0,127],s:samples[z[53]],mods:sfModMerge(SF_DEFMOD,z.mods)}})});
 const presets=[];for(let i=0,o=ch.phdr.o;i<ch.phdr.n/38-1;i++,o+=38){const pr={name:str(o,20),program:u16(o+20),bank:u16(o+22),zones:[]};
  for(const pz of zones('pbag','pgen','pmod',u16(o+24),u16(o+62),41)){const ins=instruments[pz[41]],pk=pz[43]||[0,127],pv=pz[44]||[0,127];if(!ins)continue;
   for(const iz of ins.zones){const kr=[Math.max(pk[0],iz.kr[0]),Math.min(pk[1],iz.kr[1])],vr=[Math.max(pv[0],iz.vr[0]),Math.min(pv[1],iz.vr[1])];if(kr[0]>kr[1]||vr[0]>vr[1])continue;
    const g=iz.g.slice();for(const k in pz)if(k<60&&k!=41&&k!=43&&k!=44&&!SF_INST_ONLY.has(+k))g[k]+=pz[k];
    pr.zones.push(sfZone(g,kr,vr,iz.s,iz.mods.concat(pz.mods).filter(sfModOk)))}}
  presets.push(pr)}
 presets.sort((a,b)=>a.bank-b.bank||a.program-b.program);
 return{name:ch.INAM?str(ch.INAM.o,ch.INAM.n):'',sf3,samples,instruments,presets,data:ab,smpl:ch.smpl.o}}

const sfPreset=(bank,bk,prog)=>bank.presets.find(p=>p.bank===bk&&p.program===prog)||bank.presets.find(p=>(p.bank===128)===(bk===128)&&p.program===prog)||bank.presets.find(p=>(p.bank===128)===(bk===128))||bank.presets[0];

/* Chromium (ffmpeg) trims too much from the end of a short Ogg stream whose audio sits in one page, and refuses very short ones.
   Clearing the end-of-stream flag of the last page (and redoing its checksum) makes it return every decoded frame; the real length is the
   last page's granule position, which is returned. Checked against libvorbis for every sample of the bank. */
const SF_CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let r=i<<24;for(let k=0;k<8;k++)r=r&0x80000000?(r<<1)^0x04c11db7:r<<1;t[i]=r>>>0}return t})();
function sfOggFix(u){let o=0,last=-1,len=0;while(o+27<=u.length&&u[o]===79&&u[o+1]===103){const n=u[o+26];let l=27+n;for(let i=0;i<n;i++)l+=u[o+27+i];if(o+l>u.length)break;last=o;len=l;o+=l}
 if(last<0)return 0;const dv=new DataView(u.buffer,u.byteOffset+last,len),frames=dv.getUint32(6,true)+dv.getUint32(10,true)*2**32;
 if(u[last+5]&4){u[last+5]&=~4;dv.setUint32(22,0,true);let c=0;for(let i=last;i<last+len;i++)c=((c<<8)^SF_CRC[(c>>>24)^u[i]])>>>0;dv.setUint32(22,c,true)}
 return frames}
/* Decode the samples used by `presets` (default: all) once each. Every sample is decoded at its own sample rate
   (an OfflineAudioContext per rate), so the loop points stay exact sample frames and no memory is wasted on upsampling. */
const SF_DC={};
function sfDecode(ctx,bank,presets){const all=new Set();
 for(const p of presets||bank.presets)for(const z of p.zones){const s=z.sample;if(s.buf)continue;if(s.pending){all.add(s.pending);continue}
  let dc=ctx;try{dc=SF_DC[s.rate]||(SF_DC[s.rate]=new OfflineAudioContext(1,1,s.rate))}catch(e){}
  if(s.ogg){const u=new Uint8Array(bank.data.slice(bank.smpl+s.start,bank.smpl+s.end)),frames=sfOggFix(u);
   all.add(s.pending=dc.decodeAudioData(u.buffer).then(b=>{s.frames=Math.min(frames||b.length,b.length);for(let c=0;c<b.numberOfChannels;c++)b.getChannelData(c).fill(0,s.frames);s.buf=b;s.pending=null},
    e=>{s.pending=null;console.warn('sf3: sample '+s.name+' could not be decoded',e)}))}
  else{const n=s.end-s.start,b=dc.createBuffer(1,Math.max(1,n),s.rate),d=b.getChannelData(0),i=new Int16Array(bank.data,bank.smpl+s.start*2,n);for(let k=0;k<n;k++)d[k]=i[k]/32768;s.buf=b;s.frames=n}}
 return Promise.all(all)}
/* Parse and decode. With `only` (array of presets is chosen by a filter function preset=>bool) the rest can be decoded later with sfDecode; otherwise the file bytes are released. */
async function sfLoad(ctx,ab,only){const bank=sfParse(ab);await sfDecode(ctx,bank,only?bank.presets.filter(only):null);if(!only){bank.data=null}return bank}

/* Volume envelope on an AudioParam, SoundFont style: delay, linear attack, hold, decay linear in dB to the sustain level, release linear in dB (100 dB per release time) */
function sfEnv(g,t0,pk,z,key,att,dmul){const hold=z.hold*2**((60-key)*z.keyHold/1200),dec=z.decay*dmul*2**((60-key)*z.keyDecay/1200),sus=Math.max(1e-5,10**(-z.sustain/200));
 const tA=t0+z.delay,tH=tA+att,tD=tH+hold,dT=dec*Math.min(z.sustain,1000)/1000,tS=tD+dT;
 const val=t=>t<=tA?0:t<tH?pk*(t-tA)/att:t<=tD?pk:t<tS?pk*sus**((t-tD)/dT):pk*sus;
 const sched=T=>{g.setValueAtTime(0,t0);if(T<=tA)return;g.setValueAtTime(0,tA);if(T<tH)return g.linearRampToValueAtTime(val(T),T);g.linearRampToValueAtTime(pk,tH);
  if(T<=tD)return g.setValueAtTime(pk,T);g.setValueAtTime(pk,tD);if(T<tS)return g.exponentialRampToValueAtTime(val(T),T);if(dT>0)g.exponentialRampToValueAtTime(pk*sus,tS);if(T<Infinity)g.setValueAtTime(pk*sus,T)};
 sched(Infinity);
 return{tS,release(t,r){r=Math.max(r,.01);g.cancelScheduledValues(t0);sched(t);g.setTargetAtTime(0,Math.max(t,t0),r/11.5);return t+r*.8+.02}}}

/* Loudness correction per GM program (dB), measured so that every program plays a mid-range note at about the same level; [128] is the drum kit */
const GM_GAIN=[0,0,3.5,0,-0.5,0.5,5,3.5,3.5,3.5,0.5,2,2,4,1.5,7,1.5,-2.5,0,0.5,1.5,2,2,1.5,2.5,5,1.5,-2,2.5,2,0.5,0,-4,-4,-2.5,-5,-1.5,-0.5,-4,-1.5,-0.5,-1,-2,0,1.5,5,1,1,-2,0,1.5,1.5,-1,0,0.5,1.5,-0.5,-6.5,-5.5,0,-4,-0.5,-3,-3,0.5,-2,0,2,-2,2,-3,-0.5,-3,-1,-1.5,-2,-4,-4.5,-6.5,-7,-6,-5.5,0,-4,-8,-6,-8,-8.5,-1.5,0,-6,-1.5,3,0,-2,2,1,-10,1,-3.5,-0.5,3.5,2,-5,0,2,8,1,3,-3,-0.5,-0.5,2,8,-2,6,1,5,-4,3,0.5,2,2,-3,-2.5,4,-2,-5,0];
const SF_EXCL=new WeakMap();

/* One note. preset = an entry of bank.presets (sfPreset(bank,0,program), or sfPreset(bank,128,0) for the drum kit).
   p.vol volume; p.tone 0..1 brightness: scales each zone's filter cutoff by 2^(4*(tone-1)), i.e. 1 = as designed in the bank, 0 = four octaves darker;
   p.a minimum attack in seconds (0 = as designed); p.r release multiplier (1 = as designed); p.vsens velocity sensitivity of loudness (1 = as designed, 0 = none);
   p.gain extra dB; p.norm===false switches the GM_GAIN loudness table off. */
function gmVoice(ctx,out,bank,preset,n,vel,t,p){p=p||{};const v=new Voice(ctx,out,t,p,n,vel),drum=preset.bank===128,mv=sfClamp(Math.round(vel*127),1,127);
 const tsc=2**((sfClamp(p.tone??1,0,1)-1)*4),rmul=p.r??1;let end=0,loops=false;
 v.amp.gain.value=(p.vol??1)*10**(((p.norm===false?0:GM_GAIN[drum?128:preset.program]||0)+(p.gain||0))/20);
 for(const z of preset.zones){const s=z.sample;if(n<z.keyLo||n>z.keyHi||mv<z.velLo||mv>z.velHi||!s.buf)continue;
  const key=z.keynum>=0?z.keynum:n,zv=z.velocity>0?z.velocity/127:vel,d=new Float32Array(60);for(const m of z.mods)d[m[1]]+=m[2]*sfSrc(m[0],zv,key)*sfSrc(m[3],zv,key);
  const rate=2**(((key-z.root)*z.scale+z.tune+d[52]+100*d[51])/1200),loop=(z.mode&1)&&z.loopEnd>z.loopStart,off=sfClamp(z.startOff+d[0]+32768*d[4],0,s.frames-1);
  const src=ctx.createBufferSource();src.buffer=s.buf;src.playbackRate.value=rate;if(loop){src.loop=true;src.loopStart=z.loopStart/s.rate;src.loopEnd=z.loopEnd/s.rate}
  /* attenuation: the generator counts 0.4 dB per 10 cB as in EMU hardware and FluidSynth/MuseScore, modulators count in full */
  const g=ctx.createGain(),pk=10**(-Math.max(0,.4*z.atten+d[48]*(p.vsens??1))/200),att=Math.max(z.attack*2**(d[34]/1200),p.a||0);
  const e=sfEnv(g.gain,t,pk,z,key,att,2**(d[36]/1200)),m=z.menv,fc0=sfHz(sfClamp(z.fc+d[8],1500,13500)),fc=Math.max(fc0*tsc,Math.min(fc0,200)),toFc=m.toFc+d[11],toPitch=m.toPitch+d[7];
  const menv=(prm,depth)=>{const a=t+m.delay+m.attack*2**(d[26]/1200),dc=m.decay*2**(d[28]/1200)*(1-m.sustain);prm.setValueAtTime(0,t+m.delay);prm.linearRampToValueAtTime(depth,a);prm.setValueAtTime(depth,a+m.hold);prm.linearRampToValueAtTime(depth*m.sustain,a+m.hold+dc)};
  if(fc<Math.min(16000,s.rate*rate*.5)||toFc){/* no filter when it sits above everything the sample contains */
   const lp=v.filt('lowpass',fc,Math.max(0,z.q+d[9])/10-3,g);if(toFc)menv(lp.detune,toFc);src.connect(lp)}else src.connect(g);
  if(toPitch)menv(src.detune,toPitch);
  for(const l of[z.vib,z.lfo])if(l.toPitch){const dg=v.gain(0,src.detune);dg.gain.setValueAtTime(l.toPitch,t+l.delay);v.lfo(l.freq).connect(dg)}
  if(z.pan){const pn=ctx.createStereoPanner();pn.pan.value=z.pan;g.connect(pn);pn.connect(v.amp)}else g.connect(v.amp);
  src.start(t,off/s.rate);e.r=z.release*2**(d[38]/1200)*rmul;v.envs.push(e);
  const zEnd=!loop?t+(s.frames-off)/s.rate/rate:z.sustain>=900?e.tS+.05:Infinity;
  if(zEnd>end){end=zEnd;v.srcs.unshift(src)}else v.srcs.push(src);/* the source that lasts longest goes first: Voice.cleanup watches srcs[0] */
  loops=loops||loop;
  if(z.excl){let x=SF_EXCL.get(out);if(!x)SF_EXCL.set(out,x=new Map());const o=x.get(z.excl);if(o&&o!==v&&o.end>t)o.kill(t);x.set(z.excl,v)}}
 if(!v.envs.length){v.hard=t;try{v.out.disconnect()}catch(e){}return v}
 if(end<Infinity)v.natural(end);if(drum&&!loops)v.oneShot=true;/* drums ring out whatever the note length */
 return v}

/* Bank files packed by pack.js (window.KS_GM_INDEX + window.KS_GM[name] = base64). gmBank starts loading the file that holds GM program `prog`
   (or the drum kit) and returns its entry {name, bank (null until ready), ready: Promise<entry>, error, preset(prog,kit)}; null for the skipped piano.
   `load(name)` must return a Promise that resolves once out/gm-<name>.js has run. A failed load stays failed (entry.error) until GM_BANKS[name] is deleted. */
const GM_BANKS={};
function gmBank(ctx,prog,kit,load){const ix=window.KS_GM_INDEX,name=ix&&ix.files[kit?ix.drums:ix.programs[prog]];if(!name)return null;let e=GM_BANKS[name];if(e)return e;
 e=GM_BANKS[name]={name,bank:null,error:null,preset:(prog,kit)=>sfPreset(e.bank,kit?128:0,kit?0:prog)};
 e.ready=Promise.resolve(window.KS_GM&&window.KS_GM[name]?0:load(name)).then(()=>{const b=atob(window.KS_GM[name]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);delete window.KS_GM[name];return sfLoad(ctx,u.buffer)})
  .then(b=>{e.bank=b;return e},err=>{e.error=err;throw err});
 e.ready.catch(()=>{});return e}

let GMIX=null;const gmLoadJS=name=>loadJS('vendor/gm/gm-'+name+'.js');
function gmIndex(){return GMIX||(GMIX=window.KS_GM_INDEX?Promise.resolve(true):loadJS('vendor/gm/gm-index.js').then(()=>true,e=>{GMIX=null;throw e}))}
/* the bank behind a patch: starts loading it; resolves when it can play (null for sounds that need none) */
function gmNeed(p){if(!p||!(p.engine==='gm'||(p.engine==='drums'&&p.real)))return Promise.resolve(null);
 return gmIndex().then(()=>{const e=gmBank(audio(),p.prog|0,p.engine==='drums',gmLoadJS);return e?e.ready:null}).catch(e=>{console.error(e);if(!gmNeed.warned){gmNeed.warned=1;toast('Some recorded instruments could not be loaded, so synth sounds stand in')}return null})}
const gmNow=p=>{const ix=window.KS_GM_INDEX;if(!ix){gmNeed(p);return null}const e=gmBank(audio(),p.prog|0,p.engine==='drums',gmLoadJS);return e&&e.bank?e:null};
/* until a recording has loaded, a synth sound of the same family stands in */
const GMSUB=pg=>pg<8?'Electric Piano':pg<16?(pg===12||pg===13?'Marimba':'Vibraphone'):pg<24?'Drawbar Organ':pg<32?(pg===24?'Nylon Guitar':'Steel Guitar'):pg<40?'Synth Bass':pg<46?'Cello Section':pg===46?'Harp':pg<52?'Strings':pg<56?'Choir Pad':pg<64?'Brass':pg<88?'Synth Lead':pg<104?'Warm Pad':pg<112?'Steel Guitar':pg<120?'Marimba':'Warm Pad';
/* two organs in the bank sound below the written note (their lowest drawbars dominate): play them where the note is written */
const GMTR={16:24,17:12};
ENG.gm=(ctx,out,n,vel,t,p)=>{const e=gmNow(p);if(e)return gmVoice(ctx,out,e.bank,e.preset(p.prog|0,false),clamp(n+(GMTR[p.prog]||0),0,127),vel,t,p);
 if(p.prog<2||p.prog===3)return ENG.grand(ctx,out,n,vel,t,p);const f=FACTORY.find(x=>x.name===GMSUB(p.prog))||FACTORY[0];return ENG[f.engine](ctx,out,n,vel,t,{...f,vol:p.vol*.8,pan:p.pan})};
ENG.epiano=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),f=mtof(n);
 const trem=v.gain(1-p.trem*.35,v.amp);if(p.trem>0)v.lfo(4.8).connect(v.gain(p.trem*.35,trem.gain));
 const car=v.osc('sine',f,trem),m=v.lfo(f),mg=v.gain(0,car.frequency);m.connect(mg);
 const I=f*p.index*(.3+.7*vel)*(.5+p.tone);mg.gain.setValueAtTime(I,t);mg.gain.setTargetAtTime(I*.12,t,.25+.4*p.tone);
 if(p.tine>0){const m2=v.lfo(f*14),mg2=v.gain(0,car.frequency);m2.connect(mg2);mg2.gain.setValueAtTime(f*p.tine*3*vel,t);mg2.gain.setTargetAtTime(0,t,.015)}
 const pk=.32*(.2+.8*vel**1.4)*p.vol;v.env(v.amp.gain,0,pk,p.a,p.d*2**(-(n-60)/36),pk*p.s,p.r);return v};
const PW=new WeakMap();
function organWave(ctx,p){let m=PW.get(ctx);if(!m)PW.set(ctx,m=new Map());const H=[1,3,2,4,6,8,10,12,16],key=H.map((_,i)=>p['b'+i]).join();let w=m.get(key);
 if(!w){const re=new Float32Array(17),im=new Float32Array(17);H.forEach((h,i)=>im[h]+=clamp(+p['b'+i]||0,0,8)/8*.12);w=ctx.createPeriodicWave(re,im,{disableNormalization:true});m.set(key,w)}return w}
ENG.organ=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),f=mtof(n),trem=v.gain(1,v.amp);
 const o=v.osc(organWave(ctx,p),f/2,trem);
 if(p.rot>0){const l=v.lfo(.7+p.rot*6);l.connect(v.gain(p.rot*14,o.detune));trem.gain.value=1-p.rot*.2;l.connect(v.gain(p.rot*.2,trem.gain))}
 if(p.perc>0){const g=v.gain(0,trem);g.gain.setValueAtTime(p.perc*.7,t);g.gain.setTargetAtTime(0,t,.18);v.osc('sine',f*3,g)}
 if(p.click>0){const g=v.gain(0,v.amp);g.gain.setValueAtTime(p.click*.4,t);g.gain.setTargetAtTime(0,t,.004);v.noise(v.filt('highpass',2500,.7,g),.05)}
 const pk=.6*p.vol*(.75+.25*vel);v.env(v.amp.gain,0,pk,p.a,p.d,pk*p.s,p.r);return v};
ENG.analog=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),f=mtof(n);
 const c=clamp(p.cut*2**((n-60)/12*p.ktrack),20,20000),fe=p.fenv*(.4+.6*vel),fl=v.filt(p.ftype,c,p.res,v.amp);
 if(p.fenv)v.env(fl.frequency,c,clamp(c*2**fe,20,20000),p.fa,p.fd,clamp(c*2**(fe*p.fs),20,20000),p.r);
 const pre=v.gain(.33,fl);let vg=null;
 if(p.vibD>0){vg=v.gain(0,null);vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(p.vibD,t+.35);v.lfo(p.vibR).connect(vg)}
 const U=Math.round(p.uni),g1=v.gain((1-p.mix2*.5)/Math.sqrt(U),pre);
 for(let i=0;i<U;i++){const o=v.osc(p.w1,f,g1);o.detune.value=U>1?(i/(U-1)*2-1)*p.spread:0;if(vg)vg.connect(o.detune)}
 if(p.mix2>0){const o=v.osc(p.w2,f*2**(p.semi2/12),v.gain(p.mix2*.8,pre));o.detune.value=p.cent2;if(vg)vg.connect(o.detune)}
 if(p.sub>0)v.osc('sine',f/2,v.gain(p.sub*.9,pre));
 if(p.noise>0)v.noise(v.gain(p.noise*.5,pre));
 const pk=.3*(.3+.7*vel)*p.vol;v.env(v.amp.gain,0,pk,p.a,p.d,pk*p.s,p.r);return v};
const KSC=new Map();
function ksBuf(ctx,n,p,vel){const sr=ctx.sampleRate,vb=Math.round(vel*4)/4,key=[sr,n,p.damp,p.tone,p.dlen,vb].join('|');let b=KSC.get(key);if(b){KSC.delete(key);KSC.set(key,b);return b}
 const f=mtof(n),T60=(.5+(1-p.damp)*7)*2**(-(n-40)/24)*p.dlen,dur=Math.min(12,T60*1.1+.05),N=Math.floor(sr*dur),y=new Float32Array(N);
 const P=sr/f,a=P-.5,L=Math.ceil(P)+2,g=10**(-3/(T60*f)),ac=.12+.85*(p.tone*(.4+.6*vb));
 const ex=new Float32Array(L);let s=n*7919+1,lp=0,mean=0;for(let i=0;i<L;i++){s=s*16807%2147483647;lp+=ac*((s/1073741823.5-1)-lp);ex[i]=lp;mean+=lp}
 mean/=L;const pp=Math.max(1,Math.floor(L*.14));for(let i=L-1;i>=0;i--){ex[i]-=mean;if(i>=pp)ex[i]-=(ex[i-pp]-mean)*.85}
 const rd=x=>{if(x<0)return 0;const i0=Math.floor(x),fr=x-i0;return y[i0]*(1-fr)+y[i0+1]*fr};let pk=0;
 for(let i=0;i<N;i++){const v=(i<L?ex[i]:0)+g*.5*(rd(i-a)+rd(i-a-1));y[i]=v;const av=Math.abs(v);if(av>pk)pk=av}
 if(pk>0)for(let i=0;i<N;i++)y[i]*=.9/pk;{const fl=Math.min(N,Math.round(sr*.03));for(let i=0;i<fl;i++)y[N-1-i]*=i/fl}
 b=ctx.createBuffer(1,N,sr);b.copyToChannel(y,0);KSC.set(key,b);if(KSC.size>64)KSC.delete(KSC.keys().next().value);return b}
ENG.pluck=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),b=ksBuf(ctx,n,p,vel),s=ctx.createBufferSource();s.buffer=b;
 const hs=v.filt('highshelf',3000,.7,v.amp);hs.gain.value=(p.tone-.5)*10;const bd=v.filt('peaking',190,1.3,hs);bd.gain.value=p.body*9;s.connect(bd);s.start(t);v.srcs.push(s);
 const pk=.42*(.2+.8*vel)*p.vol;v.env(v.amp.gain,0,pk,p.a,.1,pk,p.r);v.natural(t+b.duration);return v};
ENG.fm=(ctx,out,n,vel,t,p)=>{const v=new Voice(ctx,out,t,p,n,vel),f=mtof(n),car=v.osc('sine',f,v.amp),m=v.lfo(f*p.ratio),mg=v.gain(0,car.frequency);m.connect(mg);
 const I=f*p.index*(.3+.7*vel);mg.gain.setValueAtTime(I,t);mg.gain.setTargetAtTime(I*(.04+p.tone*.4),t,.04+p.d*.12);
 const pk=.3*(.2+.8*vel)*p.vol;v.env(v.amp.gain,0,pk,p.a,p.d,pk*p.s,p.r);if(p.s<.01)v.natural(t+p.a+p.d*1.7+.05);return v};
ENG.drums=(ctx,out,n,vel,t,p)=>{if(p.real){const e=gmNow(p);if(e){const k=((n%12)+12)%12,v=gmVoice(ctx,out,e.bank,e.preset(0,true),SLOT2GM[k],vel,t,{vol:p.vol,pan:p.pan,tone:.4+.6*p.tone,engine:'gm'});
  if(p.tune)v.srcs.forEach(s=>s.detune&&(s.detune.value+=p.tune*100));return v}}
 const v=new Voice(ctx,out,t,p,n,vel);v.oneShot=true;const k=((n%12)+12)%12,tn=2**(p.tune/12),dm=p.dmul,br=p.tone;
 v.amp.gain.value=(.2+.8*vel**1.3)*p.vol;
 const eg=(dest,pk,dec,att=.001)=>{const g=v.gain(0,dest);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+att);g.gain.setTargetAtTime(0,t+att,dec*dm/5);return g};
 const nz=(type,f,q,pk,dec,att)=>{v.noise(v.filt(type,f,q,eg(v.amp,pk,dec,att)),dec*dm*1.3+.05)};
 const metal=(pk,dec,hp)=>{const bp=v.filt('bandpass',10000,.8,v.filt('highpass',hp*(.7+.6*br),.7,eg(v.amp,pk,dec)));[2,3,4.16,5.43,6.79,8.21].forEach(r=>v.osc('square',40*r*tn,bp))};
 const tom=f0=>{const o=v.osc('sine',f0*tn,eg(v.amp,.9,.45,.002));o.frequency.setValueAtTime(f0*1.6*tn,t);o.frequency.exponentialRampToValueAtTime(f0*tn,t+.08);nz('bandpass',f0*6,1,.12*br,.05)};
 let len=.5;
 switch(k){
  case 0:{const o=v.osc('sine',52*tn,eg(v.amp,1.25,.5,.002));o.frequency.setValueAtTime(170*tn,t);o.frequency.exponentialRampToValueAtTime(50*tn,t+.09);nz('highpass',3000,.7,.3*br,.012);len=.7;break}
  case 1:{v.osc('square',1700*tn,v.filt('bandpass',1800*tn,4,eg(v.amp,.7,.035)));nz('bandpass',3200,1,.35,.02);len=.12;break}
  case 2:case 4:{const hi=k===4,o=v.osc('triangle',(hi?215:185)*tn,eg(v.amp,.5,.12));o.frequency.setValueAtTime((hi?280:240)*tn,t);o.frequency.exponentialRampToValueAtTime((hi?215:180)*tn,t+.03);v.osc('triangle',330*tn,eg(v.amp,.25,.07));nz('highpass',(hi?2500:1200)+br*1500,.6,.75,hi?.15:.22);len=.4;break}
  case 3:{const g=v.gain(0,v.amp);[0,.011,.023].forEach(x=>{g.gain.setValueAtTime(.95,t+x);g.gain.setTargetAtTime(0,t+x+.001,.0045)});g.gain.setValueAtTime(.85,t+.034);g.gain.setTargetAtTime(0,t+.035,.07*dm);v.noise(v.filt('bandpass',1150,1.2,g));len=.55;break}
  case 5:tom(92);len=.8;break;case 7:tom(132);len=.8;break;case 9:tom(182);len=.8;break;
  case 6:metal(.55,.05,7000);len=.18;break;
  case 8:metal(.4,.025,7000);nz('bandpass',8000,1,.2,.03);len=.12;break;
  case 10:metal(.45,.5,7000);len=.9;break;
  case 11:metal(.45,1.6,5000);nz('highpass',5200,.5,.35,1.4);len=2.2;break}
 v.natural(t+len*dm+.12);return v};

/* mixer: one per AudioContext (live or offline) */
/* soft clip: linear to 0.9, then a smooth knee that never passes 0.999; input is halved first so the curve covers ±2 */
const CLIP=(()=>{const N=8193,c=new Float32Array(N);for(let i=0;i<N;i++){const x=(i/(N-1)*2-1)*2,a=Math.abs(x);c[i]=Math.sign(x)*(a<.9?a:.9+.099*Math.tanh((a-.9)/.099))}return c})();
function genIR(ctx,size,damp){const sr=ctx.sampleRate,len=Math.max(1,Math.floor(sr*size)),b=ctx.createBuffer(2,len,sr);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);let s=7+c*101,y=0;for(let i=0;i<len;i++){s=s*16807%2147483647;const x=(s/1073741823.5-1)*Math.exp(-6.9*i/len);const a=damp*.92*(i/len)**.5;y=y+(1-a)*(x-y);d[i]=y}
  [.007,.013,.019,.029,.037,.047].forEach((e,j)=>{const i=Math.floor((e+c*.0031)*sr);if(i<len)d[i]+=(j%2?-.5:.6)*(1-j*.1)})}return b}
function makeMixer(ctx,F,live){const m={ctx,buses:new Map()};const G=x=>{const g=ctx.createGain();g.gain.value=x;return g};const bq=(t,f,q=.7)=>{const b=ctx.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b};
 m.sum=G(1);m.lo=bq('lowshelf',120);m.mid=bq('peaking',1000,.7);m.hi=bq('highshelf',8000);m.comp=ctx.createDynamicsCompressor();m.lim=ctx.createDynamicsCompressor();m.vol=G(F.mvol);m.cg=G(.5);m.clip=ctx.createWaveShaper();m.out=G(1);
 m.comp.knee.value=6;m.comp.attack.value=.01;m.comp.release.value=.2;m.lim.knee.value=0;m.lim.attack.value=.002;m.lim.release.value=.08;m.lim.threshold.value=-2;m.lim.ratio.value=20;
 m.clip.curve=CLIP;m.clip.oversample='none';
 m.sum.connect(m.lo);m.lo.connect(m.mid);m.mid.connect(m.hi);m.cg.connect(m.clip);m.clip.connect(m.out);m.out.connect(ctx.destination);
 let wired='';const rewire=F=>{const c=F.crat>1.05,l=F.lim==='on',k=c+'|'+l;if(k===wired)return;wired=k;[m.hi,m.comp,m.vol,m.lim].forEach(x=>{try{x.disconnect()}catch{}});
  m.hi.connect(c?m.comp:m.vol);if(c)m.comp.connect(m.vol);m.vol.connect(l?m.lim:m.cg);if(l)m.lim.connect(m.cg)};
 m.rIn=G(1);m.pre=ctx.createDelay(1);m.conv=ctx.createConvolver();m.rOut=G(1);m.rIn.connect(m.pre);m.pre.connect(m.conv);m.conv.connect(m.rOut);m.rOut.connect(m.sum);
 m.dIn=G(1);m.dIn.channelCount=1;m.dIn.channelCountMode='explicit';m.dL=ctx.createDelay(5);m.dR=ctx.createDelay(5);m.dlp=bq('lowpass',4000);m.fb1=G(.3);m.fb2=G(.3);const mg=ctx.createChannelMerger(2);m.dOut=G(1);
 m.dIn.connect(m.dL);m.dL.connect(m.dlp);m.dlp.connect(m.fb1);m.fb1.connect(m.dR);m.dR.connect(m.fb2);m.fb2.connect(m.dL);m.dL.connect(mg,0,0);m.dR.connect(mg,0,1);mg.connect(m.dOut);m.dOut.connect(m.sum);
 m.cIn=G(1);m.cIn.channelCount=1;m.cIn.channelCountMode='explicit';const cm=ctx.createChannelMerger(2);m.cOut=G(1);m.cl=[];
 [[.018,1],[.024,1.13]].forEach(([dt,r],i)=>{const d=ctx.createDelay(.1);d.delayTime.value=dt;const l=ctx.createOscillator();l.frequency.value=F.crate*r;const lg=G(.002);l.connect(lg);lg.connect(d.delayTime);l.start(0);m.cIn.connect(d);d.connect(cm,0,i);m.cl.push([l,lg,r])});
 cm.connect(m.cOut);m.cOut.connect(m.sum);
 if(live){const sp=ctx.createChannelSplitter(2);m.out.connect(sp);m.an=[0,1].map(i=>{const a=ctx.createAnalyser();a.fftSize=1024;sp.connect(a,i);return a})}
 let irk='',irT=0;
 m.update=F=>{const now=ctx.currentTime,sv=(p,v)=>{if(live){p.cancelScheduledValues(now);p.setTargetAtTime(v,now,.03)}else p.value=v};
  m.lo.gain.value=F.eqlo;m.mid.gain.value=F.eqmid;m.hi.gain.value=F.eqhi;m.comp.threshold.value=F.cthr;m.comp.ratio.value=Math.max(1,F.crat);sv(m.vol.gain,F.mvol);rewire(F);
  const k=F.rsize+'|'+F.rdamp;if(k!==irk){irk=k;if(live&&m.conv.buffer){clearTimeout(irT);irT=setTimeout(()=>{m.conv.buffer=genIR(ctx,F.rsize,F.rdamp)},150)}else m.conv.buffer=genIR(ctx,F.rsize,F.rdamp)}m.pre.delayTime.value=F.rpre;m.rOut.gain.value=F.rlvl;
  const dt=Math.min(4.9,(DIVS[F.ddiv]||.75)*60/S.bpm);sv(m.dL.delayTime,dt);sv(m.dR.delayTime,dt);m.fb1.gain.value=F.dfb;m.fb2.gain.value=F.dfb;m.dlp.frequency.value=F.dtone;m.dOut.gain.value=F.dlvl;
  m.cl.forEach(([l,lg,r])=>{l.frequency.value=F.crate*r;lg.gain.value=.0005+F.cdep*.0045});m.cOut.gain.value=F.clvl};
 m.bus=id=>{let b=m.buses.get(id);if(b)return b;b={in:G(1),pg:G(1),vol:G(1),rs:G(0),ds:G(0),cs:G(0),pump:0,lo:bq('lowshelf',120),mid:bq('peaking',1000,.8),hi:bq('highshelf',6500)};[b.lo,b.mid,b.hi].forEach(f=>f.gain.value=0);b.in.connect(b.lo);b.lo.connect(b.mid);b.mid.connect(b.hi);b.ag=G(1);b.hi.connect(b.ag);b.ag.connect(b.pg);if(live){b.an=ctx.createAnalyser();b.an.fftSize=512;b.vol.connect(b.an)}b.pg.connect(b.vol);b.vol.connect(m.sum);b.vol.connect(b.rs);b.rs.connect(m.rIn);b.vol.connect(b.ds);b.ds.connect(m.dIn);b.vol.connect(b.cs);b.cs.connect(m.cIn);m.buses.set(id,b);return b};
 m.setBus=(tr,on)=>{const b=m.bus(tr.id),p=tr.patch;b.vol.gain.value=on?tr.vol:0;b.lo.gain.value=tr.eql||0;b.mid.gain.value=tr.eqm||0;b.hi.gain.value=tr.eqh||0;b.rs.gain.value=p.rev;b.ds.gain.value=p.dly;b.cs.gain.value=p.cho*1.2;b.pump=p.pump||0};
 /* sidechain pump: every beat, buses with a pump amount duck and swell back, as if keyed from a four-on-the-floor kick */
 m.pumps=()=>{for(const b of m.buses.values())if(b.pump>0)return true;return false};
 m.duck=(t,beat)=>{for(const b of m.buses.values())if(b.pump>0){const g=b.pg.gain;g.setTargetAtTime(1-b.pump*.9,t,.004);g.setTargetAtTime(1,t+.025,Math.max(.02,beat*.2))}};
 m.update(F);return m}

/* live audio */
const A={ctx:null,mix:null,voices:[]};
const AUD=Object.assign({lat:'interactive',sr:'auto',sink:''},(()=>{try{return JSON.parse(localStorage.getItem('keystage-audio')||'{}')}catch{return{}}})());
function audio(){if(!A.ctx){const AC=window.AudioContext||window.webkitAudioContext;const o={latencyHint:AUD.lat};if(AUD.sr!=='auto')o.sampleRate=+AUD.sr;try{A.ctx=new AC(o)}catch{A.ctx=new AC({latencyHint:'interactive'})}if(AUD.sink&&A.ctx.setSinkId)A.ctx.setSinkId(AUD.sink).catch(()=>toast('The chosen output device is not available, so the default is used'));A.mix=makeMixer(A.ctx,S.fx,true);applyAll();if(!A.loop){A.loop=1;requestAnimationFrame(frame)}}
 if(A.ctx.state==='suspended')A.ctx.resume();return A.ctx}
const anySolo=()=>S.tracks.some(t=>t.solo)||S.vox.some(t=>t.solo);
const audible=tr=>anySolo()?tr.solo:!tr.mute;
function applyBus(tr){if(A.mix)A.mix.setBus(tr,audible(tr))}
function applyAll(){S.tracks.forEach(applyBus);S.vox.forEach(applyBus)}
const DEADV={stop(){return 0},kill(){},end:0,stopped:true};
function startVoice(tr,n,vel,when){if(tr.mo&&!tr.pseudo&&moPort())return moVoice(tr,clamp(n,0,127),clamp(vel,.01,1),when);const ctx=A.ctx,b=A.mix.bus(tr.id);let v;try{v=ENG[tr.patch.engine](ctx,b.in,clamp(n,0,127),clamp(vel,.01,1),Math.max(when,ctx.currentTime),tr.patch)}catch(e){console.error(e);return DEADV}
 const now=ctx.currentTime;A.voices=A.voices.filter(x=>x.end>now);A.voices.push(v);
 const extra=A.voices.length-S.perf.poly;if(extra>0)A.voices.splice(0,extra).forEach(x=>x.kill(now));return v}
function panic(){if(!A.ctx)return;moPanic();const now=A.ctx.currentTime;A.voices.forEach(v=>v.kill(now));A.voices=[];held.clear();downN.clear();A.sus.clear();bandHalt();PH.forEach(o=>{o.hold=[]});ARP.notes=[];lit.clear();document.querySelectorAll('#keys .on').forEach(e=>e.classList.remove('on'))}
/* ---------- vocals: audio tracks recorded from a microphone ---------- */
const MAXV=8,VCOL='#ff8fa3',VCLAT=.006;
const VOXDEF={gain:6,lowcut:110,air:4,comp:.6,rev:.25,dly:.12,pump:0};
const VOXS=[['Vocal chain',[['gain','Gain',-12,24,6,{u:'dB',st:.5}],['lowcut','Low cut',20,400,110,{u:'Hz',log:1}],['air','Air',0,12,4,{u:'dB',st:.5}],['comp','Compress',0,1,.6,{u:'%'}]]],
 ['Space',[['rev','Reverb',0,1,.25,{u:'%'}],['dly','Echo',0,1,.12,{u:'%'}],['pump','Pump',0,1,0,{u:'%'}]]]];
const VOXP={Natural:{gain:6,lowcut:80,air:1.5,comp:.35,rev:.15,dly:0,pump:0},Pop:{...VOXDEF},Club:{gain:6,lowcut:150,air:5,comp:.75,rev:.4,dly:.28,pump:.25},Dry:{gain:6,lowcut:100,air:2,comp:.5,rev:0,dly:0,pump:0}};
const cleanVox=p=>({...sanitize(p,VOXS,VOXDEF),cho:0,name:'Vocal'});
const mkVox=name=>({id:uid++,name,color:VCOL,patch:cleanVox(VOXDEF),vol:.9,mute:false,solo:false,clips:[]});
const BID=/^[a-z0-9]{1,40}$/i;
function cleanClips(list){const out=[];if(!Array.isArray(list))return out;for(const c of list){if(out.length>=500)break;if(!isObj(c)||typeof c.b!=='string'||!BID.test(c.b))continue;
 const t=nf(c.t,NaN,0,MAXB),l=nf(c.l,NaN,.01,36000);if(!isFinite(t)||!isFinite(l))continue;const o={t,b:c.b,o:nf(c.o,0,0,36000),l};if(c.g!=null&&c.g!==1)o.g=nf(c.g,1,0,2);if(c.fi>0)o.fi=nf(c.fi,0,0,60);if(c.fo>0)o.fo=nf(c.fo,0,0,60);if(typeof c.b0==='string'&&BID.test(c.b0)&&c.ps){o.b0=c.b0;o.ps=Math.round(nf(c.ps,0,-12,12))}out.push(o)}return out}
/* recorded audio lives here, outside the undo history: clips point at it by id */
const BLOBS=new Map(),SH={on:false,bar:-2},FN={on:false,b:0,vis:0};
function addBlob(id,sr,d){const n=Math.ceil(d.length/256),pk=new Float32Array(n);for(let i=0;i<n;i++){let m=0;const e=Math.min(d.length,(i+1)*256);for(let j=i*256;j<e;j++){const a=Math.abs(d[j]);if(a>m)m=a}pk[i]=m}
 const b={sr,d,pk,ab:null};BLOBS.set(id,b);return b}
const toI16=d=>{const o=new Int16Array(d.length);for(let i=0;i<d.length;i++)o[i]=Math.max(-32768,Math.min(32767,Math.round(d[i]*32767)));return o};
const fromI16=a=>{const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]/32767;return o};
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function unb64(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
const usedBlobs=()=>new Set(S.vox.flatMap(v=>v.clips.flatMap(c=>c.b0?[c.b,c.b0]:[c.b])));
/* drop takes from memory that neither the song nor its undo history uses (they stay in IndexedDB until the next start) */
function blobGC(){const keep=usedBlobs();for(const j of [...UND,...RED])for(const m of String(j).matchAll(/"b":"([^"\\]+)"/g))keep.add(m[1]);for(const id of [...BLOBS.keys()])if(!keep.has(id))BLOBS.delete(id)}
function audioOut(){const o={};usedBlobs().forEach(id=>{const b=BLOBS.get(id);if(b)o[id]={sr:b.sr,d:b64(new Uint8Array(toI16(b.d).buffer))}});return o}
function loadAudio(src,vox){const want=new Set(vox.flatMap(v=>v.clips.flatMap(c=>c.b0?[c.b,c.b0]:[c.b])));for(const id of want){const a=src[id];if(!isObj(a)||typeof a.d!=='string'||BLOBS.has(id))continue;const sr=Math.round(nf(a.sr,0,8000,192000));if(!sr)continue;
 try{const u=unb64(a.d),f=fromI16(new Int16Array(u.buffer,0,u.length>>1));addBlob(id,sr,f);idbPut(id,sr,f)}catch(e){console.error(e)}}}
/* the autosave keeps only clip positions, so takes are also kept in IndexedDB */
let idbP=null;
function idb(){return idbP||(idbP=new Promise(res=>{try{const r=indexedDB.open('keystage-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('takes');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch{res(null)}}))}
async function idbPut(id,sr,d){const db=await idb();if(!db)return false;return new Promise(res=>{try{const tx=db.transaction('takes','readwrite');tx.objectStore('takes').put({sr,pcm:toI16(d)},id);tx.oncomplete=()=>res(true);tx.onerror=tx.onabort=()=>res(false)}catch{res(false)}})}
async function idbGet(id){const db=await idb();if(!db)return null;return new Promise(res=>{try{const r=db.transaction('takes').objectStore('takes').get(id);r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)}catch{res(null)}})}
async function idbPrune(keep){const db=await idb();if(!db)return;try{const st=db.transaction('takes','readwrite').objectStore('takes'),r=st.getAllKeys();r.onsuccess=()=>r.result.forEach(k=>{if(!keep.has(k))st.delete(k)})}catch{}}
async function voxFetch(prune){let got=0;for(const id of usedBlobs()){if(BLOBS.has(id))continue;const r=await idbGet(id);if(r&&r.pcm instanceof Int16Array&&r.sr>=8000){addBlob(id,r.sr,fromI16(r.pcm));got++}}
 if(got)drawRoll();if(prune)idbPrune(usedBlobs())}

/* playback: gain → low cut → air shelf → compressor → make-up, per vocal track, into the track's mixer bus */
function voxIn(mix,tr){const ctx=mix.ctx,p=tr.patch;mix.vc=mix.vc||new Map();let c=mix.vc.get(tr.id);
 if(!c){c={g:ctx.createGain(),hp:ctx.createBiquadFilter(),sh:ctx.createBiquadFilter(),cp:ctx.createDynamicsCompressor(),mk:ctx.createGain()};c.hp.type='highpass';c.hp.Q.value=.7;c.sh.type='highshelf';c.sh.frequency.value=7000;
  c.cp.knee.value=8;c.cp.attack.value=.004;c.cp.release.value=.12;c.g.connect(c.hp);c.hp.connect(c.sh);c.sh.connect(c.cp);c.cp.connect(c.mk);c.mk.connect(mix.bus(tr.id).in);mix.vc.set(tr.id,c)}
 c.g.gain.value=10**(p.gain/20);c.hp.frequency.value=p.lowcut;c.sh.gain.value=p.air;c.cp.threshold.value=-8-p.comp*28;c.cp.ratio.value=1+p.comp*5;c.mk.gain.value=1+p.comp*1.5;return c.g}
/* off and dur are in seconds of the recording; r is the practice speed (the stretched copy is used when it is ready, else the pitch moves too) */
function voxStart(ctx,inp,c,when,off,dur,r=1){const bl=BLOBS.get(c.b);if(!bl)return null;when-=VCLAT;dur=Math.min(dur,bl.d.length/bl.sr-c.o-off);const now=ctx.currentTime;
 if(when<now){const k=(now-when)*r;off+=k;dur-=k;when=now}if(dur<=.01)return null;
 if(!bl.ab){bl.ab=new AudioBuffer({length:bl.d.length,numberOfChannels:1,sampleRate:bl.sr});bl.ab.copyToChannel(bl.d,0)}
 const sb=r!==1?spdBuf(c.b):null;if(r!==1&&!sb&&!SPD.busy)spdFill(r);
 const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=sb||bl.ab;if(r!==1&&!sb)src.playbackRate.value=r;src.connect(g);g.connect(inp);const f=Math.min(.005,dur/4),end=when+dur/r;
 /* the take's volume and fades, in seconds from the start of the clip; a few ms of ramp at each end avoid clicks */
 const G=c.g??1,fi=c.fi||0,fo=c.fo||0,env=p=>G*(fi>0?Math.min(1,p/fi):1)*(fo>0?Math.min(1,Math.max(0,c.l-p)/fo):1),p0=off+f,p1=off+dur-f,pts=[p0];if(fi>p0&&fi<p1)pts.push(fi);if(fo>0&&c.l-fo>p0&&c.l-fo<p1)pts.push(c.l-fo);pts.push(p1);pts.sort((a,b)=>a-b);
 g.gain.setValueAtTime(0,when);for(const p of pts)g.gain.linearRampToValueAtTime(env(p),when+(p-off)/r);g.gain.linearRampToValueAtTime(0,end);if(sb)src.start(when,(c.o+off)/r,(dur+.01)/r);else src.start(when,c.o+off,dur+.01);
 return{end,stop(){},kill(t){if(t>=end)return;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.01);try{src.stop(t+.02)}catch{}}}}
function voxSched(a,b,s){const fresh=T.vfresh;T.vfresh=false;if(!S.vox.length)return;
 S.vox.forEach(tr=>{if(!audible(tr)||(VREC.on&&VREC.tr===tr.id))return;let inp=null;
  const s0=spb();for(const c of tr.clips){const e=c.t+c.l/s0;let st=null;if(c.t>=a&&c.t<b)st=c.t;else if(fresh&&c.t<a&&e>a)st=a;if(st===null)continue;
   const end=lpOn()&&st<S.loop.b&&e>S.loop.b?S.loop.b:e;inp=inp||voxIn(A.mix,tr);
   const v=voxStart(A.ctx,inp,c,T.time+(st-a)*s,(st-c.t)*s0,(end-st)*s0,s0/s);if(v)T.sched.push(v)}})}

/* recording */
const MIC={stream:null,ctx:null,src:null,an:null,sp:null,z:null,monG:null,mon:false,inLat:0},VREC={on:false,tr:0,start:0,chunks:[],n:0};
async function micOpen(){const ctx=audio();if(MIC.stream&&MIC.stream.active&&MIC.ctx===ctx)return true;micClose();
 if(!navigator.mediaDevices?.getUserMedia){toast('Recording from a microphone is not available here',true);return false}
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{deviceId:AUD.mic?{exact:AUD.mic}:undefined,echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false})}
 catch(e){if(AUD.mic&&e?.name==='OverconstrainedError'){AUD.mic='';saveAud();return micOpen()}
  toast(e?.name==='NotAllowedError'||e?.name==='SecurityError'?(KS?'Keystage may not use the microphone. On Windows, open Settings → Privacy & security → Microphone and allow desktop apps.':'The microphone is blocked on this page. Allow it in the browser, or use the desktop app.'):e?.name==='NotFoundError'?'No microphone was found. Plug one in and try again.':'Could not open the microphone: '+errMsg(e),true);return false}
 if(MIC.stream){st.getTracks().forEach(t=>t.stop());return true}
 MIC.stream=st;MIC.ctx=ctx;MIC.src=ctx.createMediaStreamSource(st);MIC.an=ctx.createAnalyser();MIC.an.fftSize=1024;MIC.src.connect(MIC.an);
 const N=1024,sp=ctx.createScriptProcessor(N,1,1),z=ctx.createGain();z.gain.value=0;MIC.src.connect(sp);sp.connect(z);z.connect(ctx.destination);MIC.sp=sp;MIC.z=z;
 const lt=st.getAudioTracks()[0];MIC.inLat=clamp(+(lt?.getSettings?.().latency)||0,0,.2);
 /* each block is stamped with the context time its first sample arrived: the block before the one that will play at playbackTime */
 sp.onaudioprocess=e=>{if(!VREC.on)return;const d=e.inputBuffer.getChannelData(0);if(VREC.n>ctx.sampleRate*1200)return;VREC.n+=d.length;VREC.chunks.push({t:e.playbackTime-2*d.length/ctx.sampleRate,d:new Float32Array(d)})};
 MIC.monG=ctx.createGain();MIC.src.connect(MIC.monG);micRoute();lt?.addEventListener('ended',()=>{if(MIC.stream!==st)return;toast('The microphone was disconnected');if(VREC.on&&T.on)stop();micClose()});voxUI();return true}
function micClose(){if(SING.on)return;if(MIC.stream)MIC.stream.getTracks().forEach(t=>t.stop());if(MIC.sp)MIC.sp.onaudioprocess=null;[MIC.src,MIC.sp,MIC.z,MIC.monG,MIC.an].forEach(n=>{try{n?.disconnect()}catch{}});
 Object.assign(MIC,{stream:null,ctx:null,src:null,an:null,sp:null,z:null,monG:null});voxUI()}
function micRoute(){if(!MIC.monG)return;try{MIC.monG.disconnect()}catch{}const v=S.vox[S.vsel];if(MIC.mon&&v&&A.mix)MIC.monG.connect(voxIn(A.mix,v))}
AUD.voff=clamp(Math.round(+AUD.voff||0),-60,200);if(typeof AUD.mic!=='string')AUD.mic='';
const voxLat=()=>{const c=A.ctx;return Math.min(.3,(c.outputLatency||0)+(c.baseLatency||0))+MIC.inLat+(AUD.voff||0)/1000};
async function voxRecord(){const v=S.vox[S.vsel];if(!v||T.rec)return;if(SPD.r!==1)return toast('Set the practice speed back to 100% to record your voice (Transport → Practice speed → Normal speed)');if(!await micOpen()||T.rec||S.vox[S.vsel]!==v)return;
 const pu=!T.on&&S.punch;if(S.loop.on&&!pu){S.loop.on=false;toast('Loop turned off while you record a vocal')}
 VREC.tr=v.id;VREC.chunks=[];VREC.n=0;T.rec=true;T.vox=true;pushed=false;if(pu)punchPlay();else if(!T.on)play(S.countIn);else T.recStart=beatAt(recNow());VREC.start=T.recStart;VREC.on=true;ui();drawRoll();
 toast('Recording your voice on '+v.name+'. Press Shift+Enter or Stop when you are done.')}
function voxFinish(){VREC.on=false;const tr=S.vox.find(v=>v.id===VREC.tr),ch=VREC.chunks;VREC.chunks=[];if(!tr||!ch.length||!A.ctx)return;
 const sr=A.ctx.sampleRate,all=new Float32Array(ch.reduce((a,c)=>a+c.d.length,0));let p=0;ch.forEach(c=>{all.set(c.d,p);p+=c.d.length});
 const lat=voxLat(),t0=ch[0].t;let i0=Math.round((timeAt(VREC.start)+lat-t0)*sr),t=VREC.start;if(i0<0){t=Math.max(0,beatAt(t0-lat));i0=0}
 const d=all.slice(i0,T.punch?i0+Math.max(0,Math.round((timeAt(T.punch.b)-timeAt(t))*sr)):undefined);if(d.length<sr*.25){toast('That take was too short to keep');return}
 let pk=0;for(let i=0;i<d.length;i+=16)pk=Math.max(pk,Math.abs(d[i]));
 const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);addBlob(id,sr,d);idbPut(id,sr,d).then(ok=>{if(!ok)toast('Save the song to keep this take: this browser cannot store it on its own')});
 pushUndo();voxPlace(tr,{t,b:id,o:0,l:d.length/sr});renderTracks();drawRoll();save();
 toast(pk<.003?'The take is silent. Check the microphone input in the vocal panel.':`Take saved on ${tr.name}. Drag it to move, drag its edges to trim, right-click to delete.`,true)}
/* import an audio file (a backing track, loop or sample) onto the selected vocal/audio track at the playhead, or onto a new one */
async function importAudioOpen(){if(SG.busy)return;if(KS){let r;try{r=await KS.openAudio('Import audio onto a track')}catch(e){toast(errMsg(e));return}if(r)importAudio(r.data,r.name)}else $('#aifile').click()}
$('#aifile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)importAudio(await f.arrayBuffer(),f.name)};
async function importAudio(buf,name){const ctx=audio();if(buf.byteLength>300*1048576)return toast('That file is too large to import');let ab;
 try{ab=await ctx.decodeAudioData(buf)}catch{return toast('That file could not be read as audio. Try an MP3, M4A, WAV, FLAC or OGG file.')}
 const sr=ab.sampleRate,len=Math.min(ab.length,sr*15*60),d=new Float32Array(len);for(let c=0;c<ab.numberOfChannels;c++){const x=ab.getChannelData(c);for(let i=0;i<len;i++)d[i]+=x[i]/ab.numberOfChannels}
 if(len<sr*.05)return toast('That file is too short');const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);addBlob(id,sr,d);idbPut(id,sr,d);
 pushUndo();let tr=S.vox[S.vsel];if(!tr){if(S.vox.length>=MAXV)return toast('A song can have up to '+MAXV+' vocal and audio tracks');tr=mkVox(String(baseName(name||'Audio')).replace(SONGX,'').slice(0,40)||'Audio');tr.color=COLORS[(S.vox.length+5)%COLORS.length];Object.assign(tr.patch,{gain:0,lowcut:20,air:0,comp:0,rev:0,dly:0,pump:0});S.vox.push(tr);S.vsel=S.vox.length-1}
 const t=Math.max(0,Math.round((S.head||0)*4)/4);voxPlace(tr,{t,b:id,o:0,l:len/sr});renderAll();drawRoll();save();
 toast('Imported '+(name||'the audio')+' onto '+tr.name+(len<ab.length?' (the first 15 minutes)':'')+'. Drag it to move it, drag its edges to trim.',true)}
/* write down the notes of a vocal or audio track (a sung or hummed tune, an imported recording) on a new instrument track */
async function voxToNotes(v){if(SG.busy||!v.clips.length)return;if(S.tracks.length>=MAXTR)return toast('A song can have up to '+MAXTR+' tracks');if(T.on)stop();SG.busy=true;
 try{const s=spb(),t0=Math.min(...v.clips.map(c=>c.t)),t1=Math.max(...v.clips.map(c=>c.t+c.l/s)),dur=(t1-t0)*s;if(dur>15*60)throw Error('That track is too long (more than 15 minutes)');
  toast('Listening to '+v.name+'…');const oc=new OfflineAudioContext(1,Math.ceil(dur*AN_SR)+1,AN_SR);
  for(const c of v.clips){const bl=BLOBS.get(c.b);if(!bl)continue;const b=oc.createBuffer(1,bl.d.length,bl.sr);b.copyToChannel(bl.d,0);const src=oc.createBufferSource();src.buffer=b;src.connect(oc.destination);src.start((c.t-t0)*s,c.o,c.l)}
  const x=(await oc.startRendering()).getChannelData(0);const fr=[],on=[];let last=0;
  const {L}=await bpRun(x,fr,on,p=>{if(p-last>.2){last=p;toast('Writing down the notes… '+Math.round(p*100)+'%')}});
  const raw=L.noteFramesToTime(L.outputToNotesPoly(fr,on,.5,.3,11)).map(n=>({t:n.startTimeSeconds,d:n.durationSeconds,n:n.pitchMidi,v:n.amplitude}));
  /* a voice is one line: keep the strongest note at each moment */
  const mono=[];for(const n of raw.sort((a,b)=>a.t-b.t||b.v-a.v)){const l=mono[mono.length-1];if(l&&n.t<l.t+l.d-.03){if(n.v>l.v*1.3){l.d=Math.max(.05,n.t-l.t);mono.push(n)}continue}mono.push(n)}
  const q=b=>Math.round(b*4)/4,notes=mono.map(n=>{const a=q(t0+n.t/s),e=q(t0+(n.t+n.d)/s);return{t:a,n:n.n,v:clamp(.45+.55*n.v,.2,1),d:Math.max(.25,e-a)}}).filter(n=>n.n>=21&&n.n<=108);
  if(!notes.length)throw Error('No clear notes were heard on '+v.name);pushUndo();const tr=mkTrack(fpatch('Flute'),v.name+' notes');tr.notes=notes.slice(0,MAXN);S.tracks.push(tr);S.sel=S.tracks.length-1;S.vsel=-1;applyBus(tr);gmNeed(tr.patch);
  renderAll();drawRoll();save();toast('Wrote '+notes.length+' notes from '+v.name+' onto a new track. Pick any sound for it.',true)}
 catch(e){if(!e.user)console.error(e);toast(errMsg(e))}finally{SG.busy=false}}
/* a new take replaces what it covers on its track: older takes are trimmed or split around it */
function voxPlace(tr,n){const s=spb(),n0=n.t,n1=n.t+n.l/s,out=[];
 for(const c of tr.clips){const c0=c.t,c1=c.t+c.l/s;if(c1<=n0+1e-6||c0>=n1-1e-6){out.push(c);continue}
  if(c0<n0&&(n0-c0)*s>.05)out.push({...c,l:(n0-c0)*s});if(c1>n1&&(c1-n1)*s>.05)out.push({t:n1,b:c.b,o:c.o+(n1-c0)*s,l:(c1-n1)*s})}
 out.push(n);out.sort((x,y)=>x.t-y.t);tr.clips=out}

/* tracks, rack and editing */
function voxRows(){return S.vox.map((t,j)=>`<div class="trk vox${S.vsel===j?' sel':''}" data-v="${j}"><i style="background:${t.color}"></i><input class="tn" value="${esc(t.name)}" aria-label="Vocal track name"><small><b class="vt">VOCAL</b> ${t.clips.length} take${t.clips.length===1?'':'s'}</small><div class="tc"><button class="m${t.mute?' on':''}" title="Mute" aria-pressed="${t.mute}">M</button><button class="s${t.solo?' on':''}" title="Solo" aria-pressed="${t.solo}">S</button><button class="more" title="More: colour, delete (or right-click the track)" aria-label="Vocal track options" aria-haspopup="menu">⋯</button></div><input type="range" class="tv" min="0" max="1.25" step="0.01" value="${esc(t.vol)}" aria-label="Vocal volume"></div>`).join('')}
function voxSelect(j){S.vsel=j;R.vc=null;R.sel.clear();renderTracks();renderRack();drawRoll();micRoute()}
function voxRowClick(e,row){const j=+row.dataset.v,t=S.vox[j];if(!t)return;
 if(e.target.matches('.m')||e.target.matches('.s')){pushUndo();const k=e.target.matches('.m')?'mute':'solo';t[k]=!t[k];applyAll();renderTracks();save();return}
 if(e.target.matches('.more')){const r=e.target.getBoundingClientRect();openVMenu(j,r.left,r.bottom+4);return}
 if(j!==S.vsel)voxSelect(j)}
function voxRowInput(e,row){const t=S.vox[+row.dataset.v];if(!t)return;if(e.target.matches('.tv')){undoSoon('vv'+t.id);t.vol=+e.target.value;applyBus(t)}else if(e.target.matches('.tn')){undoSoon('vn'+t.id);t.name=e.target.value.slice(0,40);if(S.vox[S.vsel]===t)$('#rtitle').textContent=t.name}save()}
function openVMenu(j,x,y){tmenu.dataset.v=j;delete tmenu.dataset.i;delete tmenu.dataset.r;const t=S.vox[j];
 tmenu.innerHTML=`<div class="sw" aria-label="Colour">${COLORS.map(c=>`<button role="menuitem" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"${c===t.color?' class="on"':''}></button>`).join('')}</div><button role="menuitem" data-a="vnotes"${t.clips.length?'':' disabled'}>Turn into notes</button><button role="menuitem" data-a="vstem"${t.clips.length?'':' disabled'}>Split into vocals, drums, bass and other…</button><button role="menuitem" data-a="vclr"${t.clips.length?'':' disabled'}>Delete all takes</button><button role="menuitem" data-a="vdel">Delete vocal track</button>`;
 tmenu.hidden=false;const r=tmenu.getBoundingClientRect();tmenu.style.left=Math.max(4,Math.min(x,innerWidth-r.width-8))+'px';tmenu.style.top=Math.max(4,Math.min(y,innerHeight-r.height-8))+'px';tmenu.querySelector('button:not([disabled])').focus()}
/* ---------- split a recording into vocals, drums, bass and other (Spleeter, on this PC) ---------- */
const STM={cancel:false,busy:false},STN={vocals:'Vocals',drums:'Drums',bass:'Bass',other:'Other instruments'},STC={vocals:'#ff8fa3',drums:'#f59f5b',bass:'#5fd3c6',other:'#8ab4ff'};
async function stemLoad(){if(!window.KSBP)await loadJS('vendor/basicpitch.js');if(!STM.ready)for(const f of ['stems','stems_4stems_meta','stems_4stems_vocals','stems_4stems_drums','stems_4stems_bass','stems_4stems_other'])
  if(f==='stems'?!window.KSStems:!(window.KS_STEMS&&window.KS_STEMS['4stems']&&(f==='stems_4stems_meta'?window.KS_STEMS['4stems'].meta:window.KS_STEMS['4stems'].w[f.slice(13)])))await loadJS('vendor/stems/'+f+'.js');
 const tf=KSBP.tf;await ksPickBackend(tf,{noGL:BPNOGL});STM.ready=true;return tf}
function stemStep(p,t){$('#stbar').style.width=Math.round(clamp(p,0,1)*100)+'%';if(t)$('#stst').textContent=t}
async function voxStems(v){if(SG.busy||STM.busy||!v||!v.clips.length)return;if(S.vox.length+4>MAXV)return toast('Splitting adds 4 audio tracks, and a song can have up to '+MAXV+'. Delete a vocal or audio track first.');
 if(T.on)stop();const src=[...new Set(v.clips.map(c=>c.b0||c.b))];if(src.some(id=>!BLOBS.has(id)))return toast('The recording of this track is not loaded yet. Try again in a moment.');
 const tot=src.reduce((s,id)=>s+BLOBS.get(id).d.length/BLOBS.get(id).sr,0);if(tot>15*60)return toast('That recording is too long to split (more than 15 minutes)');
 STM.busy=true;STM.cancel=false;const d=$('#dstem');$('#stname').textContent=v.name;stemStep(0,'Loading the separator');d.show();const t0=performance.now();let done=0;
 const go=async()=>{const map=new Map();for(const id of src){const bl=BLOBS.get(id),len=bl.d.length/bl.sr;
   const r=await KSStems.separate(bl.d,null,bl.sr,{onProgress:p=>{const f=(done+p*len)/tot,el=(performance.now()-t0)/1000;stemStep(f,'Separating the instruments'+(f>.04?' · about '+fmtLeft(el/f-el)+' left':''))},cancel:()=>STM.cancel});
   const out={};for(const k of Object.keys(STN)){const[L,R]=r.stems[k],m=new Float32Array(L.length);for(let i=0;i<L.length;i++)m[i]=(L[i]+R[i])*.5;r.stems[k]=null;
    const nid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);addBlob(nid,r.sr,m);idbPut(nid,r.sr,m);out[k]=nid}
   map.set(id,out);done+=len;await anYield()}return map};
 try{await stemLoad();let map;try{map=await go()}catch(e){if(e&&e.name==='AbortError')throw e;if(BPNOGL)throw e;console.warn('WebGL failed, using the processor',e);BPNOGL=true;BPL=null;KSStems.dispose();
   window.KS_STEMS=null;STM.ready=false;await stemLoad();done=0;stemStep(0,'Starting again without the graphics card');map=await go()}
  pushUndo();let at=S.vox.indexOf(v);if(at<0)at=S.vox.length-1;const made=[];
  for(const k of Object.keys(STN)){const t=mkVox((STN[k]+' ('+v.name+')').slice(0,40));t.stem=k;t.color=STC[k];t.vol=v.vol;t.patch=structuredClone(v.patch);
   t.clips=v.clips.map(c=>{const o={...c},s=map.get(c.b0||c.b)[k];o.b=s;if(c.b0)o.b0=s;return o});made.push(t)}
  S.vox.splice(at+1,0,...made);v.mute=true;S.vsel=-1;applyAll();renderAll();drawRoll();save();if(made.some(t=>t.clips.some(c=>c.b0&&c.ps)))keyAudio();
  d.close();toast(`Split ${v.name} into vocals, drums, bass and other. The original is muted: mute any part to play it yourself.`,true)}
 catch(e){d.close();if(e&&e.name==='AbortError')toast('Splitting stopped');else{console.error(e);toast('Could not split the recording: '+errMsg(e))}}
 finally{STM.busy=false}}
function stemsCmd(){const v=S.vox[S.vsel]&&S.vox[S.vsel].clips.length?S.vox[S.vsel]:S.vox.find(x=>x.name==='Original'&&x.clips.length)||S.vox.find(x=>x.clips.length);if(!v)return toast('Import a song or record audio first: there is no recording to split');voxStems(v)}
/* practice mixes: mute one part (the split parts of a recording, and the tune, bass and drum tracks) to play or sing it yourself */
const PRM={all:['Everything','Hear every part'],vocals:['Sing it yourself','Mute the vocals and the tune'],drums:['No drums','Mute the drums to play them yourself'],bass:['No bass','Mute the bass to play it yourself'],other:['No instruments','Mute the other instruments (keys, guitars and the rest) to play them yourself'],only:['Vocals only','Hear just the singer, to learn the words and tune']};
function partOf(t,v){if(v){if(t.stem)return t.stem;for(const k in STN)if(t.name.startsWith(STN[k]+' ('))return k;return null}
 if(t.patch.engine==='drums'||/drum/i.test(t.name))return 'drums';if(/bass/i.test(t.name))return 'bass';if(/^(tune|melody|vocals?|lead vocal)\b/i.test(t.name))return 'vocals';return null}
function pracParts(){const l=[...S.tracks.map(t=>[t,partOf(t,false)]),...S.vox.map(t=>[t,partOf(t,true)])].filter(x=>x[1]);return l}
function practice(k){if(!PRM[k])return;const l=pracParts();if(!l.length)return toast('Practice mixes need the parts of a song: split a recording, or learn a song first');pushUndo();
 for(const[t,r]of l){t.solo=false;t.mute=k==='all'?false:k==='only'?r!=='vocals':r===k}
 if(k==='all'||k==='only')S.tracks.forEach(t=>{if(!partOf(t,false)){t.solo=false;t.mute=k==='only'}});
 applyAll();renderTracks();if($('#dmix').open)renderMixer();pracUI();save();toast(k==='all'?'Every part plays':PRM[k][0]+': '+PRM[k][1].toLowerCase(),true)}
function pracMode(){const l=pracParts();if(!l.length)return null;if(l.some(x=>x[0].solo))return null;
 for(const k in PRM)if(l.every(([t,r])=>t.mute===(k==='all'?false:k==='only'?r!=='vocals':r===k)))return k;return null}
function pracUI(){const has=pracParts().length>0,m=pracMode();document.querySelectorAll('.prac').forEach(b=>{b.hidden=!has;b.querySelectorAll('button').forEach(x=>{const on=x.dataset.pr===m;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})})}
document.querySelectorAll('.prac').forEach(b=>{b.innerHTML='<span class="lbl">Practice</span>'+Object.entries(PRM).map(([k,[n,d]])=>`<button class="sb" data-pr="${k}" title="${d}">${n}</button>`).join('');b.onclick=e=>{const x=e.target.closest('[data-pr]');if(x)practice(x.dataset.pr)}});
const fmtLeft=s=>s<90?Math.max(5,Math.round(s/5)*5)+' s':Math.round(s/60)+' min';
$('#stcancel').onclick=()=>{STM.cancel=true;stemStep(1,'Stopping…')};
function voxMenu(b){const j=+tmenu.dataset.v,t=S.vox[j];tmenu.hidden=true;if(!t)return;
 if(b.dataset.c){pushUndo();t.color=b.dataset.c;renderTracks();drawRoll();save();return}
 if(b.dataset.a==='vnotes'){tmenu.hidden=true;voxToNotes(t);return}
 if(b.dataset.a==='vstem'){voxStems(t);return}
 if(b.dataset.a==='vclr'){pushUndo();t.clips=[];R.vc=null;renderTracks();drawRoll();save();toast('Takes deleted',true);return}
 if(b.dataset.a==='vdel'){if(VREC.on&&VREC.tr===t.id)stop();pushUndo();S.vox.splice(j,1);if(S.vsel===j){S.vsel=-1;R.vc=null;if(!VREC.on)micClose()}else if(S.vsel>j)S.vsel--;renderAll();save();toast('Vocal track deleted',true)}}
function addVox(){if(S.vox.length>=MAXV)return toast('A song can have up to '+MAXV+' vocal tracks');pushUndo();const v=mkVox('Vocal'+(S.vox.length?' '+(S.vox.length+1):''));v.color=S.vox.length?COLORS[(S.vox.length+5)%COLORS.length]:VCOL;S.vox.push(v);applyBus(v);voxSelect(S.vox.length-1);save();
 toast('Vocal track added. Press Record (Shift+Enter) and sing. Wear headphones so the beat does not leak into your take.',true)}
function voxPre(v){return Object.keys(VOXP).find(k=>Object.entries(VOXP[k]).every(([q,x])=>Math.abs(v.patch[q]-x)<1e-6))||''}
function voxPatch(v){if(A.mix){applyBus(v);voxIn(A.mix,v)}document.querySelectorAll('#chips .vp').forEach(c=>c.classList.toggle('on',c.dataset.vp===voxPre(v)));save()}
function voxPreset(k){const v=S.vox[S.vsel];if(!v||!VOXP[k])return;pushUndo();Object.assign(v.patch,VOXP[k]);voxPatch(v);renderRack()}
function voxRack(){const v=S.vox[S.vsel];$('#rtitle').textContent=v.name;$('#rsub').textContent='vocal track, recorded from your microphone';$('#prs').hidden=true;$('#chips').hidden=false;
 const on=voxPre(v);$('#chips').innerHTML=Object.keys(VOXP).map(k=>`<button class="chip vp${k===on?' on':''}" data-vp="${k}">${k} vocal</button>`).join('')+'<button class="chip" data-imp="1" title="Put an audio file on this track at the playhead">Import audio…</button>';
 panel($('#groups'),VOXS,v.patch,null,()=>voxPatch(v));
 const g=document.createElement('div');g.className='grp vmic';
 g.innerHTML=`<h3>Microphone</h3><div class="vmr"><label class="fs vdev"><span>Input</span><select id="vdev" aria-label="Microphone"><option value="">Default microphone</option></select></label><button class="sb wide" id="vmic"></button><button class="sb wide" id="vmon" title="Hear your voice through the vocal chain while you sing. Use headphones, or it will feed back."></button><canvas id="vmeter" width="150" height="12" aria-label="Input level"></canvas><label class="fs"><span>Timing fix</span><select id="voff" title="If takes land late or early on your PC, shift new takes by this much"></select></label></div><p class="vhint">Press <kbd>Shift+Enter</kbd> or Record and sing. Takes land on the selected vocal track. Drag a take to move it, drag its ends to trim, right-click to delete.</p>`;
 $('#groups').appendChild(g);const vo=$('#voff');for(let x=-60;x<=200;x+=10){const o=document.createElement('option');o.value=x;o.textContent=x?Math.abs(x)+' ms '+(x>0?'earlier':'later'):'None';vo.appendChild(o)}vo.value=String(AUD.voff||0);
 vo.onchange=()=>{AUD.voff=+vo.value;saveAud();vo.blur()};
 const dv=$('#vdev');navigator.mediaDevices?.enumerateDevices?.().then(ds=>{ds.filter(d=>d.kind==='audioinput'&&d.deviceId&&d.deviceId!=='default'&&d.deviceId!=='communications').forEach((d,i)=>{const o=document.createElement('option');o.value=d.deviceId;o.textContent=d.label||'Microphone '+(i+1);dv.appendChild(o)});dv.value=AUD.mic||'';if(dv.value!==(AUD.mic||''))dv.value=''}).catch(()=>{});
 dv.onchange=async()=>{AUD.mic=dv.value;saveAud();dv.blur();if(MIC.stream&&!VREC.on){micClose();await micOpen()}};
 $('#vmic').onclick=e=>{e.currentTarget.blur();if(MIC.stream){if(VREC.on)return toast('Stop recording first');micClose()}else micOpen()};
  voxClipUI();
 $('#vmon').onclick=async e=>{e.currentTarget.blur();MIC.mon=!MIC.mon;if(MIC.mon&&!MIC.stream)await micOpen();micRoute();voxUI();if(MIC.mon)toast('You will hear yourself with the vocal effects. Use headphones.')};voxUI()}
/* volume and fades of the selected take, under the vocal chain */
function voxClipUI(){const old=$('#vclipg');if(old)old.remove();if(S.tab!=='sound'||!(S.vsel>=0)||!R.vc||!S.vox[S.vsel]?.clips.includes(R.vc))return;const c=R.vc,box=$('#groups');if(!box)return;
 const g=document.createElement('div');g.className='grp';g.id='vclipg';g.innerHTML='<h3>Selected take</h3><div class="kn"></div>';const kn=g.lastChild,on=()=>{drawRoll();save()};
 [['g','Take volume',0,2,1,{u:'%'}],['fi','Fade in',0,Math.min(20,c.l/2),0,{u:'s',st:.01}],['fo','Fade out',0,Math.min(20,c.l/2),0,{u:'s',st:.01}]].forEach(it=>kn.appendChild(knob(it,c,on,true)));box.prepend(g)}
function voxUI(){const m=$('#vmic'),h=$('#vmon');if(m){m.textContent=MIC.stream?'Mic on':'Mic off';m.classList.toggle('on',!!MIC.stream)}if(h){h.textContent='Hear myself';h.classList.toggle('on',MIC.mon);h.setAttribute('aria-pressed',MIC.mon)}}
const vbuf=new Float32Array(1024);let vpk=0;
function voxMeter(){const c=$('#vmeter');if(!c)return;MIC.an.getFloatTimeDomainData(vbuf);let m=0;for(let i=0;i<vbuf.length;i++)m=Math.max(m,Math.abs(vbuf[i]));vpk=Math.max(m,vpk*.9);
 const x=c.getContext('2d'),db=20*Math.log10(vpk+1e-6),w=clamp((db+54)/54,0,1)*c.width;x.fillStyle='#06070a';x.fillRect(0,0,c.width,c.height);x.fillStyle=db>-1?'#ff5a36':db>-10?'#f2c14e':'#5fd3c6';x.fillRect(0,0,w,c.height)}

/* the roll shows one lane per vocal track while a vocal track is selected */
const voxLanes=H=>clamp(Math.floor((H-RH)/Math.max(1,S.vox.length)),36,170);
function drawVox(W,H){const L=voxLanes(H),s=spb(),b1=bOf(W);
 S.vox.forEach((v,j)=>{g.fillStyle=j===S.vsel?'#1f232b':'#17191f';g.fillRect(KW,RH+j*L,W-KW,L-1)});
 if(S.loop.on||S.punch){g.fillStyle=S.punch?'rgba(255,90,54,.06)':'rgba(138,180,255,.06)';g.fillRect(xOf(S.loop.a),RH,(S.loop.b-S.loop.a)*R.ppb,H-RH)}
 const gstep=R.ppb*R.grid>=10?R.grid:R.ppb>=12?1:S.sig;
 for(let b=Math.floor(R.x0/gstep)*gstep;b<=b1;b+=gstep){const x=Math.round(xOf(b))+.5;if(x<KW)continue;const bar=Math.abs(b/S.sig-Math.round(b/S.sig))<1e-6,beat=Math.abs(b-Math.round(b))<1e-6;g.strokeStyle=bar?'#465061':beat?'#2e333d':'#22262e';g.beginPath();g.moveTo(x,RH);g.lineTo(x,H);g.stroke()}
 g.font='13px Archivo,sans-serif';g.textBaseline='middle';
 S.vox.forEach((v,j)=>{const y=RH+j*L,mid=y+L/2,amp=(L-12)/2;
  v.clips.forEach(c=>{const x0=xOf(c.t),x1=xOf(c.t+c.l/s);if(x1<KW||x0>W)return;const on=R.vc===c;
   g.globalAlpha=j===S.vsel?.26:.14;g.fillStyle=v.color;g.fillRect(x0,y+3,x1-x0,L-7);g.globalAlpha=1;g.strokeStyle=on?'#fff':v.color;g.lineWidth=on?1.5:1;g.strokeRect(x0+.5,y+3.5,x1-x0-1,L-8);g.lineWidth=1;
   const bl=BLOBS.get(c.b);if(!bl){g.fillStyle='#a3a6b0';g.fillText('Audio not found',Math.max(x0,KW)+6,mid);return}
   const pps=bl.sr/256,xa=Math.max(Math.floor(x0),KW),xb=Math.min(Math.ceil(x1),W);g.fillStyle=v.color;
   for(let x=xa;x<xb;x++){const i0=Math.max(0,Math.floor((c.o+(bOf(x)-c.t)*s)*pps)),i1=Math.min(bl.pk.length,Math.max(i0+1,Math.ceil((c.o+(bOf(x+1)-c.t)*s)*pps)));let m=0;for(let i=i0;i<i1;i++)if(bl.pk[i]>m)m=bl.pk[i];const h=Math.max(.5,Math.min(1,m*1.4)*amp);g.fillRect(x,mid-h,1,h*2)}
   if(c.fi>0||c.fo>0||(c.g??1)!==1){g.strokeStyle='#fff';g.globalAlpha=.75;g.beginPath();const yb=y+L-5,yt=y+4;if(c.fi>0){g.moveTo(x0,yb);g.lineTo(xOf(c.t+c.fi/s),yt)}if(c.fo>0){g.moveTo(xOf(c.t+(c.l-c.fo)/s),yt);g.lineTo(x1,yb)}g.stroke();g.globalAlpha=1;if((c.g??1)!==1&&x1-x0>60){g.fillStyle='#fff';g.fillText(Math.round((c.g??1)*100)+'%',Math.max(x0,KW)+6,y+14)}}});
  if(VREC.on&&VREC.tr===v.id&&T.on&&A.ctx){const nb=beatAt(A.ctx.currentTime);if(nb>VREC.start){const x0=Math.max(KW,xOf(VREC.start));g.fillStyle='rgba(255,90,54,.28)';g.fillRect(x0,y+3,xOf(nb)-x0,L-7);g.fillStyle='#ff5a36';g.fillText('● Recording',x0+6,y+14)}}
  else if(j===S.vsel&&!v.clips.length){g.fillStyle='#7d808a';g.fillText('Press Shift+Enter (Record) and sing. Takes appear here.',KW+14,mid)}});
 g.fillStyle='#0f1014';g.fillRect(0,0,W,RH);if(S.loop.on||S.punch){g.fillStyle=S.punch?'rgba(255,90,54,.7)':'rgba(138,180,255,.5)';g.fillRect(xOf(S.loop.a),RH-7,(S.loop.b-S.loop.a)*R.ppb,7)}
 const every=R.ppb*S.sig<40?4:1;
 for(let bar=Math.max(0,Math.floor(R.x0/S.sig));bar*S.sig<=b1;bar++){if(bar%every)continue;const x=xOf(bar*S.sig);if(x<KW)continue;g.fillStyle='#a3a6b0';g.fillText(String(bar+1),x+4,RH-16);g.fillStyle='#465061';g.fillRect(x,RH-26,1,26)}
 rulerChords(W);rulerSecs(W);
 g.fillStyle='#0f1014';g.fillRect(0,RH,KW,H);S.vox.forEach((v,j)=>{const y=RH+j*L;g.fillStyle=v.color;g.fillRect(0,y+3,4,L-7);g.fillStyle=j===S.vsel?'#eeede8':'#7d808a';g.fillText('Vox'+(j+1),8,y+L/2)});
 const ph=T.on&&A.ctx?beatAt(A.ctx.currentTime):S.head;if(ph>=0){const x=xOf(ph);if(x>=KW){g.fillStyle='#ff5a36';g.fillRect(Math.round(x),0,2,H)}}}
function voxDown(e,x,y){const L=voxLanes(rollH),j=Math.floor((y-RH)/L),v=S.vox[j];if(!v)return;if(j!==S.vsel)voxSelect(j);if(x<KW)return;
 const s=spb(),b=bOf(x),c=[...v.clips].reverse().find(c=>b>=c.t&&b<=c.t+c.l/s);
 if(!c){if(R.vc){R.vc=null;voxClipUI()}drawRoll();return}
 if(e.button===2){pushUndo();v.clips.splice(v.clips.indexOf(c),1);R.vc=null;drawRoll();renderTracks();save();return}
 if(e.button!==0)return;cv.setPointerCapture(e.pointerId);R.vc=c;const x0=xOf(c.t),x1=xOf(c.t+c.l/s),edge=x1-x0>28?(x<x0+8?'L':x>x1-8?'R':''):'';
 R.drag={mode:'vclip',edge,c,bx:b,t:c.t,o:c.o,l:c.l,moved:false};voxClipUI();drawRoll()}
function voxMove(d,x,e){let db=bOf(x)-d.bx;if(R.snap&&!e.altKey)db=Math.round(db/R.grid)*R.grid;if(!d.moved&&Math.abs(db)>1e-6){pushUndo();d.moved=true}if(!d.moved)return;
 const s=spb(),c=d.c,bl=BLOBS.get(c.b),full=bl?bl.d.length/bl.sr:d.o+d.l;
 if(d.edge==='R')c.l=clamp(d.l+db*s,.05,full-d.o);
 else if(d.edge==='L'){const dt=clamp(db,Math.max(-d.o/s,-d.t),(d.l-.05)/s);c.t=d.t+dt;c.o=d.o+dt*s;c.l=d.l-dt*s}
 else c.t=Math.max(0,d.t+db);drawRoll()}
function voxDelClip(){const v=S.vox[S.vsel],i=v?v.clips.indexOf(R.vc):-1;if(i<0)return;pushUndo();v.clips.splice(i,1);R.vc=null;drawRoll();renderTracks();save()}

/* ---------- live playing ---------- */
const held=new Map(),downN=new Map();A.sus=new Map();let pedal=false;const lit=new Map();
function light(n,d){const c=(lit.get(n)||0)+d;if(c>0)lit.set(n,c);else lit.delete(n);const el=KEYEL[n];if(el)el.classList.toggle('on',c>0)}
function scaleSet(){const sc=SCALES[S.perf.scale];if(!sc)return null;const r=NAMES.indexOf(S.perf.root);return new Set(sc.map(x=>(x+r)%12))}
function expand(n){const ss=scaleSet();if(ss&&S.perf.snap==='on'){let k=0;while(!ss.has(((n-k)%12+12)%12)&&k<12)k++;n-=k}
 return CHORDS[S.perf.chord].map(x=>n+x).filter(x=>x>=0&&x<=127)}
/* name the chord under your fingers: exact shapes first, then the same shape with its fifth left out; the lowest note decides between equal answers */
const CHT=[['',[0,4,7]],['m',[0,3,7]],['dim',[0,3,6]],['aug',[0,4,8]],['sus2',[0,2,7]],['sus4',[0,5,7]],['7',[0,4,7,10]],['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['m7♭5',[0,3,6,10]],['dim7',[0,3,6,9]],['mMaj7',[0,3,7,11]],['6',[0,4,7,9]],['m6',[0,3,7,9]],['7sus4',[0,5,7,10]],['add9',[0,2,4,7]],['madd9',[0,2,3,7]],['9',[0,2,4,7,10]],['maj9',[0,2,4,7,11]],['m9',[0,2,3,7,10]],['6/9',[0,2,4,7,9]],['11',[0,2,4,5,7,10]],['13',[0,4,7,9,10]],['7♯9',[0,3,4,7,10]],['7♭9',[0,1,4,7,10]],['5',[0,7]]];
function chordFromNotes(ns){if(!ns.length)return'';const lo=Math.min(...ns),pcs=[...new Set(ns.map(n=>n%12))];if(pcs.length===1)return FLATS[lo%12];
 const key=a=>a.slice().sort((x,y)=>x-y).join(),bass=lo%12;let best=null;
 for(const pass of[0,1])for(const r of pcs){const iv=key(pcs.map(p=>(p-r+12)%12));for(const[q,t]of CHT){const tt=pass?t.filter(x=>x!==7):t;if(pass&&(tt.length===t.length||tt.length<3))continue;if(key(tt)!==iv)continue;const sc=(r===bass?2:0)-pass*3-t.length*.01;if(!best||sc>best.sc)best={sc,r,q}}}
 if(!best)return'';return FLATS[best.r]+best.q+(best.r===bass?'':'/'+FLATS[bass])}
let lchT=0;function liveChord(){cancelAnimationFrame(lchT);lchT=requestAnimationFrame(()=>{const ns=[];downN.forEach(d=>ns.push(...d.n));if(pedal)A.sus.forEach(o=>ns.push(o.n));$('#lchord').textContent=chordFromNotes(ns)})}
/* ---------- arranging: insert, duplicate or delete whole bars in every track at once ---------- */
function barRange(){return S.loop.on?[S.loop.a,S.loop.b]:(()=>{const a=Math.floor(Math.max(0,S.head)/S.sig)*S.sig;return[a,a+S.sig]})()}
function shiftFrom(p,dt){const mv=o=>{if(o.t!=null&&o.t>=p-1e-6)o.t=Math.max(0,o.t+dt)};S.tracks.forEach(t=>{t.notes.forEach(mv);(t.auto||[]).forEach(mv)});S.chords.forEach(mv);S.lyr.forEach(mv);S.secs.forEach(mv);S.vox.forEach(v=>v.clips.forEach(mv))}
/* a recording that runs across p becomes two clips, so its audio can move with the bars */
function clipCut(p){const s=spb();S.vox.forEach(v=>{const add=[];v.clips.forEach(c=>{if(c.t<p-1e-6&&c.t+c.l/s>p+1e-6){const d=(p-c.t)*s;add.push({...c,t:p,o:c.o+d,l:c.l-d,fi:0});c.l=d;c.fo=0}});v.clips.push(...add)})}
const barsTxt=(a,b)=>{const x=a/S.sig+1,y=b/S.sig;return y-x<1e-6?'bar '+x:'bars '+x+'–'+y};
function insertBar(){if(T.on)stop();const a=Math.floor(Math.max(0,S.head)/S.sig)*S.sig;pushUndo();clipCut(a);shiftFrom(a,S.sig);if(S.loop.a>=a){S.loop.a+=S.sig;S.loop.b+=S.sig}else if(S.loop.b>a)S.loop.b+=S.sig;
 renderAll();drawRoll();save();toast('Inserted an empty bar at bar '+(a/S.sig+1),true)}
function dupBars(r){if(T.on)stop();const[a,b]=Array.isArray(r)?r:barRange(),own=Array.isArray(r),L=b-a,inR=o=>o.t>=a-1e-6&&o.t<b-1e-6;pushUndo();clipCut(a);clipCut(b);autoPin(a,b);
 const cp=S.tracks.map(t=>t.notes.filter(inR).map(n=>({...n,d:Math.min(n.d,b-n.t),t:n.t+L}))),ca=S.tracks.map(t=>{const au=t.auto||[];if(!au.length)return[];const v=+autoVal(au,b).toFixed(3);au.push({t:b-1e-3,v});au.sort((p,q)=>p.t-q.t);return[...au.filter(p=>inR(p)&&p.t<b-2e-3).map(p=>({...p,t:p.t+L})),{t:b+L-1e-3,v}]}),ch=S.chords.filter(inR).map(c=>({...c,t:c.t+L})),ly=S.lyr.filter(l=>l.t!=null&&inR(l)).map(l=>({...l,t:l.t+L})),sc=S.secs.filter(inR).map(x=>({...x,t:x.t+L})),s=spb(),vc=S.vox.map(v=>v.clips.filter(c=>inR(c)&&c.t+c.l/s<=b+1e-6).map(c=>({...c,t:c.t+L})));
 shiftFrom(b,L);S.tracks.forEach((t,i)=>{if(ca[i].length){t.auto.push(...ca[i]);t.auto.sort((p,q)=>p.t-q.t)}t.notes.push(...cp[i]);if(t.notes.length>MAXN)t.notes.length=MAXN});S.chords.push(...ch);S.chords.sort((x,y)=>x.t-y.t);S.lyr.push(...ly);S.secs.push(...sc);S.secs.sort((x,y)=>x.t-y.t);S.lyr.sort((x,y)=>(x.t??1e9)-(y.t??1e9));S.vox.forEach((v,i)=>v.clips.push(...vc[i]));
 if(S.loop.on&&!own){S.loop.a=b;S.loop.b=b+L}renderAll();drawRoll();save();if(!own)toast('Repeated '+barsTxt(a,b)+(S.loop.on?'; the loop moved to the copy':''),true)}
function delBars(r){if(T.on)stop();const[a,b]=Array.isArray(r)?r:barRange(),own=Array.isArray(r),L=b-a,inR=o=>o.t>=a-1e-6&&o.t<b-1e-6;pushUndo();clipCut(a);clipCut(b);autoPin(a,b);
 S.tracks.forEach(t=>{if(t.auto){t.auto=t.auto.filter(p=>!inR(p));if(!t.auto.length)delete t.auto}t.notes=t.notes.filter(n=>!inR(n));t.notes.forEach(n=>{if(n.t<a&&n.t+n.d>a)n.d=Math.max(1/32,a-n.t)})});S.chords=S.chords.filter(c=>!inR(c));S.lyr=S.lyr.filter(l=>l.t==null||!inR(l));S.secs=S.secs.filter(x=>!inR(x));S.vox.forEach(v=>{v.clips=v.clips.filter(c=>!inR(c))});
 shiftFrom(b,-L);R.sel.clear();if(S.loop.on){S.loop.on=false}renderAll();drawRoll();save();if(!own)toast('Deleted '+barsTxt(a,b)+' and closed the gap',true)}
/* ---------- chords you type: one at a time on the ruler, or a whole chart ("C | G | Am | F") ---------- */
const CHQ=[['','maj'],['m','min'],['7','7'],['maj7','maj7'],['m7','m7'],['sus4','sus4'],['sus2','sus2'],['dim','dim'],['aug','aug'],['6','6'],['m6','m6'],['add9','add9'],['9','9'],['m7♭5','m7b5'],['dim7','dim7'],['7sus4','7sus4']];
const CHALIAS={'':'maj',maj:'maj',M:'maj',m:'min',min:'min','-':'min',mi:'min','7':'7',dom7:'7',maj7:'maj7',M7:'maj7',ma7:'maj7','Δ':'maj7','Δ7':'maj7',j7:'maj7',m7:'m7',min7:'m7','-7':'m7',mi7:'m7',sus:'sus4',sus4:'sus4',sus2:'sus2',dim:'dim','°':'dim',o:'dim',aug:'aug','+':'aug','#5':'aug','6':'6',m6:'m6',min6:'m6',add9:'add9',add2:'add9','9':'9',m7b5:'m7b5','ø':'m7b5','ø7':'m7b5',dim7:'dim7','°7':'dim7',o7:'dim7','7sus4':'7sus4','7sus':'7sus4',
 maj9:'maj7',M9:'maj7',m9:'m7',min9:'m7',m11:'m7','11':'7','13':'7','7b9':'7','7#9':'7','7#11':'7','7b5':'7',m13:'m7',maj13:'maj7','6/9':'6','69':'6','5':'maj'};
/* a chord name as people write it -> {r, q, bass, name} (or null); the name keeps the sharp or flat that was typed */
function chordParse(s){s=String(s||'').trim().replace(/♯/g,'#').replace(/♭/g,'b');const m=/^([A-Ga-g])([#b]?)([^/]*)(?:\/([A-Ga-g])([#b]?))?$/.exec(s);if(!m)return null;const L=m[1].toUpperCase();
 const q=CHALIAS[m[3]]??CHALIAS[m[3].toLowerCase()]??null;if(!q)return null;const r=exPc(L,m[2]),sp=a=>a==='#'?'♯':a==='b'?'♭':'';
 const bass=m[4]?exPc(m[4].toUpperCase(),m[5]):null;const keep=/^(m?(9|11|13)|maj(9|13)|M9|7[#b](5|9|11)|6\/9|69|5)$/.test(m[3]),suf=keep?m[3].replace(/b(?=\d)/g,'♭').replace(/#(?=\d)/g,'♯'):(QN[q]??'');
 return{r,q,bass,plays:keep?(QN[q]??''):null,name:L+sp(m[2])+suf+(m[4]?'/'+m[4].toUpperCase()+sp(m[5]):'')}}
const CHD={t:0,mode:'one'};
function chdKeyNames(){const r=NAMES.indexOf(S.perf.root),minor=/minor|Dorian/i.test(S.perf.scale);if(r<0)return CHCOM;if(flatKey(r,minor?'min':'maj'))return FLATS;return[2,9,4,11,6,1].includes(minor?(r+3)%12:r)?NAMES:CHCOM}
const CHCOM=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
function openChord(t,mode='one'){t=Math.max(0,Math.floor(t+1e-6));CHD.t=t;CHD.mode=mode;const ex=S.chords.find(c=>Math.abs(c.t-t)<1e-6),bar=Math.floor(t/S.sig)+1,beat=t%S.sig+1;
 $('#chdh').textContent=mode==='chart'?'Chords from bar '+bar:'Chord at bar '+bar+(beat>1?', beat '+beat:'');$('#chdn').value=ex?ex.n:'';$('#chddel').hidden=!ex;
 const fk=chdKeyNames(),r=NAMES.indexOf(S.perf.root),minor=/minor|Dorian/i.test(S.perf.scale);
 $('#chdkey').innerHTML=r>=0&&S.perf.scale!=='Off'?'<span>In '+fk[r]+(minor?' minor':' major')+'</span>'+(minor?[[0,'m'],[2,'dim'],[3,''],[5,'m'],[7,''],[8,''],[10,'']]:[[0,''],[2,'m'],[4,'m'],[5,''],[7,''],[9,'m'],[11,'dim']]).map(([o,q])=>{const n=fk[(r+o)%12]+q;return`<button type="button" class="sb" data-cn="${esc(n)}">${esc(n)}</button>`}).join(''):'';
 $('#chdroots').innerHTML=fk.map(n=>`<button type="button" class="sb" data-cr="${esc(n)}">${esc(n)}</button>`).join('');$('#chdq').innerHTML=CHQ.map(([d,q])=>`<button type="button" class="sb" data-cq="${esc(d)}">${d||'major'}</button>`).join('');
 if(mode==='chart'){const L=S.sig,ch=S.chords.filter(c=>c.t>=t-1e-6).sort((a,b)=>a.t-b.t),bars=[];for(const c of ch){const b=Math.floor((c.t-t)/L+1e-6);if(b>=16)break;(bars[b]=bars[b]||[]).push(c.n)}
  $('#chdc').value=bars.length?Array.from(bars,x=>x?x.join(' '):'%').join(' | '):''}
 chdUI();document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dchd').showModal();(mode==='chart'?$('#chdc'):$('#chdn')).focus();(mode==='one'?$('#chdn'):$('#chdc')).select()}
function chdUI(){document.querySelectorAll('#dchd [data-cm]').forEach(b=>{const on=b.dataset.cm===CHD.mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#chdone').hidden=CHD.mode!=='one';$('#chdchart').hidden=CHD.mode!=='chart';
 const bar=Math.floor(CHD.t/S.sig)+1;$('#chdh').textContent=CHD.mode==='chart'?'Chords from bar '+bar:'Chord at bar '+bar+(CHD.t%S.sig?', beat '+(CHD.t%S.sig+1):'');
 if(CHD.mode==='one'){const v=$('#chdn').value.trim(),c=chordParse(v);$('#chdi').textContent=!v?'Type a chord, or build one with the buttons.':c?c.name+(c.plays!=null?' (the band plays it as '+c.name.match(/^[A-G][♯♭]?/)[0]+c.plays+')':'')+': '+[...new Set(QIV[c.q].map(x=>NAMES[(c.r+x)%12]))].join(' ')+(c.bass!=null?', with '+NAMES[c.bass]+' in the bass':''):'Keystage does not know that chord. Try a name like Am7, F♯m, B♭maj7 or G/B.';$('#chdi').classList.toggle('bad',!!v&&!c)}
 else{const r=chdChart($('#chdc').value);$('#chdci').textContent=r.bad.length?'Not chords: '+r.bad.slice(0,4).join(', '):r.bars.length?`${r.bars.length} bar${r.bars.length>1?'s':''}, bars ${bar}–${bar+r.bars.length-1}. The chords already there are replaced.`:'Bars separated by |, two chords in one bar separated by a space. % repeats the bar before.';$('#chdci').classList.toggle('bad',r.bad.length>0)}}
function chdChart(txt){const bars=[],bad=[];let prev=null;for(const raw of String(txt).replace(/\n/g,'|').split('|')){const toks=raw.trim().split(/\s+/).filter(Boolean);if(!toks.length)continue;
  if(toks.length===1&&toks[0]==='%'){if(prev)bars.push(prev);continue}const cs=toks.map(x=>{const c=chordParse(x);if(!c)bad.push(x);return c});if(cs.every(Boolean)){bars.push(cs);prev=cs}}return{bars:bars.slice(0,512),bad}}
function chdHear(c){if(!c)return;const v=gVoice(QPC(c.q),c.r,null,60);earNotes([...(c.bass!=null?[[36+c.bass+(c.bass<4?12:0),0,1.4]]:[]),...v.map((n,i)=>[n,i*.03,1.4])])}
$('#dchd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const inp=$('#chdn');
 if(b.dataset.cm){CHD.mode=b.dataset.cm;if(CHD.mode==='chart'&&!$('#chdc').value&&inp.value)$('#chdc').value=inp.value;chdUI();(CHD.mode==='chart'?$('#chdc'):inp).focus();return}
 if(b.dataset.cn!=null){inp.value=b.dataset.cn;chdUI();chdHear(chordParse(inp.value));return}
 if(b.dataset.cr!=null){const c=chordParse(inp.value),suf=c?(QN[c.q]??''):'';inp.value=b.dataset.cr+suf;chdUI();chdHear(chordParse(inp.value));return}
 if(b.dataset.cq!=null){const c=chordParse(inp.value),root=c?c.name.match(/^[A-G][♯♭]?/)[0]:chdKeyNames()[Math.max(0,NAMES.indexOf(S.perf.root))];inp.value=root+b.dataset.cq;chdUI();chdHear(chordParse(inp.value));return}});
$('#chdn').addEventListener('input',chdUI);$('#chdc').addEventListener('input',chdUI);$('#chdplay').onclick=()=>{if(CHD.mode==='one')return chdHear(chordParse($('#chdn').value));const L=[];let x=0;for(const bar of chdChart($('#chdc').value).bars.slice(0,8))for(const c of bar){const d=1.2/bar.length;gVoice(QPC(c.q),c.r,null,60).forEach(n=>L.push([n,x,d*.95]));L.push([36+c.r,x,d*.95]);x+=d}if(L.length)earNotes(L)};
$('#chddel').onclick=()=>{const t=CHD.t;if(!S.chords.some(c=>Math.abs(c.t-t)<1e-6))return;pushUndo();S.chords=S.chords.filter(c=>Math.abs(c.t-t)>=1e-6);$('#dchd').close();drawRoll();save();toast('Chord removed',true)};
$('#chdf').addEventListener('submit',e=>{e.preventDefault();const t=CHD.t;
 if(CHD.mode==='one'){const c=chordParse($('#chdn').value);if(!c){chdUI();return $('#chdn').focus()}pushUndo();S.chords=S.chords.filter(x=>Math.abs(x.t-t)>=1e-6);S.chords.push({t,n:c.name});S.chords.sort((a,b)=>a.t-b.t);$('#dchd').close();drawRoll();save();toast(c.name+' at bar '+(Math.floor(t/S.sig)+1),true);return}
 const r=chdChart($('#chdc').value);if(r.bad.length||!r.bars.length){chdUI();return $('#chdc').focus()}const a=Math.floor(t/S.sig)*S.sig,b=a+r.bars.length*S.sig;pushUndo();
 S.chords=S.chords.filter(x=>x.t<a-1e-6||x.t>=b-1e-6);r.bars.forEach((bar,i)=>bar.forEach((c,j)=>S.chords.push({t:a+i*S.sig+j*S.sig/bar.length,n:c.name})));S.chords.sort((x,y)=>x.t-y.t);
 $('#dchd').close();drawRoll();save();toast(`Chords written into ${barsTxt(a,b)}. Track → Make a band from the chords plays them.`,true)});
/* ---------- arranging by section: repeat, move or delete a whole section with everything in it ---------- */
function secHere(){if(!S.secs.length){toast('There are no sections yet: click the ruler above the notes to add one');return -1}let i=-1;S.secs.forEach((x,j)=>{if(x.t<=S.head+1e-6)i=j});if(i<0)i=0;return i}
function secDup(i=secHere()){if(i<0)return;const r=secRange(i),n=S.secs[i].n;dupBars(r);toast(`Repeated “${n}” (${barsTxt(r[0],r[1])}); the copy follows it`,true)}
function secDel(i=secHere()){if(i<0)return;const r=secRange(i),n=S.secs[i].n;delBars(r);toast(`Deleted “${n}” and its music (${barsTxt(r[0],r[1])})`,true)}
function secMove(dir,i=secHere()){if(i<0)return;const j=i+dir;if(j<0||j>=S.secs.length)return toast(dir<0?'That is already the first section':'That is already the last section');
 if(T.on)stop();const e=Math.min(i,j),[a0,a1]=secRange(e),[,b1]=secRange(e+1),LA=a1-a0,LB=b1-a1,nm=S.secs[i].n;pushUndo();[a0,a1,b1].forEach(clipCut);autoPin(a0,a1);autoPin(a1-1e-3,b1-1e-3);autoPin(b1,b1);
 const inA=o=>o.t>=a0-1e-6&&o.t<a1-1e-6,inB=o=>o.t>=a1-1e-6&&o.t<b1-1e-6,mv=o=>{if(o.t==null)return;if(inA(o))o.t+=LB;else if(inB(o))o.t-=LA};
 S.tracks.forEach(t=>{t.notes.forEach(n=>{if(n.t<a0-1e-6&&n.t+n.d>a0)n.d=Math.max(1/32,a0-n.t);else if(inA(n))n.d=Math.min(n.d,a1-n.t);else if(inB(n))n.d=Math.min(n.d,b1-n.t)});t.notes.forEach(mv);(t.auto||[]).forEach(mv);if(t.auto)t.auto.sort((p,q)=>p.t-q.t);t.notes.sort((p,q)=>p.t-q.t)});
 S.chords.forEach(mv);S.lyr.forEach(mv);S.secs.forEach(mv);S.vox.forEach(v=>v.clips.forEach(mv));S.chords.sort((x,y)=>x.t-y.t);S.secs.sort((x,y)=>x.t-y.t);S.lyr.sort((x,y)=>(x.t??1e9)-(y.t??1e9));
 if(S.loop.on&&Math.abs(S.loop.a-(i<j?a0:a1))<1e-6&&Math.abs(S.loop.b-(i<j?a1:b1))<1e-6){S.loop.a=i<j?a0+LB:a0;S.loop.b=S.loop.a+(i<j?LA:LB)}
 S.head=i<j?a0+LB:a0;R.sel.clear();renderAll();drawRoll();save();secUI();toast(`Moved “${nm}” ${dir<0?'earlier':'later'}; it now starts at bar ${Math.round(S.head/S.sig)+1}`,true)}
/* ---------- chord pads: the chords of a key under eight big buttons, voiced smoothly one to the next ---------- */
const CPK='keystage-cpads',CP={on:false,r:0,m:0,s7:false,prev:null,held:new Map()};try{const v=JSON.parse(localStorage.getItem(CPK)||'{}');if(isObj(v)){CP.on=v.on===true;CP.s7=v.s7===true;if(v.r>=0&&v.r<12)CP.r=v.r|0;CP.m=v.m?1:0}}catch{}
const CPQ={maj:['',[0,4,7],'maj7',[0,4,7,11]],min:['m',[0,3,7],'m7',[0,3,7,10]],dim:['dim',[0,3,6],'m7♭5',[0,3,6,10]],dom:['',[0,4,7],'7',[0,4,7,10]]};
const CPS=[[[0,'maj','I'],[2,'min','ii'],[4,'min','iii'],[5,'maj','IV'],[7,'dom','V'],[9,'min','vi'],[11,'dim','vii°'],[10,'maj','♭VII']],
 [[0,'min','i'],[2,'dim','ii°'],[3,'maj','♭III'],[5,'min','iv'],[7,'min','v'],[7,'dom','V'],[8,'maj','♭VI'],[10,'maj','♭VII']]];
const cpSave=()=>{try{localStorage.setItem(CPK,JSON.stringify({on:CP.on,r:CP.r,m:CP.m,s7:CP.s7}))}catch{}};
function cpChord(i){const[d,q,rn]=CPS[CP.m][i],r=(CP.r+d)%12,Q=CPQ[q],nm=(flatKey(CP.r,CP.m?'min':'maj')?FLATS:NAMES)[r]+(CP.s7?Q[2]:Q[0]),iv=CP.s7?Q[3]:Q[1];return{r,nm,iv,rn:q==='dom'&&!CP.s7&&CP.m===0?'V':rn}}
function cpRender(){$('#cpads').hidden=!CP.on;$('#cpb').classList.toggle('on',CP.on);$('#cpb').setAttribute('aria-pressed',CP.on);if(!CP.on)return;
 const sel=$('#cpr');if(!sel.options.length)sel.innerHTML=NAMES.map((n,i)=>`<option value="${i}">${n}</option>`).join('');sel.value=CP.r;$('#cpm').value=CP.m;$('#cp7').checked=CP.s7;
 $('#cpg').innerHTML=CPS[CP.m].map((_,i)=>{const c=cpChord(i);return`<button class="cpad${i===0?' home':''}" data-i="${i}"><b>${esc(c.nm)}</b><small>${esc(c.rn)}</small></button>`}).join('')}
function cpDown(i,el){if(CP.held.has(i))return;const c=cpChord(i),v=gVoice(c.iv,c.r,CP.prev,60);CP.prev=v;const ns=[...v,(c.r<5?48:36)+c.r],vel=S.vel/127;ns.forEach((n,k)=>press('cp'+i+':'+k,n,vel,true));CP.held.set(i,ns.length);el?.classList.add('on')}
function cpUp(i){const k=CP.held.get(i);if(k==null)return;CP.held.delete(i);for(let j=0;j<k;j++)release('cp'+i+':'+j);$('#cpg').querySelector(`[data-i="${i}"]`)?.classList.remove('on')}
$('#cpg').addEventListener('pointerdown',e=>{const b=e.target.closest('.cpad');if(!b||e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);cpDown(+b.dataset.i,b)});
$('#cpg').addEventListener('pointerup',e=>{const b=e.target.closest('.cpad');if(b)cpUp(+b.dataset.i)});$('#cpg').addEventListener('pointercancel',e=>{const b=e.target.closest('.cpad');if(b)cpUp(+b.dataset.i)});
$('#cpb').onclick=e=>{e.currentTarget.blur();CP.on=!CP.on;if(CP.on&&!localStorage.getItem(CPK)){const ri=NAMES.indexOf(S.perf.root);if(ri>=0&&S.perf.scale!=='Off'){CP.r=ri;CP.m=/minor|Dorian|Blues/i.test(S.perf.scale)?1:0}}cpSave();cpRender()};
$('#cpr').onchange=e=>{CP.r=+e.target.value;CP.prev=null;cpSave();cpRender()};$('#cpm').onchange=e=>{CP.m=+e.target.value;CP.prev=null;cpSave();cpRender()};$('#cp7').onchange=e=>{CP.s7=e.target.checked;cpSave();cpRender()};
setTimeout(cpRender);
/* ---------- capture: Keystage keeps what you play, so a good idea can become a track after the fact ---------- */
const CAP={ev:[],open:new Map()};
function capOn(id,get,vel){if(!A.ctx||(T.on&&T.rec))return;queueMicrotask(()=>{const ns=get();if(!ns.length)return;const now=A.ctx.currentTime,b=T.on?beatAt(now):null,list=ns.map(n=>({n,v:vel,t0:now,t1:null,b0:b,b1:null}));CAP.ev.push(...list);CAP.open.set(id,list);if(CAP.ev.length>6000)CAP.ev.splice(0,CAP.ev.length-5000)})}
function capOff(id){const l=CAP.open.get(id);if(!l||!A.ctx)return;CAP.open.delete(id);const now=A.ctx.currentTime;l.forEach(e=>{e.t1=now;e.b1=T.on&&e.b0!=null?beatAt(now):null})}
function capture(){if(!A.ctx||!CAP.ev.length)return toast('Play something first: Capture turns what you just played into a track');if(S.tracks.length>=MAXTR)return toast('A song can have up to '+MAXTR+' tracks');
 const now=A.ctx.currentTime,ev=CAP.ev;let i=ev.length-1;while(i>0&&ev[i].t0-ev[i-1].t0<6&&now-ev[i-1].t0<600)i--;const ph=ev.slice(i).map(e=>({...e,t1:e.t1??now,b1:e.b1??(T.on&&e.b0!=null?beatAt(now):null)}));
 const sync=ph.every(e=>e.b0!=null&&e.b1!=null&&e.b0>=0),s=spb();let notes;
 if(sync)notes=ph.map(e=>({t:Math.max(0,e.b0),n:e.n,v:e.v,d:Math.max(1/32,e.b1-e.b0)}));
 else{const t0=ph[0].t0,base=Math.floor(Math.max(0,S.head)/S.sig)*S.sig;notes=ph.map(e=>({t:base+(e.t0-t0)/s,n:e.n,v:e.v,d:Math.max(1/32,(e.t1-e.t0)/s)}))}
 notes=notes.filter(n=>n.n>=0&&n.n<=127).slice(0,MAXN);if(!notes.length)return;pushUndo();const src=cur(),tr=mkTrack(cleanPatch(structuredClone(src&&src.patch&&!src.pseudo?src.patch:fpatch('Concert Grand'))),'Captured');
 tr.notes=notes;S.tracks.push(tr);S.sel=S.tracks.length-1;S.vsel=-1;applyBus(tr);CAP.ev=[];CAP.open.clear();renderAll();R.x0=Math.max(0,notes[0].t-1);drawRoll();save();
 toast(`Captured ${notes.length} note${notes.length>1?'s':''} onto a new track`+(sync?'':' at '+Math.round(S.bpm)+' BPM. Change the tempo first if it should be different.'),true)}
function press(id,n,vel,raw){audio();if(held.has(id))return;liveChord();if($('#dear').open)earHear(raw?n:n+S.perf.trans);if($('#dread').open)readHear(raw?n:n+S.perf.trans);PS.last=Date.now();if(!raw)n+=S.perf.trans;const tr=cur();if(!tr)return;if(LS.on)lsDown(id,n);
 const sm=S.perf.split,o2=12*S.perf.sp2o;
 if(sm==='split'&&n<splitAt()){held.set(id,{list:[liveOn(L2(),clamp(n+o2,0,127),vel,n)]});downN.set(id,{n:[n],left:true});bandHear();return}
 capOn(id,()=>downN.get(id)?.n||[],vel);
 const notes=expand(n);downN.set(id,{n:notes,left:false});const lay=sm==='layer'?notes.map(m=>liveOn(L2(),clamp(m+o2,0,127),vel,null)):[];
 if(S.perf.arp!=='Off'){notes.forEach(m=>{ARP.notes.push({id,n:m,vel,seq:ARP.seq++});light(m,1)});held.set(id,{arp:notes,list:lay});if(!ARP.on)arpStart();bandHear();return}
 held.set(id,{list:notes.map(m=>liveOn(tr,m,vel)).concat(lay)});bandHear();if(STEP.on)stepDown(tr,notes,vel)}
/* lt: the key to light (null for none); a sound-only part records into its own track */
function liveOn(tr,m,vel,lt=m){const now=A.ctx.currentTime,k=tr.id+':'+m,prev=A.sus.get(k);if(prev){prev.voice.stop(now);recEnd(prev);A.sus.delete(k)}
 const voice=startVoice(tr,m,vel,now);wheelOn(voice);if(lt!=null)light(lt,1);const rt=tr.pseudo?(T.on&&T.rec?tr.recTrack():null):tr;return{tr,n:m,lt,voice,rec:rt?recBegin(rt,m,vel):null}}
function release(id){const h=held.get(id);if(!h)return;held.delete(id);downN.delete(id);liveChord();capOff(id);if(LS.on)lsUp(id);if(STEP.on&&!held.size)stepUp();
 if(h.arp){h.arp.forEach(m=>light(m,-1));ARP.notes=ARP.notes.filter(x=>x.id!==id)}
 h.list.forEach(o=>{if(o.lt!=null)light(o.lt,-1);if(pedal){const k=o.tr.id+':'+o.n,p=A.sus.get(k);if(p&&p!==o){p.voice.stop(A.ctx.currentTime);recEnd(p)}A.sus.set(k,o);return}o.voice.stop(A.ctx.currentTime);recEnd(o)})}
function setPedal(on){pedal=on;if(MO.dev){const mc=moLive();if(mc>=0)moSend([0xB0|mc,64,on?127:0])}liveChord();$('#susl').classList.toggle('on',on);if(!on&&A.ctx){const now=A.ctx.currentTime;A.sus.forEach(o=>{o.voice.stop(now);recEnd(o)});A.sus.clear()}}
/* step input: with the transport stopped, each note or chord played is written at the playhead, which then moves on by the grid */
const STEP={on:false,open:null,hist:[]};
const stepLen=()=>R.grid||.25;
function stepToggle(on=!STEP.on){if(on&&(LS.on||cur()?.pseudo))return;STEP.on=on;STEP.open=null;STEP.hist=[];if(on&&T.on)stop();$('#stepb').classList.toggle('on',on);$('#stepb').setAttribute('aria-pressed',on);drawRoll();
 toast(on?'Step input: play a note or a chord and it is written at the playhead, which moves on by the grid. → adds a rest, Backspace takes back the last step.':'Step input off')}
function stepDown(tr,notes,vel){if(T.on||LS.on||tr.pseudo||tr!==cur())return;if(!STEP.open){pushUndo();STEP.open={t:Math.max(0,snapB(S.head,Math.round)),tr,list:[]}}
 const o=STEP.open,d=stepLen();for(const m of notes){if(o.list.some(x=>x.n===m))continue;const nn={t:o.t,n:m,v:vel,d};tr.notes.push(nn);o.list.push(nn)}drawRoll()}
function stepUp(){const o=STEP.open;if(!o)return;STEP.open=null;STEP.hist.push({t:o.t,tr:o.tr,list:o.list});if(STEP.hist.length>200)STEP.hist.shift();stepMove(o.t+stepLen());renderTracks();save()}
function stepMove(b){S.head=Math.max(0,b);updPos(S.head);const vis=(rollW-KW)/R.ppb;if(S.head<R.x0||S.head>R.x0+vis-1)R.x0=Math.max(0,S.head-Math.min(2,vis/4));drawRoll()}
function stepBack(){if(STEP.open)return;const h=STEP.hist.pop(),d=stepLen();if(!h){stepMove(S.head-d);return}pushUndo();h.tr.notes=h.tr.notes.filter(n=>!h.list.includes(n));stepMove(h.t);renderTracks();save()}
/* arpeggiator */
const ARP={notes:[],seq:0,on:false,next:0,i:0,timer:null};
function arpStart(){ARP.on=true;ARP.i=0;const now=A.ctx.currentTime,rate=ARPR[S.perf.arpR];ARP.next=now+.01;
 if(T.on){const b=beatAt(now),nb=Math.ceil(b/rate-1e-6)*rate;ARP.next=Math.max(now+.005,timeAt(nb))}ARP.timer=setInterval(arpTick,20);arpTick()}
function arpTick(){if(!ARP.notes.length||S.perf.arp==='Off'){clearInterval(ARP.timer);ARP.on=false;return}
 const ctx=A.ctx,tr=cur(),step=ARPR[S.perf.arpR]*tspb();if(ARP.next<ctx.currentTime-.05)ARP.next=ctx.currentTime;
 while(ARP.next<ctx.currentTime+.1){let pool=[...ARP.notes];const mode=S.perf.arp;if(mode!=='As played')pool.sort((a,b)=>a.n-b.n);else pool.sort((a,b)=>a.seq-b.seq);
  let seq=[];for(let o=0;o<S.perf.arpO;o++)pool.forEach(x=>seq.push({n:x.n+12*o,vel:x.vel}));if(mode==='Down')seq.reverse();
  if(mode==='Up and down'&&seq.length>2)seq=seq.concat(seq.slice(1,-1).reverse());
  const x=mode==='Random'?seq[Math.floor(Math.random()*seq.length)]:seq[ARP.i%seq.length];ARP.i++;
  if(x&&x.n<=127){const v=startVoice(tr,x.n,x.vel,ARP.next),dur=step*S.perf.arpG;v.stop(ARP.next+dur);
   if(T.on&&T.rec&&tr){const b=beatAt(ARP.next);if(b>=T.recStart-.01&&!(T.punch&&b>=T.punch.b))addRec(tr,{t:b,n:x.n,v:x.vel,d:ARPR[S.perf.arpR]*S.perf.arpG})}}
  ARP.next+=step}}

/* ---------- transport ---------- */
const T={on:false,rec:false,anchors:[],pos:0,time:0,timer:null,autoT:0,recStart:0,songEnd:0,sched:[],recOpen:new Set(),wraps:[]};
const spb=()=>60/S.bpm;
/* practice speed: the transport runs slower or faster than the song's tempo; recordings are time-stretched (pitch kept) and cached */
const SPD={r:1,want:1,cache:new Map(),busy:false},SPDS=[.5,.6,.7,.75,.8,.85,.9,.95,1,1.1,1.25];
const tspb=()=>LS.on?spb():spb()/SPD.r;
function spdBuf(id){if(SPD.r===1||LS.on)return null;const k=id+'@'+SPD.r;return SPD.cache.get(k)||null}
/* stretch the recordings that have no copy at speed w yet; false if the wanted speed changed meanwhile */
async function spdFill(w,say){const ids=[...new Set(S.vox.flatMap(v=>v.clips.map(c=>c.b)))].filter(id=>BLOBS.has(id)&&!SPD.cache.has(id+'@'+w));if(!ids.length)return true;
 const own=!SPD.busy;if(own)SPD.busy=true;try{if(say){toast('Preparing the recordings at '+Math.round(w*100)+'%…');await anYield()}
 for(const id of ids){const bl=BLOBS.get(id);if(!bl)continue;const d=bl.d.length/bl.sr,y=warpAudio(bl.d,bl.sr,[0,d],[0,d/w]),ab=new AudioBuffer({length:Math.max(1,y.length),numberOfChannels:1,sampleRate:bl.sr});ab.copyToChannel(y,0);SPD.cache.set(id+'@'+w,ab);await anYield();if(SPD.want!==w)return false}
 return true}finally{if(own)SPD.busy=false}}
async function setSpeed(r){r=SPDS.includes(+r)?+r:1;if(LS.on)return toast('Lessons have their own speed: use the tempo in the lesson');if(T.rec)return toast('Stop recording before changing the speed');SPD.want=r;if(SPD.busy)return;SPD.busy=true;
 try{while(SPD.r!==SPD.want){const w=SPD.want;if(w!==1&&!await spdFill(w,true))continue;if(SPD.want!==w)continue;
  for(const k of [...SPD.cache.keys()])if(!k.endsWith('@'+w))SPD.cache.delete(k);
  const was=T.on&&!T.rec;let b=0;if(was){b=beatAt(recNow());stop()}SPD.r=w;spdUI();
  if(was){S.head=Math.max(0,b);play(false)}toast(w===1?'Normal speed':'Practice speed '+Math.round(w*100)+'%: the song plays at '+Math.round(S.bpm*w)+' BPM, recordings keep their pitch')}}
 catch(e){console.error(e);toast('Could not change the speed: '+errMsg(e))}finally{SPD.busy=false}}
/* speed trainer: the loop starts slow and speeds up every few passes, exactly at the loop point, up to the speed you choose */
const SPT={on:false,plan:[],i:0,every:2,pass:0,K:'keystage-speedtrain'};
function sptWrap(){if(!SPT.on)return;SPT.pass++;if(SPT.pass%SPT.every||SPT.i>=SPT.plan.length-1)return;SPT.i++;const r=SPT.plan[SPT.i];SPD.r=SPD.want=r;
 const ms=Math.max(0,(T.time-A.ctx.currentTime)*1000);setTimeout(()=>{if(!SPT.on&&SPT.i<SPT.plan.length-1)return;spdUI();toast(SPT.i===SPT.plan.length-1?`${Math.round(r*100)}%: you made it to the top speed. It stays here now.`:`Faster: ${Math.round(r*100)}% (${Math.round(S.bpm*r)} BPM)`)},ms)}
function openSpt(){if(LS.on)return toast('Lessons have their own speed: use the tempo in the lesson');let o={};try{o=JSON.parse(localStorage.getItem(SPT.K)||'{}')||{}}catch{}
 const pct=r=>Math.round(r*100)+'%';$('#sptfrom').innerHTML=SPDS.filter(r=>r<1).map(r=>`<option value="${r}">${pct(r)}</option>`).join('');$('#sptto').innerHTML=SPDS.filter(r=>r>=.75).map(r=>`<option value="${r}">${pct(r)}${r===1?' (the real tempo)':''}</option>`).join('');
 $('#sptfrom').value=String(SPDS.includes(o.from)&&o.from<1?o.from:.7);$('#sptto').value=String(SPDS.includes(o.to)?o.to:1);$('#sptev').value=String([1,2,3,4].includes(o.every)?o.every:2);
 const[a,b]=S.loop.on?[S.loop.a,S.loop.b]:S.secs.length&&secHereQ()>=0?secRange(secHereQ()):[S.loop.a,S.loop.b];$('#sptrng').textContent=barsTxt(a,b);$('#dspt').dataset.a=a;$('#dspt').dataset.b=b;sptPlanUI();
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dspt').showModal()}
const secHereQ=()=>{let i=-1;S.secs.forEach((x,j)=>{if(x.t<=S.head+1e-6)i=j});return i};
function sptPlan(){const f=+$('#sptfrom').value,t=+$('#sptto').value;return SPDS.filter(r=>r>=f-1e-9&&r<=t+1e-9)}
function sptPlanUI(){const p=sptPlan(),ev=+$('#sptev').value;$('#sptsum').textContent=p.length<2?'Pick a top speed above the starting speed.':`${p.map(r=>Math.round(r*100)+'%').join(' → ')}: ${(p.length-1)*ev} passes to reach the top, then it stays there.`}
['#sptfrom','#sptto','#sptev'].forEach(s=>$(s).onchange=sptPlanUI);
$('#sptform').addEventListener('submit',async e=>{e.preventDefault();const plan=sptPlan();if(plan.length<2)return;const every=+$('#sptev').value;
 try{localStorage.setItem(SPT.K,JSON.stringify({from:plan[0],to:plan[plan.length-1],every}))}catch{}$('#dspt').close();if(T.rec)return toast('Stop recording first');if(T.on)stop();
 const a=+$('#dspt').dataset.a,b=+$('#dspt').dataset.b;if(!(b>a))return;
 /* stretch the recordings for every speed first, so the speed-ups are seamless */
 const was=SPD.want;for(const r of plan)if(r!==1){SPD.want=r;if(!await spdFill(r,true)){SPD.want=was;return}}
 S.loop={on:true,a,b};S.head=a;SPD.r=SPD.want=plan[0];SPT.plan=plan;SPT.i=0;SPT.every=every;SPT.pass=0;SPT.on=true;spdUI();ui();
 toast(`Speed trainer: ${barsTxt(a,b)} at ${Math.round(plan[0]*100)}%, faster every ${every===1?'pass':every+' passes'}. Press Stop to end.`);play(false)});
function spdStep(k){const i=SPDS.indexOf(SPD.want);setSpeed(SPDS[clamp((i<0?SPDS.indexOf(1):i)+k,0,SPDS.length-1)])}
function spdUI(){const t=$('#spdt');if(t){t.hidden=SPD.r===1;t.textContent=Math.round(SPD.r*100)+'%'}}
function anchor(time,beat){T.anchors.push({time,beat,spb:tspb()});if(T.anchors.length>16)T.anchors.splice(0,T.anchors.length-16)}
function beatAt(t){let a=T.anchors[0];if(!a)return S.head;for(const x of T.anchors)if(x.time<=t)a=x;return a.beat+(t-a.time)/a.spb}
function timeAt(b){const a=T.anchors[T.anchors.length-1];return a.time+(b-a.beat)*a.spb}
/* what the player hears lags the clock by the output latency, so recorded notes are placed where they were heard */
const recNow=()=>{const c=A.ctx;return c.currentTime-Math.min(.25,(c.outputLatency||0)+(c.baseLatency||0))};
function applyWraps(t){while(T.wraps.length&&T.wraps[0].time<=t){const w=T.wraps.shift();T.recOpen.forEach(o=>{finishRec(o,w.b);o.t=w.a})}}
function songEnd(){let e=0;S.tracks.forEach(t=>t.notes.forEach(n=>e=Math.max(e,n.t+n.d)));S.vox.forEach(v=>v.clips.forEach(c=>e=Math.max(e,c.t+c.l/spb())));return Math.ceil(e/S.sig-1e-6)*S.sig}
function play(count){const ctx=audio();if(T.on)return;let st=S.head;
 if(lpOn()&&(st<S.loop.a-1e-9||st>=S.loop.b)){S.loop.on=false;toast('Loop turned off, because you started outside it')}
 clearTimeout(T.autoT);T.on=true;T.recStart=T.punch?T.punch.a:st;T.pos=count?st-S.sig:st;T.time=ctx.currentTime+.08;T.anchors=[];anchor(T.time,T.pos);T.songEnd=songEnd();T.sched=[];T.wraps=[];T.vfresh=true;
 moClockStart(T.time,T.pos);T.timer=setInterval(tick,25);tick();singStart();ui()}
/* punch in/out: with Punch on, a take starts a bar before the loop markers, records only between them and stops a bar after */
const lpOn=()=>S.loop.on&&!T.punch;
function punchPlay(){const a=S.loop.a,b=S.loop.b;T.punch={a,b};S.head=a-S.sig;play(false);S.head=a}
function stop(natural){if(SPT.on){SPT.on=false;const r=SPD.r;if(r!==1)for(const k of [...SPD.cache.keys()])if(!k.endsWith('@'+r))SPD.cache.delete(k);toast(`Speed trainer stopped at ${Math.round(r*100)}% after ${SPT.pass} pass${SPT.pass===1?'':'es'}. Alt+↑ and Alt+↓ still change the speed.`)}if(!T.on){S.head=S.loop.on?S.loop.a:0;drawRoll();updPos(S.head);return}if(VREC.on)voxFinish();const ctx=A.ctx,now=ctx.currentTime;clearInterval(T.timer);clearTimeout(T.autoT);
 const rn=recNow();applyWraps(rn);const b=beatAt(rn);T.recOpen.forEach(o=>finishRec(o,b));T.recOpen.clear();T.wraps=[];A.sus.forEach(o=>{o.rec=null});
 moClockStop();singStop();setTimeout(applyAuto,0);if(natural!==true)T.sched.forEach(v=>{if(v.end>now)v.kill(now)});T.sched=[];T.on=false;S.tracks.forEach(t=>t.notes.forEach(n=>{if(n._skip)delete n._skip}));
 if(T.rec){T.rec=false;T.vox=false;pushed=false;}T.punch=null;S.head=T.recStart;ui();drawRoll();renderTracks();updPos(S.head);save()}
function tick(){const ctx=A.ctx,hz=ctx.currentTime+.15;applyWraps(recNow());
 if(lpOn()&&T.pos>=S.loop.b-1e-9){T.wraps.push({time:T.time,a:S.loop.a,b:T.pos});T.pos=S.loop.a;sptWrap();anchor(T.time,T.pos);T.vfresh=true}
 const pe=T.punch?T.punch.b+S.sig:Infinity;
 /* a gap smaller than a microsecond would add nothing to the position (float precision) and never close */
 while(hz-T.time>1e-6){let end=Math.min(T.pos+(hz-T.time)/tspb(),pe),wrap=false;
  if(lpOn()&&T.pos<S.loop.b&&end>=S.loop.b&&T.pos>=S.loop.a-S.sig-1e-6){end=S.loop.b;wrap=true}
  schedule(T.pos,end);T.time+=(end-T.pos)*tspb();T.pos=end;
  if(wrap){T.pos=S.loop.a;sptWrap();anchor(T.time,T.pos);T.vfresh=true;T.wraps.push({time:T.time,a:S.loop.a,b:S.loop.b})}
  if(T.pos>=pe-1e-9){T.autoT=setTimeout(()=>stop(true),Math.max(0,(T.time-ctx.currentTime)*1000));clearInterval(T.timer);break}
  if(!lpOn()&&!T.rec&&T.pos>T.songEnd+.25){T.songEnd=songEnd();if(T.pos>T.songEnd+.25){T.autoT=setTimeout(()=>stop(true),Math.max(0,(T.time-ctx.currentTime)*1000));clearInterval(T.timer);break}}}
 const now=ctx.currentTime;T.sched=T.sched.filter(v=>v.end>now)}
function schedule(a,b){const s=tspb();
 for(let k=Math.ceil(a-1e-9);k<b;k++){if(S.metro&&metGap(k)&&!(T.rec&&k<T.recStart))continue;if(S.metro||(T.rec&&k<T.recStart)){const bt=((k%S.sig)+S.sig)%S.sig;click(T.time+(k-a)*s,MET.acc&&bt===0?2:1);if(S.metro&&MET.sub>1&&!(T.rec&&k<T.recStart))for(let j=1;j<MET.sub;j++)click(T.time+(k+j/MET.sub-a)*s,0)}}
 if(A.mix.pumps())for(let k=Math.ceil(a-1e-9);k<b;k++)A.mix.duck(T.time+(k-a)*s,s);
 voxSched(a,b,s);moClock(a,b,T.time,s);autoSched(a,b,T.time,s);
 /* replace mode: the old notes of the track being recorded go as the playhead passes them */
 if(T.rec&&!T.vox&&S.perf.recm==='replace'&&T.recNew){const tr=cur(),lo=Math.max(a,T.recStart),hi=T.punch?Math.min(b,T.punch.b):b;if(tr&&!tr.pseudo&&hi>lo){const keep=tr.notes.filter(n=>!(n.t>=lo-1e-6&&n.t<hi&&!T.recNew.has(n)));if(keep.length!==tr.notes.length){if(!pushed){pushUndo();pushed=true}tr.notes=keep;R.sel.clear();drawRoll()}}}
 S.tracks.forEach(tr=>{if(!audible(tr))return;for(const n of tr.notes)if(n.t>=a&&n.t<b){if(n._skip){delete n._skip;continue}const w=T.time+(n.t-a)*s,v=startVoice(tr,n.n,n.v,w);v.stop(w+n.d*s);T.sched.push(v)}})}
/* lv: 2 the first beat of a bar, 1 a beat, 0 a subdivision */
const METK='keystage-metro',MET={snd:'beep',vol:1,acc:true,sub:1,gap:''};try{const v=JSON.parse(localStorage.getItem(METK)||'{}');if(isObj(v)){if(['beep','wood','tick','cow'].includes(v.snd))MET.snd=v.snd;MET.vol=nf(v.vol,1,0,2);MET.acc=v.acc!==false;if([1,2,3,4].includes(v.sub))MET.sub=v.sub;if(['1,1','2,2','3,1','4,4','2,6'].includes(v.gap))MET.gap=v.gap}}catch{}
/* gap trainer: counted in bars from where playback started */
function metGap(k){if(!MET.gap)return false;const[on,off]=MET.gap.split(',').map(Number),bar=Math.floor(k/S.sig)-Math.floor(T.recStart/S.sig);return bar>=0&&((bar%(on+off))+on+off)%(on+off)>=on}
function click(t,lv){const ctx=A.ctx,g=ctx.createGain(),pk=[.07,.13,.22][lv]*MET.vol,f=[1,1,1.5][lv];if(pk<=0)return;g.connect(A.mix.out);g.gain.setValueAtTime(0,t);
 if(MET.snd==='beep'||MET.snd==='cow'){const o=ctx.createOscillator();o.type=MET.snd==='cow'?'square':'square';o.frequency.value=MET.snd==='cow'?[560,560,800][lv]:[1180*.9,1180,1760][lv];
  let src=o;if(MET.snd==='cow'){const o2=ctx.createOscillator();o2.type='square';o2.frequency.value=o.frequency.value*1.48;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=o.frequency.value*1.6;bp.Q.value=2;o.connect(bp);o2.connect(bp);bp.connect(g);o2.start(t);o2.stop(t+.25)}else o.connect(g);
  g.gain.linearRampToValueAtTime(pk*(MET.snd==='cow'?1.6:1),t+.001);g.gain.setTargetAtTime(0,t+.001,MET.snd==='cow'?.05:.012);o.start(t);o.stop(t+.25);return}
 if(MET.snd==='wood'){const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(1500*f*(lv?1:.8),t);o.frequency.exponentialRampToValueAtTime(900*f,t+.03);o.connect(g);g.gain.linearRampToValueAtTime(pk*2.2,t+.0008);g.gain.setTargetAtTime(0,t+.001,.018);o.start(t);o.stop(t+.15);return}
 const n=ctx.createBufferSource(),len=Math.ceil(ctx.sampleRate*.04),bf=ctx.createBuffer(1,len,ctx.sampleRate),d=bf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(len*.12));n.buffer=bf;
 const hp=ctx.createBiquadFilter();hp.type='bandpass';hp.frequency.value=lv===2?5200:3600;hp.Q.value=1.2;n.connect(hp);hp.connect(g);g.gain.linearRampToValueAtTime(pk*3,t+.0005);g.gain.setTargetAtTime(0,t+.001,.02);n.start(t)}
function openMetro(){$('#metgap').value=MET.gap;$('#metsnd').value=MET.snd;$('#metvol').value=MET.vol;$('#metacc').checked=MET.acc;$('#metsub').value=MET.sub;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dmet').showModal()}
function metSave(){MET.gap=$('#metgap').value;MET.snd=$('#metsnd').value;MET.vol=+$('#metvol').value;MET.acc=$('#metacc').checked;MET.sub=+$('#metsub').value;try{localStorage.setItem(METK,JSON.stringify(MET))}catch{}}
['metsnd','metvol','metacc','metsub','metgap'].forEach(id=>$('#'+id).addEventListener(id==='metvol'?'input':'change',metSave));
$('#mettry').onclick=()=>{audio();const t=A.ctx.currentTime+.05,s=spb();for(let k=0;k<S.sig;k++){click(t+k*s,MET.acc&&k===0?2:1);for(let j=1;j<MET.sub;j++)click(t+(k+j/MET.sub)*s,0)}};
$('#metro').addEventListener('contextmenu',e=>{e.preventDefault();openMetro()});
/* recording */
let pushed=false;
function recBegin(tr,n,vel){if(!T.on||!T.rec||T.vox)return null;const rn=recNow();applyWraps(rn);const b=beatAt(rn);if(b<T.recStart-.25||(T.punch&&b>=T.punch.b-1e-6))return null;const o={tr,t:Math.max(b,T.recStart),n,v:vel};T.recOpen.add(o);return o}
function recEnd(o){if(!o||!o.rec)return;if(T.on){const rn=recNow();applyWraps(rn);if(T.recOpen.has(o.rec)){finishRec(o.rec,beatAt(rn));T.recOpen.delete(o.rec)}}o.rec=null}
function finishRec(r,endB){if(T.punch)endB=Math.min(endB,T.punch.b);let d=endB-r.t;if(d<=0)d=(S.loop.on?S.loop.b:r.t+.25)-r.t;addRec(r.tr,{t:r.t,n:r.n,v:r.v,d:Math.max(d,1/16)})}
function addRec(tr,note){if(!pushed){pushUndo();pushed=true}T.recNew?.add(note);const q=S.perf.recq==='1/8'?.5:S.perf.recq==='1/16'?.25:0;if(q){note.t=Math.round(note.t/q)*q;note.d=Math.max(q,Math.round(note.d/q)*q)}
 if(S.loop.on&&note.t>=S.loop.b)note.t=S.loop.a;
 /* a note placed ahead of the scheduler (quantized forward) is already sounding live, so the scheduler skips it once */
 if(T.on&&!T.wraps.length&&note.t>=T.pos)Object.defineProperty(note,'_skip',{value:true,writable:true,configurable:true,enumerable:false});
 tr.notes.push(note);drawRoll()}

/* ---------- undo ---------- */
const UND=[],RED=[];
const snap=()=>JSON.stringify({tracks:S.tracks,fx:S.fx,bpm:S.bpm,sig:S.sig,loop:S.loop,sel:S.sel,vox:S.vox,vsel:S.vsel,chords:S.chords,lyr:S.lyr,secs:S.secs});
let lastU=0,lastK='';
function pushUndo(){UND.push(snap());if(UND.length>120)UND.shift();RED.length=0;lastU=0}
function undoSoon(k=''){const t=Date.now();if(t-lastU>1200||k!==lastK)pushUndo();lastU=t;lastK=k}
function restore(j){const o=JSON.parse(j),bpm0=S.bpm;Object.assign(S,{tracks:o.tracks,fx:o.fx,bpm:o.bpm,sig:o.sig,loop:o.loop,sel:Math.min(o.sel,o.tracks.length-1),vox:Array.isArray(o.vox)?o.vox:[],chords:Array.isArray(o.chords)?o.chords:[],lyr:Array.isArray(o.lyr)?o.lyr:[],secs:Array.isArray(o.secs)?o.secs:[]});S.vsel=o.vsel>=0&&o.vsel<S.vox.length?o.vsel:-1;R.vc=null;if(T.on&&S.bpm!==bpm0)anchor(T.time,T.pos);R.sel.clear();if(A.mix)A.mix.update(S.fx);applyAll();renderAll();save()}
function undo(){if(!UND.length)return toast('Nothing to undo');RED.push(snap());restore(UND.pop());lastU=0}
function redo(){if(!RED.length)return toast('Nothing to redo');UND.push(snap());restore(RED.pop());lastU=0}
function clearUndo(){UND.length=0;RED.length=0;lastU=0}

/* ---------- persistence ---------- */
const ser=()=>({v:1,name:S.name,bpm:S.bpm,sig:S.sig,loop:S.loop,fx:S.fx,perf:S.perf,oct:S.oct,vel:S.vel,metro:S.metro,countIn:S.countIn,punch:S.punch,tracks:S.tracks,sel:S.sel,vox:S.vox,chords:S.chords,lyr:S.lyr,secs:S.secs});
/* everything read from a file or from storage is checked against the schemas before it touches the state */
const MAXTR=64,MAXN=200000,MAXB=100000;
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const nf=(v,d,a,b)=>{if(typeof v!=='number'&&typeof v!=='string')return d;v=Number(v);return isFinite(v)?clamp(v,a,b):d};
function sanitize(src,schema,def){const o={...def};if(!isObj(src))return o;schema.forEach(([,items])=>items.forEach(([k,,min,max])=>{if(!Object.hasOwn(src,k))return;const v=src[k];if(Array.isArray(min)){if(min.includes(v))o[k]=v}else{const x=nf(v,null,min,max);if(x!==null)o[k]=x}}));return o}
function cleanPatch(p){const o=sanitize(p,SND,BASE);o.engine=isObj(p)&&typeof p.engine==='string'&&Object.hasOwn(ENG,p.engine)?p.engine:'analog';o.name=String(isObj(p)&&p.name!=null?p.name:'Init').slice(0,60)||'Init';if(isObj(p)){o.prog=Math.round(nf(p.prog,0,0,127));o.real=p.real?1:0}return o}
function cleanNotes(list,budget){const out=[];if(!Array.isArray(list))return out;for(const n of list){if(out.length>=budget)break;if(!isObj(n))continue;const t=nf(n.t,NaN,0,MAXB),p=nf(n.n,NaN,0,127);if(!isFinite(t)||!isFinite(p))continue;out.push({t,n:Math.round(p),v:nf(n.v,.8,.01,1),d:nf(n.d,.25,1/64,MAXB)})}return out}
function load(o){try{if(!isObj(o)||!Array.isArray(o.tracks))return false;let left=MAXN;
 const tracks=o.tracks.filter(isObj).slice(0,MAXTR).map(t=>{const notes=cleanNotes(t.notes,left);left-=notes.length;
  return{id:uid++,name:String(t.name??'Track').slice(0,40),color:/^#[0-9a-f]{6}$/i.test(t.color)?t.color:COLORS[0],patch:cleanPatch(t.patch),notes,vol:nf(t.vol,.85,0,1.25),mute:t.mute===true,solo:t.solo===true,eql:nf(t.eql,0,-15,15),eqm:nf(t.eqm,0,-15,15),eqh:nf(t.eqh,0,-15,15),...(Number.isInteger(t.mo)&&t.mo>=1&&t.mo<=16?{mo:t.mo}:{}),...(Array.isArray(t.auto)&&t.auto.length?{auto:cleanAuto(t.auto)}:{})}});
 if(!tracks.length)return false;
 const vox=Array.isArray(o.vox)?o.vox.filter(isObj).slice(0,MAXV).map(v=>({id:uid++,name:String(v.name??'Vocal').slice(0,40),color:/^#[0-9a-f]{6}$/i.test(v.color)?v.color:VCOL,
  patch:cleanVox(v.patch),vol:nf(v.vol,.9,0,1.25),mute:v.mute===true,solo:v.solo===true,clips:cleanClips(v.clips),...(Object.hasOwn(STN,v.stem)?{stem:v.stem}:{})})):[];
 if(isObj(o.audio))loadAudio(o.audio,vox);
 const sig=[3,4,5,6,7].includes(o.sig)?o.sig:4;let loop={on:true,a:0,b:4*sig};
 if(isObj(o.loop)){const a=nf(o.loop.a,NaN,0,MAXB),b=nf(o.loop.b,NaN,0,MAXB);if(isFinite(a)&&isFinite(b)&&b>a)loop={on:o.loop.on===true,a,b}}
 Object.assign(S,{name:String(o.name??'Untitled song').slice(0,80)||'Untitled song',bpm:Math.round(nf(o.bpm,96,30,300)*100)/100,sig,loop,fx:sanitize(o.fx,FXS,FXDEF),perf:livePerf(o.perf,sanitize(o.perf,PERF,PERFDEF)),
  oct:Math.round(nf(o.oct,3,0,7)),vel:Math.round(nf(o.vel,96,1,127)),metro:o.metro===true,countIn:o.countIn!==false,punch:o.punch===true,sel:Math.round(nf(o.sel,0,0,tracks.length-1)),tracks,head:0,vox,vsel:-1,chords:cleanMarks(o.chords),lyr:cleanLyr(o.lyr),secs:cleanSecs(o.secs)});
 load.hadLoop=isObj(o.loop);return true}catch(e){console.error(e);return false}}
let svT;function saveNow(){clearTimeout(svT);svT=0;try{localStorage.setItem('keystage-project',JSON.stringify(ser()))}catch{}checkDirty()}
function save(){if(!checkDirty.last&&savedSig!==null)checkDirty();clearTimeout(svT);svT=setTimeout(saveNow,300)}
window.addEventListener('beforeunload',()=>{if(svT)saveNow()});
function userPresets(){try{return JSON.parse(localStorage.getItem('keystage-presets')||'[]')}catch{return[]}}
function setUserPresets(a){try{localStorage.setItem('keystage-presets',JSON.stringify(a))}catch{toast('Could not save presets on this PC')}}

/* ---------- knobs and panels ---------- */
function fmt(v,o){const u=o.u||'';if(u==='%')return Math.round(v*100)+'%';if(u==='s')return v<1?Math.round(v*1000)+' ms':v.toFixed(2)+' s';
 if(u==='Hz')return v>=1000?(v/1000).toFixed(v>=10000?1:2)+' kHz':(v<10?v.toFixed(2):Math.round(v))+' Hz';if(u==='pan')return Math.abs(v)<.01?'C':(v<0?'L':'R')+Math.round(Math.abs(v)*100);
 if(u==='st')return(v>0?'+':'')+Math.round(v)+' st';if(u==='ct')return Math.round(v)+' ct';if(u==='dB')return(v>0?'+':'')+v.toFixed(1)+' dB';if(u==='×')return v.toFixed(2)+'×';if(u==='oct')return(v>0?'+':'')+v.toFixed(1)+' oct';if(u===':1')return v.toFixed(1)+':1';
 return o.st>=1?String(Math.round(v)):v.toFixed(2)}
function arc(a0,a1){const P=a=>[24+17*Math.sin(a),24-17*Math.cos(a)],[x0,y0]=P(a0),[x1,y1]=P(a1);return`M${x0.toFixed(2)} ${y0.toFixed(2)}A17 17 0 ${Math.abs(a1-a0)>Math.PI?1:0} ${a1>a0?1:0} ${x1.toFixed(2)} ${y1.toFixed(2)}`}
function knob([k,label,min,max,def,o],obj,onch,undoable){const el=document.createElement('div');el.className='knob';el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',label);el.setAttribute('aria-valuemin',min);el.setAttribute('aria-valuemax',max);el.title=label+' (double-click to reset, right-click to link a MIDI control)';
 el.innerHTML=`<svg viewBox="0 0 48 48"><path d="${arc(-2.36,2.36)}" stroke="#3a3e49" stroke-width="4" fill="none" stroke-linecap="round"/><path class="ka" stroke="${'#ff5a36'}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="11" fill="#30343e" stroke="#464b57"/><line class="kp" x1="24" y1="24" x2="24" y2="15" stroke="#eeede8" stroke-width="2.5" stroke-linecap="round"/></svg><span class="kv"></span><span class="kl"></span>`;
 el.querySelector('.kl').textContent=label;
 const toN=v=>o.log?Math.log(v/min)/Math.log(max/min):(v-min)/(max-min);
 const fromN=x=>{x=clamp(x,0,1);let v=o.log?min*(max/min)**x:min+x*(max-min);if(o.st)v=Math.round(v/o.st)*o.st;return+v.toFixed(5)};
 const draw=()=>{const v=obj[k]??def,x=clamp(toN(v),0,1),a=-2.36+4.72*x,z=min<0&&!o.log?-2.36+4.72*toN(0):-2.36;el.querySelector('.ka').setAttribute('d',Math.abs(a-z)<.01?'':arc(Math.min(z,a),Math.max(z,a)));
  el.querySelector('.kp').setAttribute('transform',`rotate(${a*57.2958} 24 24)`);el.querySelector('.kv').textContent=fmt(v,o);el.setAttribute('aria-valuenow',v);el.setAttribute('aria-valuetext',fmt(v,o))};
 const set=v=>{if(v===obj[k])return;if(undoable)undoSoon('k:'+k);obj[k]=v;draw();onch(k,v)};
 let sy,sx,hov=Infinity;el.addEventListener('pointerenter',()=>hov=performance.now());el.addEventListener('pointerleave',()=>hov=Infinity);
 el.addEventListener('pointerdown',e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);sy=e.clientY;sx=toN(obj[k]??def);el.focus()});
 el.addEventListener('pointermove',e=>{if(sy==null||!el.hasPointerCapture(e.pointerId))return;set(fromN(sx+(sy-e.clientY)/(e.shiftKey?700:170)))});
 el.addEventListener('pointerup',()=>sy=null);el.addEventListener('lostpointercapture',()=>sy=null);
 el.addEventListener('wheel',e=>{if(document.activeElement!==el&&performance.now()-hov<350)return;e.preventDefault();const st=o.st&&(max-min)/o.st<=48?o.st:0;set(st?clamp((obj[k]??def)+(e.deltaY<0?st:-st),min,max):fromN(toN(obj[k]??def)+(e.deltaY<0?1:-1)*(e.shiftKey?.005:.025)))},{passive:false});
 el.addEventListener('dblclick',()=>set(def));el._setN=x=>set(fromN(x));
 el.addEventListener('keydown',e=>{const m={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(m){e.preventDefault();e.stopPropagation();const st=o.st&&(max-min)/o.st<=48?o.st:0;set(st?clamp((obj[k]??def)+m*st,min,max):fromN(toN(obj[k]??def)+m*(e.shiftKey?.005:.025)))}
  else if(e.key==='Home'||e.key==='End'){e.preventDefault();e.stopPropagation();set(e.key==='Home'?min:max)}});
 draw();return el}
function field([k,label,opts,,def],obj,onch,undoable){const l=document.createElement('label');l.className='fs';l.innerHTML='<span></span><select></select>';l.firstChild.textContent=label;const s=l.querySelector('select');
 opts.forEach(x=>{const op=document.createElement('option');op.value=x;op.textContent=x==='sawtooth'?'Saw':x[0].toUpperCase()+x.slice(1);s.appendChild(op)});s.value=obj[k]??def;s.addEventListener('change',()=>{if(undoable)pushUndo();obj[k]=s.value;onch(k,s.value)});return l}
function panel(box,schema,obj,eng,onch,undoable=true){box.innerHTML='';schema.forEach(([title,items])=>{const vis=items.filter(it=>!eng||!it[5].e||it[5].e.includes(eng));if(!vis.length)return;
 const g=document.createElement('div');g.className='grp';g.innerHTML='<h3></h3><div class="kn"></div>';g.firstChild.textContent=title;const kn=g.lastChild;
 vis.forEach(it=>{const el=Array.isArray(it[2])?field(it,obj,onch,undoable):knob(it,obj,onch,undoable);const ctx=MLCTX.get(schema);if(ctx&&!Array.isArray(it[2])){el.dataset.mk=ctx+':'+it[0];if(mlFind(el.dataset.mk))el.classList.add('ml')}kn.appendChild(el)});box.appendChild(g)})}
function onPatch(k){const tr=cur();if(['rev','dly','cho','pump'].includes(k))applyBus(tr);if(k==='w1'||k==='ftype'||k==='w2'){}save()}
function renderRack(){const tr=cur();if(!tr)return;$('#rtitle').textContent=S.tab==='sound'?tr.patch.name:S.tab==='fx'?'Effects and master':'Playing options';
 $('#rsub').textContent=S.tab==='sound'?'on '+tr.name:S.tab==='fx'?'shared by all tracks':'for the keyboard and MIDI input';
 document.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.tab===S.tab);b.setAttribute('aria-selected',b.dataset.tab===S.tab)});
 if(S.tab==='sound'&&S.vsel>=0&&S.vox[S.vsel])return voxRack();
 $('#chips').hidden=$('#prs').hidden=S.tab!=='sound';
 if(S.tab==='sound'){$('#chips').innerHTML=FACTORY.map((p,i)=>!inCat(p,pcat)?'':`<button class="chip${p.name===tr.patch.name?' on':''}${isReal(p)?' real':''}" data-i="${i}"${isReal(p)?' title="Recorded instrument"':''}>${esc(p.name)}</button>`).join('');$('#pcat').value=pcat;
  const up=userPresets();$('#upre').innerHTML='<option value="">My presets ('+up.length+')</option>'+up.map((p,i)=>`<option value="${i}">${esc(p.name)}</option>`).join('');
  panel($('#groups'),SND,tr.patch,ENGL[tr.patch.engine],onPatch)}
 else if(S.tab==='fx')panel($('#groups'),FXS,S.fx,null,()=>{A.mix&&A.mix.update(S.fx);mvolUI();save()});
 else panel($('#groups'),PERF,S.perf,null,k=>{if(k==='root'||k==='scale'||k==='knames')keyLabels(false);renderModes();save()},false);if(S.tab==='play')liveGroups($('#groups'));
 if(S.tab==='sound'){const i=userPresets().findIndex(p=>p.name===lastPreset);$('#upre').value=i>=0?String(i):''}}
let lastPreset=null;
function loadPatch(p){if(p.engine==='grand')grandLoad();gmNeed(p);pushUndo();const tr=cur(),wasDrum=tr.patch.engine==='drums';tr.patch=cleanPatch(structuredClone(p));if(FACTORY.some(f=>f.name===tr.name)||/^Track \d+$/.test(tr.name))tr.name=tr.patch.name;applyBus(tr);renderAll();save();if(wasDrum!==(tr.patch.engine==='drums'))keyLabels()}

/* ---------- keyboard UI ---------- */
const KEYEL={};
const LOW=['KeyZ','KeyS','KeyX','KeyD','KeyC','KeyV','KeyG','KeyB','KeyH','KeyN','KeyJ','KeyM','Comma','KeyL','Period','Semicolon','Slash'];
const UP=['KeyQ','Digit2','KeyW','Digit3','KeyE','KeyR','Digit5','KeyT','Digit6','KeyY','Digit7','KeyU','KeyI','Digit9','KeyO','Digit0','KeyP','BracketLeft','Equal','BracketRight'];
const LOWC='Z S X D C V G B H N J M , L . ; /'.split(' '),UPC='Q 2 W 3 E R 5 T 6 Y 7 U I 9 O 0 P [ = ]'.split(' ');
const baseNote=()=>12*(S.oct+1);
function buildKeys(){let h='',wi=0;for(let n=21;n<=108;n++){if(!isBlack(n)){h+=`<div class="wk" data-n="${n}" style="left:calc(var(--wk)*${wi})"><span class="nm"></span><span class="lab"></span></div>`;wi++}
 else h+=`<div class="bk" data-n="${n}" style="left:calc(var(--wk)*${wi} - var(--bw)/2)"><span class="nm"></span><span class="lab"></span></div>`}
 const k=$('#keys');k.style.width=`calc(var(--wk)*${wi})`;k.innerHTML=h;k.querySelectorAll('[data-n]').forEach(e=>KEYEL[+e.dataset.n]=e)}
function keyLabels(scroll=true){splitMark();const b=baseNote(),ss=scaleSet(),dr=cur()?.patch.engine==='drums';
 for(let n=21;n<=108;n++){const e=KEYEL[n];e.querySelector('.lab').textContent='';e.classList.remove('mp');e.classList.toggle('sc',!!ss&&ss.has(n%12));const nm=e.querySelector('.nm');if(nm)nm.textContent=n%12===0?nn(n):S.perf.knames==='all keys'?NAMES[n%12]:'';e.title=dr?DRUMN[n%12]:nn(n)}
 LOWC.forEach((c,i)=>{const e=KEYEL[b+i];if(e&&!(LS.on&&i>=12)){e.querySelector('.lab').textContent=c;e.classList.add('mp')}});
 UPC.forEach((c,i)=>{const e=KEYEL[b+12+i];if(e&&!e.querySelector('.lab').textContent){e.querySelector('.lab').textContent=c;e.classList.add('mp')}});
 $('#octv').textContent=nn(b)+'–'+nn(b+31);$('#velv').textContent=S.vel;
 const dm=$('#dmap');dm.hidden=!dr;if(dr)dm.textContent='Drum map: '+LOWC.slice(0,12).map((c,i)=>c+' '+DRUMN[(b+i)%12]).join(' · ')+'. The same kit repeats every octave.';
 const kw=$('#kw'),e=KEYEL[b];if(e&&scroll)kw.scrollTo({left:Math.max(0,e.offsetLeft-kw.clientWidth/2+parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--wk'))*9),behavior:'smooth'})}
function renderModes(){const m=[];if(S.perf.chord!=='Off')m.push('Chord: '+S.perf.chord);if(S.perf.arp!=='Off')m.push('Arp: '+S.perf.arp+' '+S.perf.arpR);if(S.perf.scale!=='Off')m.push(S.perf.root+' '+S.perf.scale+(S.perf.snap==='on'?' (snap)':''));if(S.perf.trans)m.push('Transpose '+(S.perf.trans>0?'+':'')+S.perf.trans);if(S.perf.split!=='off')m.push((S.perf.split==='split'?'Split: '+S.perf.sp2n+' below '+nn(splitAt()):'Layer: '+S.perf.sp2n));$('#modes').textContent=m.join(' · ')}
function setOct(o){o=clamp(o,0,7);if(o===S.oct)return;S.oct=o;keyLabels();save()}
function setVel(v){S.vel=clamp(v,1,127);$('#velv').textContent=S.vel;save()}
const kPtr=new Map();
function velFrom(e,el){if(S.perf.mvel==='fixed')return S.vel/127;const r=el.getBoundingClientRect();return clamp(.25+.75*(e.clientY-r.top)/r.height,.05,1)}
const unfocus=()=>{const a=document.activeElement;if(a&&a!==document.body&&!a.closest('dialog'))a.blur()};
$('#keys').addEventListener('contextmenu',e=>e.preventDefault());
$('#keys').addEventListener('pointerdown',e=>{const el=e.target.closest('[data-n]');if(!el||e.button!==0)return;e.preventDefault();unfocus();const n=+el.dataset.n;kPtr.set(e.pointerId,n);press('p'+e.pointerId,n,velFrom(e,el),true)});
window.addEventListener('pointermove',e=>{if(!kPtr.has(e.pointerId))return;const el=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#keys [data-n]');if(!el)return;const n=+el.dataset.n;
 if(n!==kPtr.get(e.pointerId)){release('p'+e.pointerId);kPtr.set(e.pointerId,n);press('p'+e.pointerId,n,velFrom(e,el),true)}});
const pUp=e=>{if(kPtr.has(e.pointerId)){release('p'+e.pointerId);kPtr.delete(e.pointerId)}};window.addEventListener('pointerup',pUp);window.addEventListener('pointercancel',pUp);

/* ---------- computer keyboard ---------- */
const typing=e=>{const t=e.target;return t&&(t.tagName==='INPUT'&&!['range','checkbox'].includes(t.type)||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable)};
const GLOBAL={KeyN:'n',KeyO:'o',KeyS:'s',KeyE:'e',KeyI:'i',Comma:','};
window.addEventListener('keydown',e=>{const t=e.target,mod=e.ctrlKey||e.metaKey;
 if(mod&&!e.altKey&&(e.code==='KeyK'&&!e.shiftKey||e.code==='KeyP'&&e.shiftKey)){e.preventDefault();if($('#dpal').open)$('#dpal').close();else openPalette();return}
 if(mod&&!e.altKey){const k=/^[a-z,]$/i.test(e.key)?e.key.toLowerCase():GLOBAL[e.code];if(k&&'nosei,'.includes(k)&&(typing(e)||document.querySelector('dialog[open]'))){
  if(k==='e'&&$('#dx').open)return e.preventDefault();e.preventDefault();document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id!=='dx'||k!=='s')d.close()});
  ({n:newProject,o:()=>e.shiftKey?learnSongOpen():openProject(),s:()=>saveProject(e.shiftKey),e:()=>$('#expb').click(),i:importMidi,',':openAudio})[k]();return}}
 if(e.key==='Escape'&&!tmenu.hidden){tmenu.hidden=true;return}
 if(e.key==='Escape'&&$('#dfind').open&&!document.querySelector('dialog[open]:not(#dear):not(#dfind)')){$('#dfind').close();fdLight(false);return}if(e.key==='Escape'&&$('#dear').open&&!document.querySelector('dialog[open]:not(#dear)')){$('#dear').close();return}if(e.key==='Escape'&&$('#dread').open&&!document.querySelector('dialog[open]:not(#dread)')){$('#dread').close();return}
 if(e.key==='Escape'){if(t&&(t.id==='bpm'||t.classList?.contains('tn'))){t.blur();return}panic();return}
 if(e.key==='Enter'&&t&&(t.id==='bpm'||t.classList?.contains('tn'))){t.blur();return}
 if(typing(e)||document.querySelector('dialog[open]:not(#dear):not(#dfind):not(#dstem):not(#dread)'))return;const c=e.code;
 if(t&&t.type==='range'&&/^(Arrow|Home|End|Page)/.test(e.key))return;
 if(e.altKey&&!mod&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();spdStep(e.key==='ArrowUp'?1:-1);return}
 if(mod&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();if(R.sel.size)tsel((e.key==='ArrowUp'?1:-1)*(e.shiftKey?12:1));return}
 if(mod){const k=/^[a-z,]$/i.test(e.key)?e.key.toLowerCase():(GLOBAL[e.code]||({KeyZ:'z',KeyY:'y',KeyA:'a',KeyD:'d',KeyC:'c',KeyX:'x',KeyV:'v',KeyG:'g',KeyL:'l'})[e.code]||'');
  if(e.shiftKey&&e.code==='KeyH'){e.preventDefault();openHarm();return}
  if(k==='g'&&e.shiftKey){e.preventDefault();openGuitar('tab');return}if(k==='r'&&e.shiftKey){e.preventDefault();capture();return}if(k==='b'&&e.shiftKey){e.preventDefault();openBeat();return}if(k==='v'&&e.shiftKey){e.preventDefault();singToggle();return}
  if(k==='m'&&e.shiftKey){e.preventDefault();openSheet();return}if(k==='m'){e.preventDefault();openMixer();return}if(k==='c'||k==='x'||k==='v'||k==='g'||k==='l'){e.preventDefault();({c:copySel,x:cutSel,v:pasteSel,g:openCompose,l:toggleStage})[k]();return}if(k==='n'){e.preventDefault();newProject();return}if(k==='o'){e.preventDefault();e.shiftKey?learnSongOpen():openProject();return}if(k==='i'){e.preventDefault();importMidi();return}if(k==='e'){e.preventDefault();$('#expb').click();return}if(k===','){e.preventDefault();openAudio();return}if(k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(k==='y'){e.preventDefault();redo()}else if(k==='s'){e.preventDefault();saveProject(e.shiftKey)}else if(k==='a'){e.preventDefault();R.sel=new Set(cur().notes);drawRoll()}else if(k==='d'){e.preventDefault();dupSel()}return}
 if(e.repeat&&(LOW.includes(c)||UP.includes(c)||c==='Space'))return e.preventDefault();
 if(/^F[2-9]$/.test(c)){e.preventDefault();if(!e.repeat)slotKey(+c.slice(1)-2,e.shiftKey);return}
 if(c==='PageUp'||c==='PageDown'){e.preventDefault();if(!e.repeat)stepSound(c==='PageDown'?1:-1);return}
 if(c==='Backquote'){e.preventDefault();if(!e.repeat)e.shiftKey?bandFill():bandToggle();return}
 if(c==='Space'){e.preventDefault();setPedal(true);return}
 if(c==='F1'){e.preventDefault();$('#dh').showModal();return}
 if(c==='Enter'||c==='NumpadEnter'){e.preventDefault();if(e.shiftKey)toggleRec();else T.on?stop():play(false);return}
 if(c==='Home'){e.preventDefault();$('#home').click();return}
 if(STEP.on&&!T.on&&!R.sel.size&&!mod&&!e.altKey){if(c==='Backspace'){e.preventDefault();stepBack();return}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!STEP.open)stepMove(S.head+(e.key==='ArrowRight'?1:-1)*stepLen());return}}
 if(c==='ArrowLeft'){e.preventDefault();setOct(S.oct-1);return}if(c==='ArrowRight'){e.preventDefault();setOct(S.oct+1);return}
 if(c==='ArrowUp'){e.preventDefault();setVel(S.vel+8);return}if(c==='ArrowDown'){e.preventDefault();setVel(S.vel-8);return}
 if(c==='Delete'||c==='Backspace'){if(R.sel.size||(S.vsel>=0&&R.vc)){e.preventDefault();delSel()}return}
 let i=LOW.indexOf(c),n=null;if(i>=0)n=baseNote()+i;else{i=UP.indexOf(c);if(i>=0)n=baseNote()+12+i}
 if(n!=null&&!e.altKey){e.preventDefault();if(document.activeElement?.classList?.contains('knob'))document.activeElement.blur();press('k'+c,n,S.vel/127)}});
window.addEventListener('keyup',e=>{if(e.code==='Space'){setPedal(false);return}release('k'+e.code)});
window.addEventListener('blur',()=>{[...held.keys()].forEach(release);setPedal(false)});

/* ---------- MIDI input ---------- */
let MIDIACC=null;
/* ---------- MIDI learn: right-click a knob, move a control on the MIDI keyboard, and the two are linked ---------- */
const MLK='keystage-midilearn',MLCTX=new Map([[SND,'snd'],[FXS,'fx'],[PERF,'perf']]),ML={map:{},learn:null};try{const v=JSON.parse(localStorage.getItem(MLK)||'{}');if(isObj(v))for(const c in v)if(/^\d+:\d+$/.test(c)&&typeof v[c]?.mk==='string')ML.map[c]={mk:v[c].mk.slice(0,40),label:String(v[c].label||'').slice(0,40)}}catch{}
const mlSave=()=>{try{localStorage.setItem(MLK,JSON.stringify(ML.map))}catch{}},mlFind=mk=>Object.keys(ML.map).find(c=>ML.map[c].mk===mk);
document.addEventListener('contextmenu',e=>{const el=e.target.closest?.('.knob[data-mk]');if(!el)return;e.preventDefault();const mk=el.dataset.mk,label=el.getAttribute('aria-label'),had=mlFind(mk);
 if(had){delete ML.map[had];mlSave();el.classList.remove('ml');ML.learn=null;toast(label+' is no longer linked to MIDI control '+had.split(':')[1]);return}
 ML.learn={mk,label};document.querySelectorAll('.knob.mlw').forEach(k=>k.classList.remove('mlw'));el.classList.add('mlw');toast('Move a knob, slider or pedal on your MIDI keyboard to link it to '+label+'. Right-click again to unlink.')});
function mlCC(ch,cc,val){const c=ch+':'+cc;if(ML.learn){for(const k in ML.map)if(ML.map[k].mk===ML.learn.mk)delete ML.map[k];ML.map[c]={...ML.learn};mlSave();document.querySelectorAll('.knob.mlw').forEach(k=>{k.classList.remove('mlw');k.classList.add('ml')});toast(`${ML.learn.label} now follows MIDI control ${cc}`,true);ML.learn=null;return true}
 const m=ML.map[c];if(!m)return false;const x=val/127,el=document.querySelector(`.knob[data-mk="${m.mk}"]`);if(el&&el._setN){el._setN(x);return true}
 /* not on screen: change the setting directly */
 const[ctx,k]=m.mk.split(':'),sch=ctx==='snd'?SND:ctx==='fx'?FXS:ctx==='perf'?PERF:null,it=sch?.flatMap(g=>g[1]).find(i=>i[0]===k);if(!it||Array.isArray(it[2]))return true;
 const[,,min,max,,o]=it;let v=o.log?min*(max/min)**x:min+x*(max-min);if(o.st)v=Math.round(v/o.st)*o.st;v=+v.toFixed(5);const obj=ctx==='snd'?cur()?.patch:ctx==='fx'?S.fx:S.perf;if(!obj||obj[k]===v)return true;
 undoSoon('k:'+k);obj[k]=v;if(ctx==='snd')onPatch(k);else if(ctx==='fx'){A.mix&&A.mix.update(S.fx);save()}else save();return true}
function onMidi(ev){const[st,d1,d2]=ev.data,c=st&0xF0;if(c===0x90&&d2>0)press('m'+d1,d1,d2/127);else if(c===0x80||(c===0x90&&d2===0))release('m'+d1);else if(c===0xB0&&ML.learn&&d1!==64&&mlCC(st&15,d1,d2));else if(c===0xB0&&d1===64)setPedal(d2>=64);
 else if(c===0xE0)setBend(((d2<<7)|d1)-8192);else if(c===0xB0&&ML.map[(st&15)+':'+d1]){mlCC(st&15,d1,d2)}else if(c===0xB0&&d1===1)setMod(d2/127)}
/* pitch bend and modulation wheel from a MIDI keyboard: they bend and add vibrato to the notes being played live */
const WH={bend:0,mod:0,lfo:null,dep:null,vs:new Set()};
function wheelNodes(){const ctx=A.ctx;if(!WH.lfo||WH.lfo.context!==ctx){WH.lfo=ctx.createOscillator();WH.lfo.frequency.value=5.6;WH.dep=ctx.createGain();WH.dep.gain.value=WH.mod*45;WH.lfo.connect(WH.dep);WH.lfo.start();WH.vs.clear()}}
const wheelSrcs=v=>(v.srcs||[]).filter(x=>x.detune&&!x.__lfo);
function wheelOn(v){if(!A.ctx||!v||v===DEADV)return;wheelNodes();const now=A.ctx.currentTime,c=WH.bend/8192*100*S.perf.bendr;for(const x of wheelSrcs(v)){x.__d0=x.detune.value;if(c)x.detune.setValueAtTime(x.__d0+c,now);WH.dep.connect(x.detune)}WH.vs.add(v);if(WH.vs.size>200){const t=A.ctx.currentTime;for(const o of WH.vs)if(o.end<=t)WH.vs.delete(o)}}
function setBend(b){WH.bend=b;{const mc=moLive(),v=clamp(b+8192,0,16383);if(mc>=0)moSend([0xE0|mc,v&127,v>>7])}if(!A.ctx)return;const now=A.ctx.currentTime,c=b/8192*100*S.perf.bendr;for(const v of WH.vs){if(v.end<=now){WH.vs.delete(v);continue}for(const x of wheelSrcs(v))if(x.__d0!=null)x.detune.setTargetAtTime(x.__d0+c,now,.008)}}
function setMod(m){WH.mod=m;{const mc=moLive();if(mc>=0)moSend([0xB0|mc,1,Math.round(clamp(m,0,1)*127)])}if(!A.ctx)return;wheelNodes();WH.dep.gain.setTargetAtTime(m*45,A.ctx.currentTime,.03)}
/* ---------- MIDI output: a track can play an external synth or drum machine, and the transport can send MIDI clock ---------- */
const MOK='keystage-midiout',MO={dev:'',clock:false,used:new Set()};try{const v=JSON.parse(localStorage.getItem(MOK)||'{}');if(isObj(v)){MO.dev=typeof v.dev==='string'?v.dev.slice(0,200):'';MO.clock=v.clock===true}}catch{}
function moSave(){try{localStorage.setItem(MOK,JSON.stringify({dev:MO.dev,clock:MO.clock}))}catch{}}
function moPort(){if(!MIDIACC||!MO.dev)return null;let p=null;MIDIACC.outputs.forEach(o=>{if(o.id===MO.dev&&o.state!=='disconnected')p=o});return p}
/* audio is heard after the output latency, an external synth at once: delay MIDI by the same amount so both line up */
function moSend(d,t){const p=moPort();if(!p)return;try{if(t==null)p.send(d);else{const c=A.ctx,lat=Math.min(.25,(c.outputLatency||0)+(c.baseLatency||0));p.send(d,performance.now()+Math.max(0,(t-c.currentTime+lat)*1000))}}catch(e){console.error(e)}}
function moVoice(tr,n,vel,when){const ch=(tr.mo-1)&15,t0=Math.max(when,A.ctx.currentTime);MO.used.add(ch);moSend([0x90|ch,n,clamp(Math.round(vel*127),1,127)],t0);let off=false;
 const v={end:t0+600,stopped:false,mo:ch,stop(t){if(off)return v.end;off=true;v.end=Math.max(t??A.ctx.currentTime,t0+.002);moSend([0x80|ch,n,0],v.end);return v.end},
  kill(){const now=A.ctx.currentTime;moSend([0x80|ch,n,0],Math.max(now,t0+.002));off=true;v.end=now}};return v}
function moPanic(){const p=moPort();if(!p)return;MO.used.forEach(ch=>{moSend([0xB0|ch,123,0]);moSend([0xB0|ch,64,0]);moSend([0xE0|ch,0,64])})}
function moLive(){const t=cur();return t&&!t.pseudo&&t.mo&&moPort()?(t.mo-1)&15:-1}
function moClockStart(at,b){if(!MO.clock||!moPort())return;const spp=Math.max(0,Math.round(b*4));moSend([0xF2,spp&127,(spp>>7)&127],at);moSend([spp?0xFB:0xFA],at)}
function moClock(a,b,t,s){if(!MO.clock||!moPort())return;for(let k=Math.ceil(a*24-1e-6);k<b*24-1e-6;k++)moSend([0xF8],t+(k/24-a)*s)}
function moClockStop(){if(MO.clock)moSend([0xFC])}
function openMO(i){const d=$('#dmo'),t=S.tracks[i]??cur();d.dataset.i=S.tracks.indexOf(t);const sel=$('#modev');sel.innerHTML='<option value="">None</option>';let found=false;
 if(MIDIACC)MIDIACC.outputs.forEach(o=>{const op=document.createElement('option');op.value=o.id;op.textContent=(o.manufacturer?o.manufacturer+' ':'')+o.name;sel.appendChild(op);if(o.id===MO.dev)found=true});
 sel.value=found?MO.dev:'';$('#monone').hidden=!!(MIDIACC&&MIDIACC.outputs.size);$('#mock').checked=MO.clock;
 const ch=$('#moch');ch.innerHTML='<option value="0">Keystage sound (no MIDI)</option>'+Array.from({length:16},(_,k)=>`<option value="${k+1}">MIDI channel ${k+1}${k===9?' (drums)':''}</option>`).join('');ch.value=t&&t.mo?t.mo:0;
 $('#motr').textContent=t?'Track “'+t.name+'”':'';$('#motrow').hidden=!t;d.showModal()}
$('#modev').onchange=e=>{moPanic();MO.dev=e.target.value;moSave();renderTracks()};
$('#mock').onchange=e=>{MO.clock=e.target.checked;moSave()};
$('#moch').onchange=e=>{const t=S.tracks[+$('#dmo').dataset.i];if(!t)return;pushUndo();moPanic();const v=+e.target.value;if(v)t.mo=v;else delete t.mo;if(v&&!MO.dev)toast('Choose a MIDI device too');renderTracks();save()};
$('#motest').onclick=()=>{const t=S.tracks[+$('#dmo').dataset.i];audio();if(!moPort())return toast('Choose a MIDI device first');const ch=t&&t.mo?(t.mo-1)&15:0,n=ch===9?38:60;moSend([0x90|ch,n,100]);moSend([0x80|ch,n,0],A.ctx.currentTime+.4)};
$('#amob').onclick=()=>{$('#da').close();openMO(S.sel)};
if(navigator.requestMIDIAccess)navigator.requestMIDIAccess().then(acc=>{MIDIACC=acc;const hook=()=>{let n=0;acc.inputs.forEach(i=>{i.onmidimessage=onMidi;n++});$('#midis').textContent=n?'MIDI: '+n+' input'+(n>1?'s':'')+' connected':'MIDI: no device';midiList()};hook();acc.onstatechange=hook}).catch(()=>{$('#midis').textContent='MIDI: unavailable on this PC';midiList()});
else $('#midis').textContent='MIDI: not supported on this PC';

/* ---------- tracks ---------- */
function renderTracks(){pracUI();const box=$('#trks');box.innerHTML=S.tracks.map((t,i)=>`<div class="trk${i===S.sel&&S.vsel<0?' sel':''}" data-i="${i}"><i style="background:${t.color}"></i><input class="tn" value="${esc(t.name)}" aria-label="Track name"><small>${t.mo&&MO.dev?'MIDI ch '+t.mo:esc(t.patch.name)} · ${t.notes.length} notes</small><div class="tc"><button class="m${t.mute?' on':''}" title="Mute" aria-pressed="${t.mute}">M</button><button class="s${t.solo?' on':''}" title="Solo" aria-pressed="${t.solo}">S</button><button class="more" title="More: duplicate, move, colour, delete (or right-click the track)" aria-label="Track options" aria-haspopup="menu">⋯</button></div><input type="range" class="tv" min="0" max="1.25" step="0.01" value="${esc(t.vol)}" aria-label="Track volume"></div>`).join('')+voxRows();
 $('#kbtr').textContent=cur()?cur().name:'';}
$('#trks').addEventListener('click',e=>{const row=e.target.closest('.trk');if(!row)return;if(row.dataset.v!=null)return voxRowClick(e,row);const i=+row.dataset.i,t=S.tracks[i];
 if(e.target.matches('.m')){pushUndo();t.mute=!t.mute;applyAll();renderTracks();save();return}
 if(e.target.matches('.s')){pushUndo();t.solo=!t.solo;applyAll();renderTracks();save();return}
 if(e.target.matches('.more')){const r=e.target.getBoundingClientRect();openTMenu(i,r.left,r.bottom+4);return}
 if(i!==S.sel||S.vsel>=0){const wasDrum=cur().patch.engine==='drums';S.sel=i;R.sel.clear();if(S.vsel>=0){S.vsel=-1;R.vc=null;if(!VREC.on)micClose()}document.querySelectorAll('#trks .trk').forEach((r,j)=>r.classList.toggle('sel',j===i));$('#kbtr').textContent=cur().name;renderRack();drawRoll();if(wasDrum!==(cur().patch.engine==='drums'))keyLabels(false)}});
$('#trks').addEventListener('input',e=>{const row=e.target.closest('.trk');if(row.dataset.v!=null)return voxRowInput(e,row);const i=+row.dataset.i,t=S.tracks[i];if(e.target.matches('.tv')){undoSoon('tv'+t.id);t.vol=+e.target.value;applyBus(t)}else if(e.target.matches('.tn')){undoSoon('tn'+t.id);t.name=e.target.value.slice(0,40);if(i===S.sel){$('#rsub').textContent='on '+t.name;$('#kbtr').textContent=t.name}}save()});
$('#trks').addEventListener('keydown',e=>{if(e.target.matches('.tn')&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();e.target.blur()}});
/* name the chords from the notes (an imported MIDI file or score, or your own playing), with the chord finder Learn a song uses on recordings */
function nameChords(){const tr=S.tracks.filter(t=>audible(t)&&t.patch.engine!=='drums'&&t.notes.length);if(!tr.length)return toast('There are no notes to find chords in (drum tracks do not count)');
 const nB=Math.ceil(songEnd());if(nB<2)return toast('The song is too short to find chords in');const bc=[],bb=[],be=[],low=[],lo=new Array(nB).fill(128);
 for(let i=0;i<nB;i++){bc.push(new Float64Array(12));bb.push(new Float64Array(12));be.push(0);low.push(0)}
 for(const t of tr)for(const n of t.notes){const pc=n.n%12,w=n.v||.8;for(let i=Math.max(0,Math.floor(n.t));i<Math.min(nB,Math.ceil(n.t+n.d));i++){const ov=Math.min(i+1,n.t+n.d)-Math.max(i,n.t);if(ov<=0)continue;bc[i][pc]+=ov*w;be[i]+=ov*w;if(ov>.24&&n.n<lo[i])lo[i]=n.n}
  const k=Math.round(n.t);if(n.n<53&&Math.abs(n.t-k)<.1&&k<nB)low[k]=1}
 for(let i=0;i<nB;i++)if(lo[i]<128){bb[i][lo[i]%12]+=1;for(const t of tr)for(const n of t.notes)if(n.n<lo[i]+8&&n.t<i+1&&n.t+n.d>i)bb[i][n.n%12]+=.3}
 const C=anChords({nB,bc,bb,be,low}),fl=flatKey(C.key.root,C.key.mode),NM=fl?FLATS:NAMES,marks=[];
 for(const c of C.chords){if(c.r<0)continue;const bs=c.bass!=null&&c.bass!==c.r?c.bass:null,n=NM[c.r]+(QN[c.q]??'')+(bs!=null?'/'+NM[bs]:'');if(marks.length&&marks[marks.length-1].n===n)continue;marks.push({t:c.b0,n})}
 if(!marks.length)return toast('No clear chords were found in the notes');pushUndo();S.chords=cleanMarks(marks);drawRoll();save();
 toast('Found '+marks.length+' chord'+(marks.length>1?'s':'')+', in '+NM[C.key.root]+(C.key.mode==='maj'?' major':' minor')+'. They show above the piano roll and in the song sheet.',true)}
/* bounce: render a track (its sound, effects and volume line) into a new audio track, and mute the original */
let BOUNCING=false;
async function bounceTrack(i){const t=S.tracks[i];if(!t||!t.notes.length||BOUNCING)return;if(S.vox.length>=MAXV)return toast('A song can have up to '+MAXV+' vocal and audio tracks. Delete one first.');
 if(T.on)stop();BOUNCING=true;toast('Bouncing '+t.name+' to audio…');try{const a=0,b=Math.max(...t.notes.map(n=>n.t+n.d))+1e-6,sr=44100,buf=await render({sr,a,b:Math.ceil(b/S.sig)*S.sig,tail:2,only:t});
  const L=buf.getChannelData(0),Rr=buf.numberOfChannels>1?buf.getChannelData(1):L,d=new Float32Array(L.length);let pk=0;for(let k=0;k<d.length;k++){d[k]=(L[k]+Rr[k])*.5;const v=Math.abs(d[k]);if(v>pk)pk=v}
  if(pk<1e-4)return toast('That track is silent, so there is nothing to bounce');if(S.tracks[i]!==t)return;
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);addBlob(id,sr,d);idbPut(id,sr,d);pushUndo();
  const v=mkVox((t.name+' (audio)').slice(0,40));v.color=t.color;v.vol=1;Object.assign(v.patch,{gain:0,lowcut:20,air:0,comp:0,rev:0,dly:0,pump:0});v.clips=[{t:a,b:id,o:0,l:d.length/sr}];
  S.vox.push(v);t.mute=true;applyAll();renderAll();drawRoll();save();toast(t.name+' is now audio on “'+v.name+'”; the original is muted, so you can still edit it and bounce again.',true)}
 catch(e){console.error(e);toast('Could not bounce the track: '+errMsg(e))}finally{BOUNCING=false}}
function deleteTrack(i){if(S.tracks.length===1)return toast('A song needs at least one track');pushUndo();S.tracks.splice(i,1);S.sel=clamp(S.sel>=i?S.sel-1:S.sel,0,S.tracks.length-1);R.sel.clear();renderAll();keyLabels(false);save();toast('Track deleted',true)}
const tmenu=document.createElement('div');tmenu.className='menu';tmenu.hidden=true;tmenu.setAttribute('role','menu');document.body.appendChild(tmenu);
function openTMenu(i,x,y){tmenu.dataset.i=i;delete tmenu.dataset.v;delete tmenu.dataset.r;const t=S.tracks[i];
 tmenu.innerHTML=`<button role="menuitem" data-a="dup">Duplicate track</button><button role="menuitem" data-a="up"${i?'':' disabled'}>Move up</button><button role="menuitem" data-a="down"${i<S.tracks.length-1?'':' disabled'}>Move down</button><div class="sw" aria-label="Colour">${COLORS.map(c=>`<button role="menuitem" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"${c===t.color?' class="on"':''}></button>`).join('')}</div><button role="menuitem" data-a="mo">MIDI output…</button><button role="menuitem" data-a="bounce"${t.notes.length?'':' disabled'}>Bounce to an audio track</button><button role="menuitem" data-a="del">Delete track</button>`;
 tmenu.hidden=false;const r=tmenu.getBoundingClientRect();tmenu.style.left=Math.max(4,Math.min(x,innerWidth-r.width-8))+'px';tmenu.style.top=Math.max(4,Math.min(y,innerHeight-r.height-8))+'px';tmenu.querySelector('button:not([disabled])').focus()}
$('#trks').addEventListener('contextmenu',e=>{const row=e.target.closest('.trk');if(!row||e.target.matches('input.tn'))return;e.preventDefault();row.dataset.v!=null?openVMenu(+row.dataset.v,e.clientX,e.clientY):openTMenu(+row.dataset.i,e.clientX,e.clientY)});
tmenu.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(tmenu.dataset.r!=null){tmenu.hidden=true;if(b.dataset.a==='sec'){const bs=+tmenu.dataset.bs,si=secAt(bs);return openSecDlg(bs,si>=0&&Math.abs(S.secs[si].t-bs)<1e-6?si:-1)}const si=+tmenu.dataset.si;if(b.dataset.a==='chd')return openChord(+tmenu.dataset.bt);if(b.dataset.a==='chart')return openChord(+tmenu.dataset.bs,'chart');return({ins:insertBar,dup:()=>dupBars(),del:()=>delBars(),sdup:()=>secDup(si),sup:()=>secMove(-1,si),sdown:()=>secMove(1,si),sdel:()=>secDel(si)})[b.dataset.a]?.()}if(tmenu.dataset.v!=null)return voxMenu(b);const i=+tmenu.dataset.i,t=S.tracks[i];tmenu.hidden=true;if(!t)return;
 if(b.dataset.c){pushUndo();t.color=b.dataset.c;renderTracks();drawRoll();save();return}
 const a=b.dataset.a;
 if(a==='dup'){if(S.tracks.length>=MAXTR)return toast('A song can have up to '+MAXTR+' tracks');pushUndo();const c=structuredClone(t);c.id=uid++;c.name=(t.name+' copy').slice(0,40);c.solo=false;S.tracks.splice(i+1,0,c);S.sel=i+1;applyBus(c);R.sel.clear();renderAll();save();toast('Track duplicated')}
 else if(a==='up'||a==='down'){const j=a==='up'?i-1:i+1;pushUndo();[S.tracks[i],S.tracks[j]]=[S.tracks[j],S.tracks[i]];if(S.sel===i)S.sel=j;else if(S.sel===j)S.sel=i;renderTracks();save()}
 else if(a==='mo')openMO(i);
 else if(a==='bounce')bounceTrack(i);
 else if(a==='del')deleteTrack(i)});
tmenu.addEventListener('keydown',e=>{const bs=[...tmenu.querySelectorAll('button:not([disabled])')],k=bs.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();bs[(k+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus()}else if(e.key==='Escape'){e.stopPropagation();tmenu.hidden=true}});
document.addEventListener('pointerdown',e=>{if(!tmenu.hidden&&!tmenu.contains(e.target))tmenu.hidden=true},true);
$('#addv').onclick=addVox;
$('#addt').onclick=()=>{pushUndo();const t=mkTrack(cur()?.patch.engine==='drums'?FACTORY[0]:FACTORY[FACTORY.findIndex(p=>p.name==='Synth Lead')]);let k=S.tracks.length+1;while(S.tracks.some(x=>x.name==='Track '+k))k++;t.name='Track '+k;t.color=COLORS[S.tracks.length%COLORS.length];S.tracks.push(t);S.sel=S.tracks.length-1;applyBus(t);renderAll();keyLabels();save()};

/* ---------- piano roll ---------- */
const R={ppb:46,x0:0,top:86,rowH:14,ghost:true,grid:.25,snap:true,sel:new Set(),drag:null,manual:0};
const VIEWK='keystage-view';try{const v=JSON.parse(localStorage.getItem(VIEWK)||'{}');if(isObj(v)){R.ppb=nf(v.ppb,46,6,400);R.rowH=Math.round(nf(v.rowH,14,6,28));R.ghost=v.ghost!==false;R.vel=v.vel===true;R.vol=v.vol===true&&!R.vel;R.snap=v.snap!==false;if([1,.5,.25,.125,1/3,1/6].some(g=>Math.abs(g-v.grid)<1e-6))R.grid=v.grid;if([0,.15,.25,1/3].some(s=>Math.abs(s-v.swing)<1e-6))R.swing=v.swing}}catch{}
let vwT;const saveView=()=>{clearTimeout(vwT);vwT=setTimeout(()=>{try{localStorage.setItem(VIEWK,JSON.stringify({ppb:R.ppb,rowH:R.rowH,ghost:R.ghost,vel:!!R.vel,vol:!!R.vol,snap:R.snap,grid:R.grid,swing:R.swing}))}catch{}},400)};
const VLH=72,laneOn=()=>(R.vel||R.vol)&&!(S.vsel>=0&&S.vox[S.vsel]),noteH=()=>rollH-(laneOn()?VLH:0);
const clampTop=()=>{R.top=clamp(R.top,Math.min(127,Math.ceil((noteH()-RH)/R.rowH)),127)};
const KW=46;let RH=26;const cv=$('#roll'),g=cv.getContext('2d');
const xOf=b=>KW+(b-R.x0)*R.ppb,bOf=x=>(x-KW)/R.ppb+R.x0,yOf=n=>RH+(R.top-n)*R.rowH,nOf=y=>R.top-Math.floor((y-RH)/R.rowH);
const snapB=(b,f=Math.floor)=>R.snap?f(b/R.grid+1e-6)*R.grid:b;
let rollW=0,rollH=0;
function drawRoll(){const dpr=window.devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}rollW=W;rollH=H;
 RH=S.secs.length?38:26;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#14161b';g.fillRect(0,0,W,H);const tr=cur();if(!tr)return;if(S.vsel>=0&&S.vox[S.vsel])return drawVox(W,H);const lowN=nOf(H)-1;
 const ssr=scaleSet();for(let n=R.top;n>=lowN;n--){const y=yOf(n);g.fillStyle=ssr?(ssr.has(((n%12)+12)%12)?'#21252e':'#15171c'):isBlack(n)?'#17191f':'#1d2027';g.fillRect(KW,y,W-KW,R.rowH);if(n%12===0){g.fillStyle='#2b2f38';g.fillRect(KW,y+R.rowH-1,W-KW,1)}}
 const b0=Math.floor(R.x0),b1=bOf(W);
 if(S.loop.on||S.punch){g.fillStyle=S.punch?'rgba(255,90,54,.06)':'rgba(138,180,255,.06)';g.fillRect(xOf(S.loop.a),RH,(S.loop.b-S.loop.a)*R.ppb,H-RH)}
 const gstep=R.ppb*R.grid>=10?R.grid:R.ppb>=12?1:S.sig;
 for(let b=Math.floor(R.x0/gstep)*gstep;b<=b1;b+=gstep){const x=Math.round(xOf(b))+.5;if(x<KW)continue;const bar=Math.abs(b/S.sig-Math.round(b/S.sig))<1e-6,beat=Math.abs(b-Math.round(b))<1e-6;g.strokeStyle=bar?'#465061':beat?'#2e333d':'#22262e';g.beginPath();g.moveTo(x,RH);g.lineTo(x,H);g.stroke()}
 const drawN=(t,col,al,sel)=>{for(const n of t.notes){const x=xOf(n.t),w=Math.max(3,n.d*R.ppb-1),y=yOf(n.n);if(x+w<KW||x>W||y<RH-R.rowH||y>H)continue;g.globalAlpha=al*(.45+.55*n.v);g.fillStyle=col;g.fillRect(x,y+1,w,R.rowH-2);g.globalAlpha=1;if(sel&&R.sel.has(n)){g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(x+.75,y+1.75,w-1.5,R.rowH-3.5);g.lineWidth=1}}};
 if(R.ghost)S.tracks.forEach(t=>{if(t!==tr)drawN(t,t.color,.22,false)});drawN(tr,tr.color,1,true);
 if(R.drag&&R.drag.mode==='box'){const d=R.drag;g.fillStyle='rgba(138,180,255,.12)';g.strokeStyle='#8ab4ff';const x=Math.min(d.x0,d.x1),y=Math.min(d.y0,d.y1);g.fillRect(x,y,Math.abs(d.x1-d.x0),Math.abs(d.y1-d.y0));g.strokeRect(x+.5,y+.5,Math.abs(d.x1-d.x0),Math.abs(d.y1-d.y0))}
 g.fillStyle='#0f1014';g.fillRect(0,0,W,RH);if(S.loop.on||S.punch){g.fillStyle=S.punch?'rgba(255,90,54,.7)':'rgba(138,180,255,.5)';g.fillRect(xOf(S.loop.a),RH-7,(S.loop.b-S.loop.a)*R.ppb,7)}
 g.font='13px Archivo,sans-serif';g.textBaseline='middle';const every=R.ppb*S.sig<40?4:1;
 for(let bar=Math.max(0,Math.floor(R.x0/S.sig));bar*S.sig<=b1;bar++){if(bar%every)continue;const x=xOf(bar*S.sig);if(x<KW)continue;g.fillStyle='#a3a6b0';g.fillText(String(bar+1),x+4,RH-16);g.fillStyle='#465061';g.fillRect(x,RH-26,1,26)}
 rulerChords(W);rulerSecs(W);
 g.fillStyle='#0f1014';g.fillRect(0,RH,KW,H);for(let n=R.top;n>=lowN;n--){const y=yOf(n);g.fillStyle=isBlack(n)?'#26272d':'#e9e4d8';g.fillRect(0,y,isBlack(n)?KW*.62:KW-2,R.rowH-1);if(n%12===0&&R.rowH>=10){g.fillStyle='#4a463e';g.fillText(nn(n),4,y+R.rowH/2)}}
 if(tr.patch.engine==='drums'&&R.rowH>=12){g.fillStyle='rgba(238,237,232,.55)';for(let n=R.top;n>=lowN;n--)if(n>=36&&n<=47)g.fillText(DRUMN[n%12],KW+4+0,yOf(n)+R.rowH/2)}
 if(laneOn())drawLane(tr,W,H);
 singDraw(W);
 if(STEP.on&&!T.on){const x=xOf(S.head);if(x+stepLen()*R.ppb>KW){g.fillStyle='rgba(95,211,198,.16)';g.fillRect(Math.max(KW,x),RH,stepLen()*R.ppb,(laneOn()?rollH-VLH:H)-RH)}}
 const ph=T.on&&A.ctx?beatAt(A.ctx.currentTime):S.head;if(ph>=0){const x=xOf(ph);if(x>=KW){g.fillStyle='#ff5a36';g.fillRect(Math.round(x),0,2,H)}}}
/* the velocity lane: a stem per note, as tall as it plays loud */
function drawLane(tr,W,H){if(R.vol)return drawAuto(tr,W,H);const y0=H-VLH;g.fillStyle='#0f1014';g.fillRect(0,y0,W,VLH);g.fillStyle='#2b2f38';g.fillRect(0,y0,W,1);g.fillStyle='#a3a6b0';g.font='11px Archivo,sans-serif';g.fillText('Velocity',6,y0+12);g.font='13px Archivo,sans-serif';
 for(const n of tr.notes){const x=xOf(n.t);if(x<KW-2||x>W)continue;const h=Math.max(2,(VLH-10)*n.v),sel=R.sel.has(n);g.fillStyle=sel?'#fff':tr.color;g.globalAlpha=sel?1:.85;g.fillRect(Math.round(x),H-4-h,2,h);g.fillRect(Math.round(x)-2,H-4-h,6,3);g.globalAlpha=1}}
/* volume automation: a line of points per track; 1 = the track's own level, up to 1.25 */
const AUTOMAX=1.25,autoY=v=>rollH-5-(VLH-14)*v/AUTOMAX,autoV=y=>clamp((rollH-5-y)/(VLH-14)*AUTOMAX,0,AUTOMAX);
function autoVal(a,b){if(!a||!a.length)return 1;if(b<=a[0].t)return a[0].v;const l=a[a.length-1];if(b>=l.t)return l.v;let i=1;while(a[i].t<b)i++;const p=a[i-1],q=a[i];return q.t-p.t<1e-9?q.v:p.v+(q.v-p.v)*(b-p.t)/(q.t-p.t)}
function drawAuto(tr,W,H){const y0=H-VLH,a=tr.auto||[];g.fillStyle='#0f1014';g.fillRect(0,y0,W,VLH);g.fillStyle='#2b2f38';g.fillRect(0,y0,W,1);g.fillStyle='#a3a6b0';g.font='11px Archivo,sans-serif';g.fillText('Volume',6,y0+12);
 g.fillStyle='#1d2027';g.fillRect(KW,Math.round(autoY(1)),W-KW,1);if(!a.length){g.fillStyle='#6b6f7a';g.fillText('Click to add a point',KW+8,y0+12)}g.font='13px Archivo,sans-serif';
 g.save();g.beginPath();g.rect(KW,y0,W-KW,VLH);g.clip();g.strokeStyle=tr.color;g.lineWidth=2;g.beginPath();const xs=[KW-2,...a.map(p=>xOf(p.t)),W+2];
 if(a.length){g.moveTo(KW-2,autoY(autoVal(a,bOf(KW-2))));for(const p of a)g.lineTo(xOf(p.t),autoY(p.v));g.lineTo(W+2,autoY(a[a.length-1].v));g.stroke()}
 for(const p of a){const x=xOf(p.t);if(x<KW-6||x>W+6)continue;g.fillStyle=R.drag&&R.drag.pt===p?'#fff':tr.color;g.beginPath();g.arc(x,autoY(p.v),4,0,7);g.fill()}g.restore()}
function autoDown(e,x,y){const tr=cur();if(!tr)return;const a=tr.auto||(tr.auto=[]);const near=a.find(p=>Math.abs(xOf(p.t)-x)<7&&Math.abs(autoY(p.v)-y)<9);
 if(e.button===2){if(near){pushUndo();a.splice(a.indexOf(near),1);if(!a.length)delete tr.auto;drawRoll();save();applyAuto()}return}if(e.button!==0)return;
 pushUndo();let pt=near;if(!pt){let b=Math.max(0,bOf(x));if(R.snap&&!e.altKey)b=Math.round(b/R.grid)*R.grid;pt={t:b,v:+autoV(y).toFixed(3)};a.push(pt);a.sort((p,q)=>p.t-q.t)}
 cv.setPointerCapture(e.pointerId);R.drag={mode:'auto',pt,tr,moved:true};drawRoll()}
function autoMove(d,x,y,e){let b=Math.max(0,bOf(x));if(R.snap&&!e.altKey)b=Math.round(b/R.grid)*R.grid;d.pt.t=b;d.pt.v=+autoV(y).toFixed(3);d.tr.auto.sort((p,q)=>p.t-q.t);
 toast('Volume '+Math.round(d.pt.v*100)+'% at bar '+(Math.floor(b/S.sig)+1));drawRoll()}
/* playback: each scheduling window sets the level at its start and ramps through the points to its end */
function autoSched(a,b,t0,s){for(const tr of [...S.tracks,...S.vox]){const bus=A.mix.buses.get(tr.id);if(!bus||!bus.ag)continue;const p=bus.ag.gain,au=tr.auto;
  if(!au||!au.length){if(bus.agOn){p.cancelScheduledValues(t0);p.setValueAtTime(1,t0);bus.agOn=false}continue}bus.agOn=true;
  p.setValueAtTime(autoVal(au,a),t0);for(const q of au)if(q.t>a&&q.t<b)p.linearRampToValueAtTime(q.v,t0+(q.t-a)*s);p.linearRampToValueAtTime(autoVal(au,b),t0+(b-a)*s)}}
function applyAuto(){if(!A.mix||T.on)return;const now=A.ctx.currentTime;A.mix.buses.forEach(b=>{if(b.ag&&b.agOn){b.ag.gain.cancelScheduledValues(now);b.ag.gain.setValueAtTime(1,now);b.agOn=false}})}
function autoRender(mix,tr,a,b,sp){const au=tr.auto;if(!au||!au.length)return;const p=mix.bus(tr.id).ag.gain;p.setValueAtTime(autoVal(au,a),0);for(const q of au)if(q.t>a&&q.t<b)p.linearRampToValueAtTime(q.v,(q.t-a)*sp);p.linearRampToValueAtTime(autoVal(au,b),(b-a)*sp)}
/* before bars are copied or deleted, pin the line at both edges so its shape there is kept */
function autoPin(a,b){for(const t of S.tracks){const au=t.auto;if(!au||!au.length)continue;for(const x of [a,b])if(!au.some(p=>Math.abs(p.t-x)<1e-6))au.push({t:x,v:+autoVal(au,x).toFixed(3)});au.sort((p,q)=>p.t-q.t)}}
const cleanAuto=a=>Array.isArray(a)?a.filter(x=>isObj(x)).slice(0,2000).map(x=>({t:nf(x.t,0,0,MAXB),v:nf(x.v,1,0,AUTOMAX)})).sort((p,q)=>p.t-q.t):[];
function laneSet(d,x,y){const tr=cur(),v=clamp((rollH-4-y)/(VLH-10),.02,1),a=Math.min(d.px,x)-3,b=Math.max(d.px,x)+3;d.px=x;let hit=0;
 for(const n of tr.notes){if(d.only&&!R.sel.has(n))continue;const nx=xOf(n.t);if(nx>=a&&nx<=b){if(!d.moved){pushUndo();d.moved=true}n.v=v;hit++}}if(hit){$('#nvel').value=Math.round(v*127);drawRoll()}}
/* section markers: a band above the bar numbers, one colour per section name */
const SECC=['#3b5b8a','#7a4b8a','#2f7a63','#8a6a2f','#8a3b4b','#4b6b2f'];
function secCol(n){let h=0;for(const ch of n.toLowerCase().replace(/\s*\d+$/,''))h=(h*31+ch.charCodeAt(0))>>>0;return SECC[h%SECC.length]}
function rulerSecs(W){if(!S.secs.length)return;g.font='600 11px Archivo,sans-serif';const end=Math.max(songEnd(),S.secs[S.secs.length-1].t+S.sig);
 S.secs.forEach((x,i)=>{const a=xOf(x.t),b=xOf(i+1<S.secs.length?S.secs[i+1].t:end);if(b<KW||a>W)return;const x0=Math.max(a,KW);g.fillStyle=secCol(x.n);g.fillRect(x0,0,Math.max(0,b-x0-1),12);g.fillStyle='#fff';g.save();g.beginPath();g.rect(x0,0,Math.max(0,b-x0-2),12);g.clip();g.fillText(x.n,x0+4,6.5);g.restore()});
 g.font='13px Archivo,sans-serif'}
const secAt=b=>{let k=-1;S.secs.forEach((x,i)=>{if(x.t<=b+1e-6)k=i});return k};
const secRange=i=>[S.secs[i].t,i+1<S.secs.length?S.secs[i+1].t:Math.max(songEnd(),S.secs[i].t+S.sig)];
function openSecDlg(b,i){const d=$('#dsec');d.dataset.b=b;d.dataset.i=i??-1;$('#secn').value=i>=0?S.secs[i].n:'';$('#secdel').hidden=!(i>=0);$('#secarr').hidden=!(i>=0);if(i>=0){$('#secarr').querySelector('[data-sa=up]').disabled=i===0;$('#secarr').querySelector('[data-sa=down]').disabled=i===S.secs.length-1}$('#sech').textContent=i>=0?'Rename section':'New section at bar '+(Math.round(b/S.sig)+1);d.showModal();$('#secn').focus()}
function secSave(name){const d=$('#dsec'),b=+d.dataset.b,i=+d.dataset.i;name=String(name||'').replace(/[\x00-\x1f]/g,' ').trim().slice(0,30);if(!name)return;pushUndo();
 if(i>=0)S.secs[i].n=name;else{S.secs=S.secs.filter(x=>Math.abs(x.t-b)>1e-6);S.secs.push({t:b,n:name});S.secs.sort((x,y)=>x.t-y.t)}d.close();drawRoll();save();secUI()}
function secUI(){if($('#dl').open)lpSec()}
$('#secf').onsubmit=e=>{e.preventDefault();secSave($('#secn').value)};
$('#secq').onclick=e=>{const b=e.target.closest('[data-sn]');if(!b)return;const base=b.dataset.sn,n=S.secs.filter(x=>x.n.replace(/\s*\d+$/,'')===base).length;secSave(n&&!/Intro|Outro|Bridge/.test(base)?base+' '+(n+1):base)};
$('#dsec').addEventListener('click',e=>{const b=e.target.closest('[data-sa]');if(!b)return;const i=+$('#dsec').dataset.i;if(!(i>=0))return;$('#dsec').close();({dup:()=>secDup(i),up:()=>secMove(-1,i),down:()=>secMove(1,i),del:()=>secDel(i)})[b.dataset.sa]()});
$('#secdel').onclick=()=>{const i=+$('#dsec').dataset.i;if(i<0)return;pushUndo();S.secs.splice(i,1);$('#dsec').close();drawRoll();save();secUI()};
function rulerChords(W){if(!S.chords.length)return;g.font='600 11px Archivo,sans-serif';g.fillStyle='#f2c14e';let lastX=-1e9;for(const c of S.chords){const x=xOf(c.t)+(Math.abs(c.t/S.sig-Math.round(c.t/S.sig))<1e-6?22:3);if(x<KW||x>W)continue;if(x<lastX+4)continue;g.fillText(c.n,x,RH-7);lastX=x+g.measureText(c.n).width}g.font='13px Archivo,sans-serif'}
const cleanSecs=a=>Array.isArray(a)?a.filter(x=>isObj(x)&&typeof x.n==='string').slice(0,500).map(x=>({t:nf(x.t,0,0,MAXB),n:x.n.replace(/[\x00-\x1f]/g,' ').trim().slice(0,30)||'Section'})).sort((a,b)=>a.t-b.t):[];
const cleanLyr=a=>Array.isArray(a)?a.filter(l=>isObj(l)&&typeof l.x==='string').slice(0,2000).map(l=>({t:l.t==null?null:nf(l.t,0,0,MAXB),x:l.x.replace(/[\x00-\x1f]/g,' ').slice(0,200)})):[];
const cleanMarks=a=>Array.isArray(a)?a.filter(c=>isObj(c)&&typeof c.n==='string').slice(0,5000).map(c=>({t:nf(c.t,0,0,MAXB),n:c.n.slice(0,12)})):[];
function hit(x,y){const tr=cur(),n=nOf(y);for(let i=tr.notes.length-1;i>=0;i--){const o=tr.notes[i];if(o.n===n){const x0=xOf(o.t),x1=x0+Math.max(3,o.d*R.ppb-1);if(x>=x0&&x<=x1)return{note:o,edge:x>x1-7&&o.d*R.ppb>14}}}return null}
const prevN=(n,v)=>{const tr=cur();if(!tr)return;audio();const vo=startVoice(tr,n,v,A.ctx.currentTime);vo.stop(A.ctx.currentTime+.25)};
cv.addEventListener('contextmenu',e=>{e.preventDefault();const r=cv.getBoundingClientRect();if(e.clientY-r.top>=RH)return;const b=Math.max(0,bOf(e.clientX-r.left));if(!S.loop.on||b<S.loop.a||b>=S.loop.b){S.head=b;updPos(b)}
 const[a,z]=barRange(),lab=barsTxt(a,z),bs=Math.floor(b/S.sig)*S.sig,si=secAt(bs);tmenu.dataset.r='1';tmenu.dataset.bs=bs;tmenu.dataset.bt=Math.floor(b+1e-6);delete tmenu.dataset.v;tmenu.innerHTML=`<button role="menuitem" data-a="ins">Insert an empty bar before bar ${Math.floor(S.head/S.sig)+1}</button><button role="menuitem" data-a="dup">Repeat ${lab}</button><button role="menuitem" data-a="del">Delete ${lab}</button><button role="menuitem" data-a="sec">${si>=0&&Math.abs(S.secs[si].t-bs)<1e-6?"Rename section "+esc(S.secs[si].n):"Start a section at bar "+(bs/S.sig+1)}…</button>`+`<button role="menuitem" data-a="chd">${(()=>{const bt=Math.floor(b+1e-6),c=S.chords.find(x=>Math.abs(x.t-bt)<1e-6);return c?'Change the chord '+esc(c.n):'Set a chord at bar '+(Math.floor(bt/S.sig)+1)+(bt%S.sig?', beat '+(bt%S.sig+1):'')})()}…</button><button role="menuitem" data-a="chart">Type chords from bar ${bs/S.sig+1}…</button>`+(si>=0?`<div class="msep"></div><button role="menuitem" data-a="sdup">Repeat the ${esc(S.secs[si].n)} section</button><button role="menuitem" data-a="sup"${si===0?' disabled':''}>Move the ${esc(S.secs[si].n)} section earlier</button><button role="menuitem" data-a="sdown"${si===S.secs.length-1?' disabled':''}>Move the ${esc(S.secs[si].n)} section later</button><button role="menuitem" data-a="sdel">Delete the ${esc(S.secs[si].n)} section with its music</button>`:'');tmenu.dataset.si=si;
 tmenu.hidden=false;const m=tmenu.getBoundingClientRect();tmenu.style.left=Math.max(4,Math.min(e.clientX,innerWidth-m.width-8))+'px';tmenu.style.top=Math.max(4,Math.min(e.clientY,innerHeight-m.height-8))+'px';tmenu.querySelector('button').focus()});
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;unfocus();
 if(y<RH&&S.secs.length&&y<12&&e.button===0&&x>=KW){const i=secAt(bOf(x));if(i>=0){const[a,z]=secRange(i);if(e.shiftKey){pushUndo();S.loop={on:true,a,b:z};ui();save()}seek(a);R.x0=Math.max(0,a-1);drawRoll();return}}
 if(y<RH){if(e.button!==0)return;cv.setPointerCapture(e.pointerId);const b=Math.max(0,bOf(x));if(e.shiftKey){const s=Math.floor(b/S.sig)*S.sig;R.drag={mode:'loop',s};pushUndo();S.loop={on:true,a:s,b:s+S.sig};ui()}else{R.drag={mode:'seek',b};if(T.on){S.head=b;updPos(b)}else seek(b)}drawRoll();return}
 if(S.vsel>=0&&S.vox[S.vsel])return voxDown(e,x,y);
 if(laneOn()&&y>=rollH-VLH&&R.vol)return autoDown(e,x,y);
 if(laneOn()&&y>=rollH-VLH){if(e.button!==0)return;cv.setPointerCapture(e.pointerId);R.drag={mode:'vel',px:x,moved:false,only:R.sel.size>0};laneSet(R.drag,x,y);return}
 if(x<KW){if(e.button!==0)return;cv.setPointerCapture(e.pointerId);const n=clamp(nOf(y),0,127);R.drag={mode:'key'};press('roll',n,.8,true);return}
 const h=hit(x,y),tr=cur();
 if(h&&e.button===2){pushUndo();tr.notes.splice(tr.notes.indexOf(h.note),1);R.sel.delete(h.note);drawRoll();renderTracks();save();return}
 if(e.button!==0)return;cv.setPointerCapture(e.pointerId);
 if(h){const was=R.sel.has(h.note);if(e.shiftKey){was?R.sel.delete(h.note):R.sel.add(h.note)}else if(!was){R.sel=new Set([h.note])}
  const orig=[...R.sel].map(n=>({n,t:n.t,p:n.n,d:n.d}));
  R.drag={mode:h.edge?'size':'move',bx:bOf(x),y,orig,moved:false,last:h.note.n,note:h.note,collapse:!e.shiftKey&&was&&R.sel.size>1,
   minT:Math.min(...orig.map(o=>o.t)),minP:Math.min(...orig.map(o=>o.p)),maxP:Math.max(...orig.map(o=>o.p))};prevN(h.note.n,h.note.v);$('#nvel').value=Math.round(h.note.v*127);drawRoll();return}
 if(!e.shiftKey)R.sel.clear();R.drag={mode:'box',x0:x,y0:y,x1:x,y1:y};drawRoll()});
cv.addEventListener('pointermove',e=>{const d=R.drag;if(!d)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(d.mode==='seek'){d.b=Math.max(0,bOf(x));if(T.on){S.head=d.b;updPos(d.b)}else seek(d.b);return}
 if(d.mode==='loop'){const b=Math.max(0,bOf(x)),e2=Math.ceil(b/S.sig)*S.sig;S.loop.a=Math.min(d.s,Math.floor(b/S.sig)*S.sig);S.loop.b=Math.max(d.s+S.sig,e2);drawRoll();return}
 if(d.mode==='box'){d.x1=x;d.y1=y;drawRoll();return}
 if(d.mode==='vel')return laneSet(d,x,y);
 if(d.mode==='auto')return autoMove(d,x,y,e);
 if(d.mode==='vclip')return voxMove(d,x,e);
 if(d.mode==='move'||d.mode==='size'){let db=bOf(x)-d.bx;if(R.snap&&!e.altKey)db=Math.round(db/R.grid)*R.grid;let dn=d.mode==='move'?Math.round((d.y-y)/R.rowH):0;if(d.mode==='move'){db=Math.max(db,-d.minT);dn=clamp(dn,-d.minP,127-d.maxP)}
  if(!d.moved&&(Math.abs(db)>1e-6||dn)){pushUndo();d.moved=true}if(!d.moved)return;
  d.orig.forEach(o=>{if(d.mode==='move'){o.n.t=Math.max(0,o.t+db);o.n.n=clamp(o.p+dn,0,127)}else o.n.d=Math.max(R.snap&&!e.altKey?R.grid:1/64,o.d+db)});
  const ln=d.orig[0]?.n.n;if(d.mode==='move'&&dn&&ln!==d.last){d.last=ln;prevN(ln,d.orig[0].n.v)}drawRoll()}});
const rollUp=e=>{const d=R.drag;if(!d)return;R.drag=null;if(d.mode==='key')release('roll');if(d.mode==='seek'&&T.on&&e.type==='pointerup')seek(d.b);
 if((d.mode==='move'||d.mode==='size')&&!d.moved&&d.collapse)R.sel=new Set([d.note]);
 if(d.mode==='box'){const b0=bOf(Math.min(d.x0,d.x1)),b1=bOf(Math.max(d.x0,d.x1)),n0=nOf(Math.max(d.y0,d.y1)),n1=nOf(Math.min(d.y0,d.y1));if(Math.abs(d.x1-d.x0)>3||Math.abs(d.y1-d.y0)>3)cur().notes.forEach(n=>{if(n.t+n.d>b0&&n.t<b1&&n.n>=n0&&n.n<=n1)R.sel.add(n)})}
 if(d.moved||d.mode==='loop'){save();ui()}drawRoll()};
cv.addEventListener('pointerup',rollUp);cv.addEventListener('pointercancel',rollUp);
cv.addEventListener('dblclick',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(S.secs.length&&y<12&&x>=KW){const i=secAt(bOf(x));if(i>=0)return openSecDlg(S.secs[i].t,i)}if(y<RH&&x>=KW){const b=Math.max(0,bOf(x)),ex=S.chords.filter(c=>c.t<=b+1e-6&&b<c.t+1).pop();return openChord(ex?ex.t:b)}if(S.vsel>=0||y<RH||x<KW||(laneOn()&&y>=rollH-VLH)||hit(x,y)||nOf(y)<0||nOf(y)>127)return;
 pushUndo();const n={t:Math.max(0,snapB(bOf(x))),n:clamp(nOf(y),0,127),v:+$('#nvel').value/127,d:R.snap?R.grid:.25};cur().notes.push(n);R.sel=new Set([n]);prevN(n.n,n.v);drawRoll();renderTracks();save()});
cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),x=e.clientX-r.left;
 if(e.altKey){R.rowH=clamp(R.rowH+(e.deltaY<0?1:-1),6,28);clampTop();saveView()}
 else if(e.ctrlKey||e.metaKey){const b=bOf(x);R.ppb=clamp(R.ppb*Math.exp(-e.deltaY*.002),6,400);R.x0=Math.max(0,b-(x-KW)/R.ppb);R.manual=performance.now();saveView()}
 else if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){R.x0=Math.max(0,R.x0+(e.deltaX||e.deltaY)/R.ppb);R.manual=performance.now()}
 else if(S.vsel<0){R.acc=(R.acc||0)+e.deltaY/R.rowH;const s=Math.trunc(R.acc);if(s){R.acc-=s;R.top=clamp(R.top-s,Math.min(127,Math.ceil((noteH()-RH)/R.rowH)),127)}}drawRoll()},{passive:false});
function seek(b){b=Math.max(0,b);S.head=b;if(T.on){const wasRec=T.rec;stop();T.rec=wasRec;S.head=b;play(false);ui()}updPos(b);drawRoll()}
function fitRoll(){const tr=cur();if(!tr||!tr.notes.length)return;let lo=127,hi=0;tr.notes.forEach(n=>{lo=Math.min(lo,n.n);hi=Math.max(hi,n.n)});R.rowH=clamp(Math.floor((noteH()-RH)/(hi-lo+4)),8,16);const rows=Math.floor((noteH()-RH)/R.rowH);R.top=clamp(Math.max(hi+2,Math.round((lo+hi)/2+rows/2)),Math.min(127,rows),127)}
function delSel(){if(S.vsel>=0&&R.vc)return voxDelClip();if(!R.sel.size)return;pushUndo();const tr=cur();tr.notes=tr.notes.filter(n=>!R.sel.has(n));R.sel.clear();drawRoll();renderTracks();save()}
function dupSel(){const tr=cur(),sel=[...R.sel];if(!sel.length)return toast('Select notes to duplicate');pushUndo();const a=Math.min(...sel.map(n=>n.t)),b=Math.max(...sel.map(n=>n.t+n.d)),len=Math.ceil((b-a)/R.grid-1e-6)*R.grid;
 const cp=sel.map(n=>({...n,t:n.t+len}));tr.notes.push(...cp);R.sel=new Set(cp);drawRoll();renderTracks();save()}
const gridVal=v=>{const m=/^(\d+)\/(\d+)$/.exec(v);return m?m[1]/m[2]:+v};
function viewUI(){$('#snap').classList.toggle('on',R.snap);$('#snap').setAttribute('aria-pressed',R.snap);$('#ghost').classList.toggle('on',R.ghost);$('#vlane').classList.toggle('on',!!R.vel);$('#vlane').setAttribute('aria-pressed',!!R.vel);$('#alane').classList.toggle('on',!!R.vol);$('#alane').setAttribute('aria-pressed',!!R.vol);$('.rollbox .hint').style.display=R.vel||R.vol?'none':'';$('#ghost').setAttribute('aria-pressed',R.ghost);
 const o=[...$('#grid').options].find(o=>Math.abs(gridVal(o.value)-R.grid)<1e-6);if(o)$('#grid').value=o.value;
 const so=[...$('#swing').options].find(o=>Math.abs(gridVal(o.value)-(R.swing||0))<1e-6);if(so)$('#swing').value=so.value}
$('#grid').onchange=e=>{R.grid=gridVal(e.target.value);saveView();drawRoll()};
$('#snap').onclick=()=>{R.snap=!R.snap;viewUI();saveView()};
$('#ghost').onclick=()=>{R.ghost=!R.ghost;viewUI();saveView();drawRoll()};
$('#alane').onclick=()=>{R.vol=!R.vol;if(R.vol)R.vel=false;viewUI();saveView();clampTop();drawRoll()};
$('#vlane').onclick=()=>{R.vel=!R.vel;if(R.vel)R.vol=false;viewUI();saveView();clampTop();drawRoll()};
viewUI();
$('#qz').onclick=()=>{const tr=cur(),list=R.sel.size?[...R.sel]:tr.notes;if(!list.length)return;pushUndo();const sw=R.grid<=.5?R.swing||0:0;list.forEach(n=>{const e=n.t+n.d,k=Math.round(n.t/R.grid);n.t=k*R.grid;n.d=Math.max(R.grid,Math.round(e/R.grid)*R.grid-n.t);if(sw&&k%2){n.t+=R.grid*sw;n.d=Math.max(R.grid*(1-sw),n.d-R.grid*sw)}});drawRoll();save();toast('Quantized '+list.length+' notes to the grid'+(sw?' with swing':''),true)};
$('#dup').onclick=dupSel;
const tsel=d=>{if(!R.sel.size)return toast('Select notes first');pushUndo();R.sel.forEach(n=>n.n=clamp(n.n+d,0,127));drawRoll();save()};
let NCLIP=[];
function copySel(){if(!R.sel.size){toast('Select notes to copy');return false}const sel=[...R.sel],a=Math.min(...sel.map(n=>n.t));NCLIP=sel.map(n=>({t:n.t-a,n:n.n,v:n.v,d:n.d}));toast('Copied '+sel.length+' note'+(sel.length>1?'s':''));return true}
function cutSel(){if(copySel()){delSel();toast('Cut '+NCLIP.length+' note'+(NCLIP.length>1?'s':''),true)}}
function pasteSel(){if(!NCLIP.length)return toast('Copy some notes first');const tr=cur();if(tr.notes.length+NCLIP.length>MAXN)return toast('That track is full');pushUndo();
 const at=Math.max(0,snapB(T.on&&A.ctx?beatAt(A.ctx.currentTime):S.head,Math.round)),cp=NCLIP.map(n=>({...n,t:n.t+at}));tr.notes.push(...cp);R.sel=new Set(cp);
 const x=xOf(at);if(x<KW||x>rollW-40)R.x0=Math.max(0,at-1);drawRoll();renderTracks();save();toast(`Pasted ${cp.length} note${cp.length>1?'s':''} at bar ${+(at/S.sig+1).toFixed(2)}`)}
$('#hum').onclick=()=>{const tr=cur(),list=R.sel.size?[...R.sel]:tr.notes;if(!list.length)return;pushUndo();
 list.forEach(n=>{n.t=Math.max(0,n.t+(Math.random()-.5)*.04);n.v=clamp(n.v*(1+(Math.random()-.5)*.2),.05,1)});drawRoll();save();toast('Humanized '+list.length+' notes: slight timing and velocity changes',true)};
$('#nvel').addEventListener('change',e=>e.target.blur());$('#tup').onclick=e=>tsel(e.shiftKey?12:1);$('#tdn').onclick=e=>tsel(e.shiftKey?-12:-1);
$('#swing').onchange=e=>{R.swing=gridVal(e.target.value);saveView()};
$('#nvel').addEventListener('input',e=>{if(!R.sel.size)return;undoSoon('nvel');R.sel.forEach(n=>n.v=+e.target.value/127);drawRoll();save()});
const zoomBy=f=>{const half=(rollW-KW)/2,c=R.x0+half/R.ppb;R.ppb=clamp(R.ppb*f,6,400);R.x0=Math.max(0,c-half/R.ppb);saveView();drawRoll()};
$('#zi').onclick=()=>zoomBy(1.4);$('#zo').onclick=()=>zoomBy(1/1.4);
$('#clr').onclick=()=>{const tr=cur();if(!tr.notes.length)return;pushUndo();tr.notes=[];R.sel.clear();drawRoll();renderTracks();save();toast('Track cleared',true)};
const ro=new ResizeObserver(()=>drawRoll());ro.observe(cv);
let rzT,lastW=innerWidth;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(innerWidth!==lastW){lastW=innerWidth;keyLabels()}},250)});

/* ---------- transport UI ---------- */
function updPos(b){FN.b=b;lyrAt(b);if(GT.on)gtAt(b);if(SH.on)sheetAt(b);const bb=Math.max(0,b),bar=Math.floor(bb/S.sig)+1,beat=Math.floor(bb%S.sig)+1,six=Math.floor((bb%1)*4)+1;$('#pos').textContent=b<0?'Count '+(Math.floor(b+S.sig)+1):`${bar}.${beat}.${six}`;
 const s=bb*spb();$('#clock').textContent=Math.floor(s/60)+':'+(s%60).toFixed(1).padStart(4,'0')}
function mvolUI(){const v=S.fx.mvol,el=$('#mvol');if(document.activeElement!==el)el.value=v;$('#mvolv').textContent=v<=.001?'−∞ dB':(20*Math.log10(v)).toFixed(1).replace('-','−')+' dB'}
function ui(){mvolUI();[['play',T.on],['rec',T.rec],['metro',S.metro],['cin',S.countIn],['loop',S.loop.on],['punch',S.punch]].forEach(([id,on])=>{const b=$('#'+id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const bar=x=>+(x/S.sig+1).toFixed(2),lr=`${bar(S.loop.a)}–${+(S.loop.b/S.sig).toFixed(2)}`;$('#loopr').textContent=lr;
 $('#loop').title=`Loop bars ${lr} (Shift-drag the ruler to change)`;if(document.activeElement!==$('#bpm'))$('#bpm').value=S.bpm;$('#sig').value=S.sig}
function toggleRec(){audio();if(T.rec&&T.vox){if(VREC.on)voxFinish();T.rec=T.vox=false;ui();return}
 if(!T.rec&&S.vsel>=0&&S.vox[S.vsel]){voxRecord();return}
 if(T.rec){const rn=recNow();applyWraps(rn);T.rec=false;T.recOpen.forEach(o=>finishRec(o,beatAt(rn)));T.recOpen.clear();ui();return}
 T.rec=true;pushed=false;T.recNew=new Set();const pu=!T.on&&S.punch;if(pu)punchPlay();else if(!T.on)play(S.countIn);else{T.recStart=beatAt(recNow())}ui();toast((pu?'Punching in '+barsTxt(S.loop.a,S.loop.b)+' on ':'Recording into ')+cur().name)}
$('#play').onclick=()=>T.on?stop():play(false);$('#stop').onclick=()=>stop();$('#rec').onclick=toggleRec;
$('#home').onclick=()=>{const was=T.on;if(was)stop();S.head=S.loop.on?S.loop.a:0;R.x0=Math.max(0,S.head-1);updPos(S.head);drawRoll()};
$('#metro').onclick=()=>{S.metro=!S.metro;ui();save()};$('#cin').onclick=()=>{S.countIn=!S.countIn;ui();save()};$('#spdt').onclick=()=>setSpeed(1);$('#stepb').onclick=()=>stepToggle();$('#punch').onclick=()=>{S.punch=!S.punch;ui();drawRoll();save();toast(S.punch?'Punch on: recording now covers only '+barsTxt(S.loop.a,S.loop.b)+', with a bar before to get ready. Shift-drag the ruler to change it.':'Punch off')};$('#loop').onclick=()=>{pushUndo();S.loop.on=!S.loop.on;ui();drawRoll();save()};
$('#undo').onclick=undo;$('#redo').onclick=redo;
function setBpm(v){v=clamp(Math.round(v*100)/100,30,300);if(!isFinite(v)||v===S.bpm)return;S.bpm=v;if(T.on)anchor(T.time,T.pos);A.mix&&A.mix.update(S.fx);ui();save()}
$('#bpm').addEventListener('change',e=>{const v=Math.round(+e.target.value*100)/100;if(!isFinite(v)||!v){ui();return}if(clamp(v,30,300)!==S.bpm)pushUndo();setBpm(v);e.target.value=S.bpm});
$('#bpm').addEventListener('blur',()=>{$('#bpm').value=S.bpm});
let taps=[];$('#tap').onclick=()=>{const t=performance.now();taps=taps.filter(x=>t-x<2500);taps.push(t);if(taps.length>=3){const iv=(taps[taps.length-1]-taps[0])/(taps.length-1);undoSoon('tap');setBpm(Math.round(60000/iv))}};
$('#sig').onchange=e=>{pushUndo();e.target.blur();S.sig=+e.target.value;S.loop.a=Math.floor(S.loop.a/S.sig)*S.sig;S.loop.b=Math.max(S.loop.a+S.sig,Math.ceil(S.loop.b/S.sig)*S.sig);ui();drawRoll();save()};
$('#octd').onclick=()=>setOct(S.oct-1);$('#octu').onclick=()=>setOct(S.oct+1);$('#veld').onclick=()=>setVel(S.vel-8);$('#velu').onclick=()=>setVel(S.vel+8);
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;renderRack()});
document.addEventListener('change',e=>{const t=e.target;if(t.tagName==='SELECT'&&!t.closest('dialog'))t.blur()});
$('#rackt').onclick=()=>{const c=document.body.classList.toggle('rackc');$('#rackt').setAttribute('aria-expanded',!c);$('#rackt').textContent=c?'Show rack':'Hide rack';try{localStorage.setItem('keystage-rackc',c?'1':'')}catch{};requestAnimationFrame(drawRoll)};
try{if(localStorage.getItem('keystage-rackc')){document.body.classList.add('rackc');$('#rackt').textContent='Show rack';$('#rackt').setAttribute('aria-expanded','false')}}catch{}
$('#pcat').innerHTML=PCATS.map((c,i)=>`<option value="${i}">${c}</option>`).join('');
$('#pcat').onchange=e=>{pcat=+e.target.value;e.target.blur();renderRack()};
$('#psearch').oninput=e=>{psq=e.target.value.trim().toLowerCase();renderRack()};
$('#psearch').onkeydown=e=>{if(e.key==='Escape'){e.target.value='';psq='';renderRack();e.target.blur()}else if(e.key==='Enter'){const c=$('#chips .chip');if(c)c.click();e.target.blur()}};
$('#mvol').addEventListener('input',e=>{undoSoon('mvol');S.fx.mvol=+e.target.value;A.mix&&A.mix.update(S.fx);mvolUI();if(S.tab==='fx')renderRack();save()});
$('#mvol').addEventListener('change',e=>e.target.blur());
$('#mvol').addEventListener('dblclick',()=>{pushUndo();S.fx.mvol=FXDEF.mvol;A.mix&&A.mix.update(S.fx);mvolUI();if(S.tab==='fx')renderRack();save()});
$('#chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c&&c.dataset.imp)return importAudioOpen();if(c&&c.dataset.vp)return voxPreset(c.dataset.vp);if(c){loadPatch(FACTORY[+c.dataset.i]);prevN(cur().patch.engine==='drums'?36:60,.8)}});
$('#upre').onchange=e=>{const p=userPresets()[+e.target.value];e.target.blur();if(p){lastPreset=p.name;loadPatch(p);toast('Loaded '+p.name)}};
$('#psave').onclick=()=>{const d=$('#dp');$('#pname').value=cur().patch.name+(FACTORY.some(f=>f.name===cur().patch.name)?' (mine)':'');d.showModal();$('#pname').select()};
$('#pdel').onclick=()=>{const i=$('#upre').value;if(i===''){toast('Pick one of your presets first');return}const a=userPresets(),[p]=a.splice(+i,1);if(!p)return;pushUndo();setUserPresets(a);lastPreset=null;renderRack();toast('Deleted preset '+p.name)};
$('#prand').onclick=()=>{pushUndo();const p=cur().patch,eng=ENGL[p.engine],rnd=(seed)=>Math.random();SND.forEach(([,items])=>items.forEach(([k,,min,max,,o])=>{if(Array.isArray(min)||['vol','pan','rev','dly','cho','tune'].includes(k)||(o.e&&!o.e.includes(eng)))return;const span=o.log?Math.log(max/min):max-min;if(Math.random()<.45){let x=o.log?Math.log(p[k]/min)/span:(p[k]-min)/span;x=clamp(x+(Math.random()-.5)*.3,0,1);let v=o.log?min*Math.exp(x*span):min+x*span;if(o.st)v=Math.round(v/o.st)*o.st;p[k]=+v.toFixed(4)}}));renderRack();prevN(60,.8);save();toast('Varied the sound',true)};

/* ---------- meter + playhead loop ---------- */
const mc=$('#meter').getContext('2d'),mbuf=new Float32Array(1024);let pk=[0,0];
function frame(){requestAnimationFrame(frame);if(!A.mix)return;
 A.mix.an.forEach((a,i)=>{a.getFloatTimeDomainData(mbuf);let m=0;for(let j=0;j<mbuf.length;j++)m=Math.max(m,Math.abs(mbuf[j]));pk[i]=Math.max(m,pk[i]*.92)});
 mc.fillStyle='#06070a';mc.fillRect(0,0,180,60);pk.forEach((p,i)=>{const db=20*Math.log10(p+1e-6),w=clamp((db+48)/48,0,1)*172;mc.fillStyle=db>-1?'#ff5a36':db>-9?'#f2c14e':'#8ab4ff';mc.fillRect(4,8+i*26,w,18)});
 if(MIC.an)voxMeter();
 if(T.on){const b=beatAt(A.ctx.currentTime);updPos(b);const x=xOf(b);if(b>=0&&(x>rollW-40||x<KW)&&performance.now()-R.manual>2000&&!(R.drag&&R.drag.mode!=='key')){R.x0=Math.max(0,b-1)}drawRoll()}}

/* ---------- export: encoders ---------- */
/* PCM: 16-byte fmt. Float: 18-byte fmt plus a fact chunk, as the WAV spec asks for non-PCM data. TPDF dither of 1 LSB on integer formats. */
function wavEnc(buf,bits){const ch=buf.numberOfChannels,sr=buf.sampleRate,n=buf.length,bps=bits/8,data=n*ch*bps,fl=bits===32,fmtLen=fl?18:16,head=12+8+fmtLen+(fl?12:0)+8;
 if(head+data>0xFFFFFFFF)throw Error('This render is too long for a WAV file. Export a shorter range or use MP3.');
 const ab=new ArrayBuffer(head+data),dv=new DataView(ab),W=(o,s)=>{for(let i=0;i<4;i++)dv.setUint8(o+i,s.charCodeAt(i))};
 W(0,'RIFF');dv.setUint32(4,head-8+data,true);W(8,'WAVE');W(12,'fmt ');dv.setUint32(16,fmtLen,true);dv.setUint16(20,fl?3:1,true);dv.setUint16(22,ch,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*ch*bps,true);dv.setUint16(32,ch*bps,true);dv.setUint16(34,bits,true);
 let o=36;if(fl){dv.setUint16(36,0,true);o=38;W(o,'fact');dv.setUint32(o+4,4,true);dv.setUint32(o+8,n,true);o+=12}W(o,'data');dv.setUint32(o+4,data,true);o+=8;
 const cs=[...Array(ch)].map((_,c)=>buf.getChannelData(c)),R2=()=>Math.random()-Math.random();
 for(let i=0;i<n;i++)for(let c=0;c<ch;c++){let x=cs[c][i];if(fl){dv.setFloat32(o,x,true);o+=4;continue}x=clamp(x,-1,1);
  if(bits===16){dv.setInt16(o,clamp(Math.round(x*32767+R2()),-32768,32767),true);o+=2}else{const v=clamp(Math.round(x*8388607+R2()),-8388608,8388607);dv.setUint8(o,v&255);dv.setUint8(o+1,(v>>8)&255);dv.setUint8(o+2,(v>>16)&255);o+=3}}
 return new Uint8Array(ab)}
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){let c=-1;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0}
function zip(files){const parts=[],cen=[],en=new TextEncoder();let off=0;
 for(const f of files){const nm=en.encode(f.name),crc=crc32(f.data),sz=f.data.length,h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,sz,true);h.setUint32(22,sz,true);h.setUint16(26,nm.length,true);parts.push(new Uint8Array(h.buffer),nm,f.data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+sz}
 const cs=cen.reduce((s,a)=>s+a.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(e.buffer)])}
function loadLame(){return new Promise((res,rej)=>{if(window.lamejs)return res(window.lamejs);const s=document.createElement('script');s.src='lame.min.js';s.onload=()=>window.lamejs?res(window.lamejs):rej(Error('MP3 encoder did not load'));s.onerror=()=>rej(Error('MP3 encoder is missing from the app folder'));document.head.appendChild(s)})}
async function mp3Enc(buf,kbps){if(![32000,44100,48000].includes(buf.sampleRate))throw Error('MP3 needs a sample rate of 32, 44.1 or 48 kHz');const L=await loadLame(),enc=new L.Mp3Encoder(2,buf.sampleRate,kbps),l=buf.getChannelData(0),r=buf.getChannelData(buf.numberOfChannels>1?1:0),out=[],B=1152,to16=(src,i)=>{const a=new Int16Array(Math.min(B,src.length-i));for(let j=0;j<a.length;j++)a[j]=clamp(Math.round(src[i+j]*32767),-32768,32767);return a};
 for(let i=0;i<l.length;i+=B){const m=enc.encodeBuffer(to16(l,i),to16(r,i));if(m.length)out.push(new Uint8Array(m));if(i%(B*200)===0)await new Promise(r=>setTimeout(r))}const f=enc.flush();if(f.length)out.push(new Uint8Array(f));return new Blob(out)}
function midiEnc(){const ppq=480,vlq=n=>{n=Math.max(0,Math.round(n));const b=[n&127];while(n>>=7)b.unshift((n&127)|128);return b},u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],txt=s=>[...new TextEncoder().encode(s)];
 const chunk=evs=>{evs.sort((a,b)=>a.k-b.k||a.p-b.p);let last=0;const o=[];for(const e of evs){o.push(...vlq(e.k-last),...e.b);last=e.k}o.push(0,0xFF,0x2F,0);return[0x4D,0x54,0x72,0x6B,...u32(o.length),...o]};
 const us=Math.round(60e6/S.bpm),nm=txt(S.name).slice(0,1000),den=2;
 const tracks=[chunk([{k:0,p:0,b:[0xFF,0x03,...vlq(nm.length),...nm]},{k:0,p:0,b:[0xFF,0x51,3,(us>>16)&255,(us>>8)&255,us&255]},{k:0,p:0,b:[0xFF,0x58,4,S.sig,den,24,8]},...S.lyr.filter(l=>l.t!=null).map(l=>{const x=txt(l.x.slice(0,200)+'\r');return{k:Math.round(l.t*ppq),p:1,b:[0xFF,0x05,...vlq(x.length),...x]}})])];
 const PROG={grand:0,piano:0,epiano:4,organ:16,pluck:24,fm:14,drums:0},MEL=[0,1,2,3,4,5,6,7,8,10,11,12,13,14,15];let ch=0;
 S.tracks.forEach(t=>{const dr=t.patch.engine==='drums',c=dr?9:MEL[ch++%MEL.length];const nm=txt(t.name),pn=t.patch.name;
  const prog=t.patch.engine==='gm'?t.patch.prog:t.patch.engine==='analog'?(/bass/i.test(pn)?38:/string/i.test(pn)?48:/pad/i.test(pn)?89:/brass/i.test(pn)?61:81):(/marimba/i.test(pn)?12:PROG[t.patch.engine]);
  const ev=[{k:0,p:0,b:[0xFF,0x03,...vlq(nm.length),...nm]},{k:0,p:0,b:[0xC0|c,prog]},{k:0,p:0,b:[0xB0|c,7,Math.round(clamp(t.vol/1.25,0,1)*127)]}];
  t.notes.forEach(n=>{const k=Math.round(n.t*ppq),e=k+Math.max(1,Math.round(n.d*ppq)),v=clamp(Math.round(n.v*127),1,127),p=dr?SLOT2GM[((n.n%12)+12)%12]:n.n;ev.push({k,p:2,b:[0x90|c,p,v]},{k:e,p:1,b:[0x80|c,p,0]})});tracks.push(chunk(ev))});
 return new Uint8Array([0x4D,0x54,0x68,0x64,0,0,0,6,0,1,(tracks.length>>8)&255,tracks.length&255,(ppq>>8)&255,ppq&255,...tracks.flat()])}
/* drum kit slots (note % 12) to General MIDI percussion and back */
const SLOT2GM=[36,37,38,39,40,41,42,47,44,50,46,49];
const GM2SLOT=(()=>{const m={};SLOT2GM.forEach((g,i)=>m[g]=i);Object.assign(m,{35:0,43:5,45:7,48:9,51:10,53:10,59:10,52:11,55:11,57:11,54:8,56:1,31:1,75:1,76:1,77:1,69:8,70:8,82:8});return m})();
function midiParse(u8){const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);let p=0;const str=n=>String.fromCharCode(...u8.slice(p,p+n));
 if(str(4)!=='MThd')throw Error('That is not a standard MIDI file');if(u8.length<14)throw Error('the file is too short');const hl=dv.getUint32(4),ntr=dv.getUint16(10),div=dv.getUint16(12);if(div&0x8000)throw Error('SMPTE-timed MIDI files are not supported');if(!div)throw Error('the file has no timing information');let total=0;p=8+hl;let bpm=null;const out=[],lyr=[];
 for(let k=0;k<ntr&&p+8<=u8.length;k++){const id=str(4),len=dv.getUint32(p+4);p+=8;const end=Math.min(u8.length,p+len);if(id!=='MTrk'){p=end;continue}
  let tick=0,rs=0,name='';const open={},chans={},prog={},vlq=()=>{let v=0,b;do{b=u8[p++];v=(v<<7)|(b&127)}while(b&128&&p<end);return v};
  while(p<end){tick+=vlq();let st=u8[p];if(st&128)p++;else st=rs;
   if(st===0xFF){const ty=u8[p++],l=vlq();if(ty===0x51&&bpm==null)bpm=60e6/((u8[p]<<16)|(u8[p+1]<<8)|u8[p+2]);if(ty===3&&!name)name=new TextDecoder().decode(u8.slice(p,p+l));if((ty===5||ty===1)&&lyr.length<20000)lyr.push({ty,t:tick/div,x:new TextDecoder().decode(u8.slice(p,p+l))});p+=l;continue}
   if(st===0xF0||st===0xF7){p+=vlq();continue}rs=st;const ty=st&0xF0,c=st&15,d1=u8[p++],d2=(ty===0xC0||ty===0xD0)?0:u8[p++];if(ty===0xC0)prog[c]=d1;const key=c*128+d1;
   if(ty===0x90&&d2>0)(open[key]||=[]).push({tick,v:d2});else if(ty===0x80||(ty===0x90&&d2===0)){const o=open[key]?.shift();if(o&&total<MAXN){const t=o.tick/div,d=Math.max(1/32,(tick-o.tick)/div);if(isFinite(t)&&isFinite(d)&&t<=MAXB&&d1<128){(chans[c]||=[]).push({t,n:d1,v:clamp((o.v||1)/127,.01,1),d});total++}}}}
  p=end;for(const c in chans)if(out.length<MAXTR)out.push({name:name.replace(/[\x00-\x1f]/g,'').trim().slice(0,40)||'Track '+(out.length+1),ch:+c,prog:prog[c]??0,notes:chans[c]})}
 return{bpm,tracks:out,lyr:midiLyr(lyr)}}
/* lyric events are syllables: join them into lines, breaking where karaoke files mark a new line or the singer pauses */
function midiLyr(ev){let L=ev.filter(e=>e.ty===5);if(!L.length){L=ev.filter(e=>e.ty===1&&!/^@/.test(e.x));if(L.length<4)return[]}L.sort((a,b)=>a.t-b.t);const out=[];let cur=null,last=-1e9;
 for(const e of L){let x=e.x;const br=/^[\\/]/.test(x);x=x.replace(/^[\\/]/,'');const end=/[\r\n]$/.test(x);x=x.replace(/[\r\n]+/g,'');
  if(!cur||br||e.t-last>3){if(cur&&cur.x.trim())out.push(cur);cur={t:e.t,x:''}}cur.x+=x;last=e.t;if(end){if(cur.x.trim())out.push(cur);cur=null}}
 if(cur&&cur.x.trim())out.push(cur);return out.slice(0,2000).map(l=>({t:Math.min(l.t,MAXB),x:l.x.replace(/\s+/g,' ').trim().slice(0,200)}))}
const progPatch=(ch,pg)=>{const f=n=>FACTORY.find(p=>p.name===n);if(ch===9)return f('Studio Kit');if(pg<2||pg===3)return f('Concert Grand');return FACTORY.find(p=>p.engine==='gm'&&p.prog===pg)||f('Concert Grand')};

/* ---------- export: rendering ---------- */
/* the compressor and limiter look ahead, which delays the output: measure it with an impulse and trim it from the render */
async function mixLatency(sr,F){if(!(F.crat>1.05)&&F.lim!=='on')return 0;const ctx=new OfflineAudioContext(1,Math.ceil(sr*.06),sr),m=makeMixer(ctx,{...F,rsize:.3},false);
 const tr={id:-1,vol:1,patch:{rev:0,dly:0,cho:0}};m.setBus(tr,true);const b=ctx.createBuffer(1,4,sr);b.getChannelData(0)[0]=.05;const s=ctx.createBufferSource();s.buffer=b;s.connect(m.bus(-1).in);s.start(0);
 const r=(await ctx.startRendering()).getChannelData(0);let k=0,pk=0;for(let i=0;i<r.length;i++){const v=Math.abs(r[i]);if(v>pk){pk=v;k=i}}return k}
async function render({sr,a,b,tail,only,dry,events,patch,prog,voxOnly}){if(!voxOnly&&(usesGrand()||patch?.engine==='grand'))await grandLoad();if(!voxOnly)await Promise.all((patch?[patch]:S.tracks.filter(t=>only?t===only:audible(t)).map(t=>t.patch)).map(gmNeed));const sp=60/S.bpm,F=dry?{...S.fx,rlvl:0,dlvl:0,clvl:0,cthr:0,crat:1,lim:'off',eqlo:0,eqmid:0,eqhi:0,mvol:1}:S.fx,lat=await mixLatency(sr,F);
 const dur=(b-a)*sp+tail,len=Math.max(1,Math.ceil(dur*sr)),ctx=new OfflineAudioContext(2,len+lat,sr),mix=makeMixer(ctx,F,false);
 /* voices are created a little ahead of the render position instead of all at once, so long songs stay light */
 const ev=[];
 if(events){const tr={id:-1,vol:1,patch};mix.setBus(tr,true);const bus=mix.bus(-1);events.forEach(e=>ev.push({bus:bus.in,p:patch,n:e.n,v:e.v,t:e.t,d:e.d}))}
 else S.tracks.forEach(tr=>{if(voxOnly||(only?tr!==only:!audible(tr)))return;mix.setBus(tr,true);const bus=mix.bus(tr.id);autoRender(mix,tr,a,b,sp);tr.notes.forEach(n=>{if(n.t<a-1e-9||n.t>=b)return;ev.push({bus:bus.in,p:tr.patch,n:n.n,v:n.v,t:(n.t-a)*sp,d:n.d*sp})})});
 if(!events){S.vox.forEach(tr=>{if(only?tr!==only:!audible(tr))return;mix.setBus(tr,true);const inp=voxIn(mix,tr);
  tr.clips.forEach(c=>{const e=c.t+c.l/sp;if(e<=a||c.t>=b)return;const st=Math.max(c.t,a),off=(st-c.t)*sp;voxStart(ctx,inp,c,(st-a)*sp,off,Math.min(c.l-off,(b-st)*sp))})});
  if(mix.pumps())for(let k=Math.ceil(a-1e-9);k<b+tail/sp;k++)mix.duck((k-a)*sp,sp)}
 ev.sort((x,y)=>x.t-y.t);let i=0;const AHEAD=2,STEP=1,total=(len+lat)/sr;
 const spawn=until=>{for(;i<ev.length&&ev[i].t<until;i++){const e=ev[i];try{const v=ENG[e.p.engine](ctx,e.bus,e.n,e.v,e.t,e.p);v.stop(e.t+e.d)}catch(err){console.error(err)}}};
 spawn(AHEAD+STEP);
 for(let t=STEP;t<total-.05;t+=STEP){const at=t;ctx.suspend(at).then(()=>{spawn(at+AHEAD+STEP);if(prog)prog(at/total);ctx.resume()},()=>{})}
 const out=await ctx.startRendering();if(!lat)return out;
 const o=new AudioBuffer({numberOfChannels:2,length:len,sampleRate:sr});for(let c=0;c<2;c++)o.copyToChannel(out.getChannelData(c).subarray(lat,lat+len),c);return o}
function fadeEnd(buf,sec=.02){const n=Math.min(buf.length,Math.round(buf.sampleRate*sec));for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c),L=d.length;for(let i=0;i<n;i++)d[L-1-i]*=i/n}return buf}
function peakOf(buf){let m=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m)m=v}}return m}
function gainBuf(buf,gn){for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<d.length;i++)d[i]*=gn}}
function trimTail(buf){const thr=Math.max(1e-6,peakOf(buf)*1e-4);let last=0;for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=d.length-1;i>last;i--)if(Math.abs(d[i])>thr){last=i;break}}
 const n=Math.min(buf.length,last+Math.round(buf.sampleRate*.05));if(n>=buf.length)return buf;const o=new AudioBuffer({numberOfChannels:buf.numberOfChannels,length:Math.max(1,n),sampleRate:buf.sampleRate});
 for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c).slice(0,n),fade=Math.min(n,Math.round(buf.sampleRate*.02));for(let i=0;i<fade;i++)d[n-1-i]*=i/fade;o.copyToChannel(d,c)}return o}
let DL=null;const KS=window.ks||null;
const toAB=async d=>d instanceof Blob?await d.arrayBuffer():d instanceof Uint8Array?d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength):d;
async function saveMany(files,label){const arr=[];for(const f of files)arr.push({name:f.name,data:await toAB(f.data)});const dir=await KS.saveFolder(arr,label);if(dir){stat('Saved '+files.length+' files to '+dir);KS.reveal(dir)}else stat('Export cancelled');return!!dir}
const safe=s=>(s||'untitled').replace(/[\\/:*?"<>|]+/g,'-').trim().slice(0,80)||'untitled';
async function saveFile(name,data){if(KS){const p=await KS.saveFile(name,await toAB(data));if(p){stat('Saved '+p);return true}stat('Export cancelled');return false}const blob=data instanceof Blob?data:new Blob([data]);
 if(DL){try{const r=await DL.save({filename:name,data:blob});stat(r.status==='delivered'?'Sent '+name:'Saved '+name);return true}catch(e){stat(e?.code==='declined'?'Save cancelled':'Could not save '+name+': '+(e?.message||e?.code||e));return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);stat('Saved '+name);return true}
const needZip=n=>DL&&/\.(wav|mid)$/i.test(n);
function deliver(files,zipName){if(KS)return files.length===1?saveFile(files[0].name,files[0].data):saveMany(files,zipName.replace(/\.zip$/,''));if(files.length===1&&!needZip(files[0].name))return saveFile(files[0].name,files[0].data);
 if(files.length===1&&!DL)return saveFile(files[0].name,files[0].data);return saveFile(zipName,zip(files.map(f=>({name:f.name,data:f.data instanceof Uint8Array?f.data:f.data}))))}
const stat=s=>{$('#xstat').textContent=s;if(!$('#dx').open)toast(s)};
function xopts(){const fmt=$('#xfmt').value;let sr=+$('#xsr').value;if(fmt==='mp3'&&sr>48000)sr=48000;return{fmt,sr,bits:+$('#xbits').value,kbps:+$('#xkbps').value,tail:clamp(+$('#xtail').value||0,0,20),norm:$('#xnorm').checked}}
function xrange(){if($('#xrange').value==='loop')return[S.loop.a,S.loop.b];const e=songEnd();return[0,Math.max(e,S.sig)]}
async function encode(buf,o,base){const p=peakOf(buf);if(o.norm){if(p>0)gainBuf(buf,.891/p)}else if(p>1&&!(o.fmt==='wav'&&o.bits===32))gainBuf(buf,.999/p)
 if(o.fmt==='mp3'){stat('Encoding MP3…');return{name:base+'.mp3',data:await mp3Enc(buf,o.kbps)}}return{name:base+'.wav',data:wavEnc(buf,o.bits)}}
let busy=false;async function job(fn){if(busy)return;busy=true;document.querySelectorAll('#dx .tb').forEach(b=>b.disabled=true);try{await fn()}catch(e){stat('Export failed: '+(e?.message||e))}finally{busy=false;document.querySelectorAll('#dx .tb').forEach(b=>b.disabled=false)}}
$('#xmix').onclick=()=>job(async()=>{const o=xopts(),[a,b]=xrange();if(!S.tracks.some(t=>audible(t)&&t.notes.length)&&!S.vox.some(v=>audible(v)&&v.clips.length))return stat('There are no notes to export yet');stat('Rendering mix…');const t0=performance.now();
 const buf=fadeEnd(await render({sr:o.sr,a,b,tail:o.tail,prog:x=>stat('Rendering mix… '+Math.round(x*100)+'%')}));const f=await encode(buf,o,safe(S.name));stat('Rendered '+buf.duration.toFixed(1)+' s in '+((performance.now()-t0)/1000).toFixed(1)+' s. Saving…');await deliver([f],safe(S.name)+' (WAV).zip')});
$('#xstems').onclick=()=>job(async()=>{const o=xopts(),[a,b]=xrange(),files=[];const list=[...S.tracks.filter(t=>t.notes.length),...S.vox.filter(v=>v.clips.length)];if(!list.length)return stat('There are no notes to export yet');
 for(const [i,t] of list.entries()){stat(`Rendering stem ${i+1} of ${list.length}: ${t.name}…`);const buf=fadeEnd(await render({sr:o.sr,a,b,tail:o.tail,only:t,prog:x=>stat(`Rendering stem ${i+1} of ${list.length}: ${t.name}… ${Math.round(x*100)}%`)}));files.push(await encode(buf,{...o,norm:false},String(i+1).padStart(2,'0')+' '+safe(t.name)))}
 if(KS)return saveMany(files,safe(S.name)+' stems');stat('Packing stems…');await saveFile(safe(S.name)+' stems.zip',zip(await Promise.all(files.map(async f=>({name:f.name,data:f.data instanceof Blob?new Uint8Array(await f.data.arrayBuffer()):f.data})))))});
$('#xmidi').onclick=()=>job(async()=>{await deliver([{name:safe(S.name)+'.mid',data:midiEnc()}],safe(S.name)+' (MIDI).zip')});
function sampleEvents(n,hold,v){return CHORDS[S.perf.chord].map(x=>n+x).filter(x=>x>=0&&x<=127).map(m=>({n:m,v,t:0,d:hold}))}
async function renderSample(n){const tr=cur(),p=tr.patch,hold=clamp(+$('#shold').value||1,.05,20),v=clamp(+$('#svel').value||100,1,127)/127,tail=Math.min(12,(p.engine==='drums'?2.5*p.dmul:p.r*1.5)+(p.engine==='piano'||p.engine==='grand'||p.engine==='pluck'||p.engine==='fm'?6:.3)+($('#sdry').checked?0:S.fx.rsize));
 const buf=await render({sr:xopts().sr,a:0,b:hold*S.bpm/60,tail,dry:$('#sdry').checked,events:sampleEvents(n,hold,v),patch:p});return trimTail(buf)}
$('#xsamp').onclick=()=>job(async()=>{const o=xopts(),tr=cur(),notes=$('#smulti').checked?[24,36,48,60,72,84,96]:[+$('#snote').value],files=[];
 for(const n of notes){stat('Rendering '+nn(n).replace('♯','#')+'…');const buf=await renderSample(n);files.push(await encode(buf,o,safe(tr.patch.name)+' '+nn(n).replace('♯','#')))}
 if(files.length===1)await deliver(files,safe(tr.patch.name)+' sample.zip');else if(KS)await saveMany(files,safe(tr.patch.name)+' multisample');else await saveFile(safe(tr.patch.name)+' multisample.zip',zip(await Promise.all(files.map(async f=>({name:f.name,data:f.data instanceof Blob?new Uint8Array(await f.data.arrayBuffer()):f.data})))))});
$('#xaud').onclick=()=>job(async()=>{stat('Rendering preview…');const buf=await renderSample(+$('#snote').value),ctx=audio(),s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);s.start();stat('Playing a '+buf.duration.toFixed(1)+' s preview of exactly what will be exported')});
let projPath=null,savedSig=null;
/* 64-bit FNV-1a over the song's content (track ids left out, since they change on every load) */
function fnv(str){let a=0x811c9dc5,b=0x84222325;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,16777619)^(a>>>13)}return(a>>>0).toString(16)+(b>>>0).toString(16)}
const projSig=()=>fnv(JSON.stringify([S.name,S.bpm,S.sig,S.loop,S.fx,S.tracks.map(({id,...t})=>t),S.vox.map(({id,...t})=>t),S.chords,S.lyr,S.secs]));
const baseName=p=>p.split(/[\\/]/).pop().replace(/\.(ksproj|json)$/i,'');
function updTitle(d){const t=(S.name||'Untitled song')+(d?' •':'');$('#song').textContent=t;if(KS)KS.setTitle((d?'• ':'')+(S.name||'Untitled song')+' – Keystage')}
function checkDirty(){const d=savedSig!==null&&projSig()!==savedSig;if(KS&&d!==checkDirty.last){checkDirty.last=d;KS.setDirty(d)}updTitle(d)}
function markSaved(){savedSig=projSig();try{localStorage.setItem('keystage-doc',JSON.stringify({sig:savedSig}))}catch{}saveNow()}
let saving=null;
function saveProject(as){if(saving)return saving;return saving=(async()=>{try{
 const doc=()=>JSON.stringify({...ser(),audio:audioOut()},null,1);
 if(!KS){await saveFile(safe(S.name)+'.keystage.json',new Blob([doc()],{type:'application/json'}));return true}
 let p;try{p=await KS.saveProject(doc(),!!as,S.name)}catch(e){toast('Could not save: '+errMsg(e));return false}
 if(!p){toast('Save cancelled');return false}
 projPath=p;S.name=baseName(p);$('#xname').value=S.name;markSaved();toast('Saved '+p);return true}finally{saving=null}})()}
async function confirmDiscard(){if(!KS||savedSig===null||projSig()===savedSig)return true;const r=await KS.confirmDiscard();if(r==='save')return await saveProject();return r==='discard'}
async function openText(o){let data;try{data=JSON.parse(o.text)}catch(e){toast('That file is not a Keystage song');return}
 if(!isObj(data)||!Array.isArray(data.tracks)){toast('That file is not a Keystage song');return}
 const back=snap(),undoBack=back,meta={name:S.name,fx:S.fx,perf:S.perf,oct:S.oct,vel:S.vel,metro:S.metro,countIn:S.countIn,head:S.head};
 if(T.on)stop();panic();if(!load(data)){toast('That song has no usable tracks');return}
 let p=null;if(KS&&o.token){try{p=await KS.acceptOpen(o.token)}catch(e){p=null}if(!p){Object.assign(S,JSON.parse(back),meta);afterLoad();toast('Could not open that song');return}}
 projPath=p;if(p)S.name=baseName(p);else if(o.name)S.name=baseName(o.name);afterReplace(undoBack);afterLoad();markSaved();toast('Opened '+S.name)}
async function openProject(){if(!await confirmDiscard())return;if(KS){let r;try{r=await KS.openProject()}catch(e){toast(errMsg(e));return}if(r)await openText(r)}else $('#pop').click()}
async function importMidiBytes(u8,fname){try{const m=midiParse(u8);if(!m.tracks.length)throw Error('it has no notes');
 const room=MAXTR-S.tracks.length;if(room<=0)throw Error('this song already has '+MAXTR+' tracks');if(T.on)stop();pushUndo();
 m.tracks.slice(0,room).forEach(t=>{const tr=mkTrack(progPatch(t.ch,t.prog),t.name);tr.color=COLORS[S.tracks.length%COLORS.length];
  tr.notes=t.ch===9?t.notes.map(n=>({...n,n:36+(GM2SLOT[n.n]??1)})):t.notes;S.tracks.push(tr);applyBus(tr)});
 if(m.bpm&&isFinite(m.bpm))S.bpm=clamp(Math.round(m.bpm),30,300);if(m.lyr.length&&!S.lyr.some(l=>l.t!=null))S.lyr=m.lyr;S.sel=S.tracks.length-Math.min(room,m.tracks.length);
 if(S.loop.on&&songEnd()>S.loop.b){S.loop.on=false;toast('Loop turned off so the whole song plays')}
 afterLoad();stat('Imported '+Math.min(room,m.tracks.length)+' track'+(m.tracks.length>1?'s':'')+' from '+fname+(m.tracks.length>room?' (the rest did not fit)':''))}catch(err){stat('Could not import: '+errMsg(err))}}
async function importMidi(){if(KS){let r;try{r=await KS.openMidi()}catch(e){stat(errMsg(e));return}if(r)importMidiBytes(new Uint8Array(r.data),r.name)}else $('#mimp').click()}
/* MusicXML scores (MuseScore, Sibelius, Finale, Dorico): import opens the score as a new song; export writes every track with notes */
const MXLX=/\.(musicxml|mxl|xml)$/i;
async function mxlLoad(){if(!window.ksFromMusicXML)await loadJS('musicxml.js')}
async function importScore(){if(KS){let r;try{r=await KS.openMidi('score')}catch(e){stat(errMsg(e));return}if(r)importScoreBytes(r.data,r.name)}else $('#ximp').click()}
async function importScoreBytes(buf,fname){if(SG.busy||LS.on)return;let sg;try{await mxlLoad();sg=ksFromMusicXML(buf,{name:String(baseName(fname||'Score')).replace(MXLX,'')})}catch(e){stat('Could not import the score: '+errMsg(e));return}
 const pts=(sg.tracks||[]).filter(t=>Array.isArray(t.notes)&&t.notes.length).slice(0,MAXTR);if(!pts.length){stat('That score has no notes to import');return}
 if(!await confirmDiscard())return;if(T.on)stop();panic();const back=snap();
 const tracks=pts.map((t,i)=>{const dr=t.patch&&t.patch.engine==='drums',tr=mkTrack(progPatch(dr?9:-1,dr?0:(t.patch&&t.patch.prog)|0),String(t.name||'Part '+(i+1)).slice(0,40));tr.color=COLORS[i%COLORS.length];
  tr.notes=t.notes.filter(n=>isFinite(n.t)&&isFinite(n.n)&&isFinite(n.d)&&n.d>0).slice(0,MAXN).map(n=>({t:Math.max(0,+n.t),n:clamp(Math.round(n.n),0,127),v:clamp(+n.v||.8,.05,1),d:+n.d}));return tr});
 const sig=[3,4,5,6,7].includes(sg.sig)?sg.sig:4;
 Object.assign(S,{tracks,sel:0,vox:[],vsel:-1,chords:cleanMarks(sg.chords),lyr:cleanLyr(sg.lyr),secs:cleanSecs(sg.secs),bpm:clamp(Math.round(+sg.bpm||96),30,300),sig,loop:{on:false,a:0,b:sig*4},head:0,name:String(sg.name||'Score').slice(0,80)});
 micClose();projPath=null;if(KS){try{await KS.newDoc()}catch{}}afterReplace(back);afterLoad();
 const w=(sg.warnings||[]).length;stat('Imported '+tracks.length+' part'+(tracks.length>1?'s':'')+' from '+fname+(w?' ('+w+' detail'+(w>1?'s':'')+' could not be kept: '+sg.warnings[0]+')':''))}
async function exportScore(){const tr=S.tracks.filter(t=>t.notes.length&&!t.pseudo);if(!tr.length)return stat('There are no notes to write out');
 try{await mxlLoad();const x=ksToMusicXML({name:S.name,bpm:S.bpm,sig:S.sig,tracks:tr,chords:S.chords,lyr:S.lyr,secs:S.secs},{title:S.name});
  await saveFile(safe(S.name)+'.musicxml',new Blob([x],{type:'application/vnd.recordare.musicxml+xml'}))}catch(e){console.error(e);stat('Could not write the score: '+errMsg(e))}}
$('#ximp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)importScoreBytes(await f.arrayBuffer(),f.name)};
function afterReplace(back){if(KS)clearUndo();else{UND.push(back);if(UND.length>120)UND.shift();RED.length=0;lastU=0}}
async function newProject(){if(!await confirmDiscard())return;if(T.on)stop();panic();const back=snap();S.tracks=[mkTrack(fpatch('Concert Grand'),'Piano')];S.sel=0;S.vox=[];S.vsel=-1;S.chords=[];S.lyr=[];S.secs=[];micClose();S.name='Untitled song';S.loop={on:true,a:0,b:16};S.head=0;projPath=null;
 if(KS){try{await KS.newDoc()}catch{}}afterReplace(back);afterLoad();markSaved();stat(KS?'New song started.':'New song started. Undo brings the previous one back.')}
$('#psv').onclick=()=>saveProject();$('#psva').onclick=()=>saveProject(true);$('#popb').onclick=openProject;$('#mimpb').onclick=importMidi;$('#ximpb').onclick=importScore;$('#xxml').onclick=()=>exportScore();
$('#pop').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)openText({text:await f.text(),name:f.name})};
$('#mimp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)importMidiBytes(new Uint8Array(await f.arrayBuffer()),f.name)};
$('#pnew').onclick=newProject;
function afterLoad(){blobGC();if(usesGrand())grandLoad();S.tracks.forEach(t=>gmNeed(t.patch));R.sel.clear();R.vc=null;voxFetch();if(A.mix)A.mix.update(S.fx);applyAll();$('#xname').value=S.name;renderAll();keyLabels();fitRoll();R.x0=0;drawRoll();save()}
$('#xname').addEventListener('input',e=>{S.name=e.target.value.slice(0,80);save()});
$('#song').onclick=()=>{$('#expb').click();$('#xname').focus();$('#xname').select()};
$('#xfmt').onchange=()=>{const m=$('#xfmt').value==='mp3';$('#xbits').disabled=m;$('#xkbps').disabled=!m};
$('#expb').onclick=()=>{$('#xname').value=S.name;$('#xstat').textContent='';$('#xfmt').onchange();$('#dx').showModal()};
$('#helpb').onclick=()=>$('#dh').showModal();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#snote').innerHTML=Array.from({length:73},(_,i)=>i+24).map(n=>`<option value="${n}"${n===60?' selected':''}>${nn(n)}</option>`).join('');

/* preset dialog (built in script to keep markup together) */
const dp=document.createElement('dialog');dp.id='dp';dp.innerHTML='<div class="dh"><h2>Save preset</h2><button class="sb" data-close>Cancel</button></div><form class="db" method="dialog"><label class="f">Preset name <input type="text" id="pname" maxlength="40" required></label><div class="row"><button class="tb pri" type="submit">Save</button></div><p class="note">Presets are kept on this PC. They also travel inside saved song files.</p></form>';document.body.appendChild(dp);
dp.querySelector('[data-close]').onclick=()=>dp.close();
dp.querySelector('form').addEventListener('submit',()=>{const nm=$('#pname').value.trim().slice(0,40);if(!nm)return;pushUndo();lastPreset=nm;const p={...cur().patch,name:nm},a=userPresets().filter(x=>x.name!==nm);a.push(p);a.sort((x,y)=>x.name.localeCompare(y.name));setUserPresets(a);cur().patch.name=nm;renderRack();renderTracks();save();toast('Saved preset '+nm)});

/* ---------- boot ---------- */
function renderAll(){ui();renderRack();renderTracks();renderModes();if(KEYEL[21])keyLabels(false);drawRoll();LY.i=-2;updPos(S.head);$('#xname').value=S.name;liveUI()}
function start(hot){let ok=false;if(hot&&hot.tracks)ok=load(hot);if(!ok){try{ok=load(JSON.parse(localStorage.getItem('keystage-project')||'null'))}catch{}}if(!ok)demo();try{if(localStorage.getItem('keystage-fall'))requestAnimationFrame(()=>fallToggle(true))}catch{}
 buildKeys();renderAll();keyLabels();voxFetch(true);requestAnimationFrame(()=>{drawRoll();fitRoll();drawRoll()});
  }

/* ---------- desktop: audio settings ---------- */
function midiList(){const el=$('#amidi');if(!el)return;if(!MIDIACC){el.textContent='Web MIDI is not available.';return}const names=[];MIDIACC.inputs.forEach(i=>names.push((i.manufacturer?i.manufacturer+' ':'')+i.name));el.textContent=names.length?names.join(', '):'No MIDI keyboard connected.'}
async function fillOutputs(){const s=$('#aout');let devs=[];try{devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput'&&d.deviceId!=='default'&&d.deviceId!=='communications')}catch{}
 s.innerHTML='';const add=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;s.appendChild(o)};add('','System default');devs.forEach((d,i)=>add(d.deviceId,d.label||'Output '+(i+1)));
 if(AUD.sink&&!devs.some(d=>d.deviceId===AUD.sink))add(AUD.sink,'Previously chosen device (not found)');s.value=AUD.sink;if(!A.ctx?.setSinkId)s.disabled=true}
function audInfo(){const c=A.ctx;$('#ainfo').textContent=c?`Running at ${c.sampleRate} Hz. Output delay about ${Math.round(((c.baseLatency||0)+(c.outputLatency||0))*1000)} ms.`:'The audio engine starts the first time you play a note.'}
function resetAudio(){if(T.on)stop();panic();micClose();if(A.ctx){try{A.ctx.close()}catch{}A.ctx=null;A.mix=null;A.voices=[]}audio();setTimeout(audInfo,400)}
function saveAud(){try{localStorage.setItem('keystage-audio',JSON.stringify(AUD))}catch{}}
function openAudio(){audio();fillOutputs();$('#alat').value=AUD.lat;$('#asr').value=AUD.sr;midiList();audInfo();setTimeout(audInfo,500);if(!$('#da').open)$('#da').showModal()}
$('#audb').onclick=openAudio;
$('#aout').onchange=e=>{AUD.sink=e.target.value;saveAud();if(A.ctx?.setSinkId)A.ctx.setSinkId(AUD.sink).then(audInfo).catch(()=>toast('Could not switch to that device'))};
$('#alat').onchange=e=>{AUD.lat=e.target.value;saveAud();resetAudio()};
$('#asr').onchange=e=>{AUD.sr=e.target.value;saveAud();resetAudio()};
$('#atest').onclick=()=>{audio();prevN(cur().patch.engine==='drums'?36:60,.8)};$('#arescan').onclick=()=>{fillOutputs();midiList()};
navigator.mediaDevices?.addEventListener?.('devicechange',()=>{if($('#da').open)fillOutputs()});

/* ---------- compose: writes a song sketch (chords, bass, drums, melody, pad) from a style, key and length ---------- */
const GSTY={
 'Pop':{bpm:112,ch:'Grand Piano',bs:'Synth Bass',dr:'Drum Kit',ml:'Synth Lead',pd:'Strings',cr:'pop',bp:'pop',dp:'pop',den:.55},
 'Lo-fi':{bpm:78,ch:'Rhodes Soft',bs:'Sub Bass',dr:'Lo-fi Kit',ml:'Vibraphone',pd:null,cr:'strum',bp:'lofi',dp:'lofi',den:.4,sev:1,sw:1/3},
 'EDM':{bpm:124,ch:'Supersaw',bs:'Sub Bass',dr:'Tight Kit',ml:'Pluck Synth',pd:'Dark Pad',cr:'pump',bp:'off',dp:'four',den:.6},
 'Hip-hop':{bpm:88,ch:'Electric Piano',bs:'808 Bass',dr:'808 Kit',ml:'Bells',pd:null,cr:'half',bp:'808',dp:'boom',den:.4,sev:1,sw:.25},
 'Rock':{bpm:96,ch:'Bright Piano',bs:'Synth Bass',dr:'Drum Kit',ml:'Synth Lead',pd:'Brass',cr:'eighth',bp:'eighth',dp:'rock',den:.5},
 'Ambient':{bpm:70,ch:'Warm Pad',bs:'Sub Bass',dr:null,ml:'Glass Keys',pd:'Choir Pad',cr:'whole',bp:'whole',dp:'pop',den:.25,sev:1},
 'Cinematic':{bpm:80,ch:'Strings',bs:'Cello Section',dr:null,ml:'Harp',pd:'Choir Pad',cr:'whole',bp:'whole',dp:'rock',den:.35},
 'House':{bpm:126,ch:'Club Stab',bs:'Rolling Bass',dr:'House Kit',ml:'Vox Chop',pd:'Club Pad',cr:'stab',bp:'roll',dp:'house',den:.45,sw16:.12,mode:'min',pr:1,nofill:1},
 'Deep House':{bpm:122,ch:'Deep Keys',bs:'Rolling Bass',dr:'House Kit',ml:'Glass Keys',pd:'Club Pad',cr:'pump',bp:'off',dp:'house',den:.35,sev:1,sw16:.18,mode:'min',pr:1,nofill:1},
 'Rock band':{bpm:118,ch:'Overdrive Guitar',bs:'Pick Bass',dr:'Studio Kit',ml:'Clean Electric Guitar',pd:'Rock Organ',cr:'eighth',bp:'eighth',dp:'rock',den:.5},
 'Acoustic':{bpm:96,ch:'Acoustic Guitar',bs:'Finger Bass',dr:'Tight Studio Kit',ml:'Flute',pd:'String Ensemble',cr:'strum',bp:'pop',dp:'pop',den:.45},
 'Jazz':{bpm:132,ch:'Concert Grand',bs:'Upright Bass',dr:'Big Room Kit',ml:'Tenor Sax',pd:null,cr:'half',bp:'walk',dp:'jazz',den:.5,sev:1,sw:1/3,nofill:1},
 'Funk':{bpm:104,ch:'Clavinet',bs:'Slap Bass',dr:'Tight Studio Kit',ml:'Brass Section',pd:null,cr:'stab',bp:'pop',dp:'pop',den:.55,sev:1,sw16:.1},
 'Orchestral':{bpm:84,ch:'String Ensemble',bs:'Contrabass',dr:null,ml:'French Horn',pd:'Choir Aahs',cr:'whole',bp:'whole',dp:'rock',den:.35},
 'UK Garage':{bpm:132,ch:'Garage Organ',bs:'Sub Bass',dr:'House Kit',ml:'Vox Chop',pd:null,cr:'stab',bp:'garage',dp:'garage',den:.5,sev:1,sw16:.35,mode:'min',pr:1,nofill:1}};
/* club progressions, minor: VI–i–VII–iv is the classic one */
const CLUBPR={min:[[6,1,7,4],[1,6,3,7],[1,7,6,7],[4,6,1,7],[6,7,1,1]],maj:[[1,5,6,4],[6,4,1,5],[4,5,6,6],[2,4,1,5]]};
const GPROG={maj:[[1,5,6,4],[6,4,1,5],[1,6,4,5],[1,4,6,5],[4,1,5,6],[2,5,1,6]],min:[[1,6,3,7],[1,4,7,3],[1,6,4,5],[1,7,6,7],[6,7,1,1],[1,4,5,1]]};
const GCR={stab:[[0,.25,.9],[.75,.25,.75],[1.5,.25,.85],[2.5,.25,.85],[3.25,.25,.75]],pop:[[0,1.5,1],[1.5,1,.8],[2.5,1.5,.85]],strum:[[0,4,.75]],pump:[[.5,.35,.9],[1.5,.35,.85],[2.5,.35,.9],[3.5,.35,.85]],half:[[0,2,.8],[2,2,.7]],whole:[[0,4,.7]],eighth:[0,.5,1,1.5,2,2.5,3,3.5].map(t=>[t,.45,t%1?.7:.85])};
const GBP={walk:[[0,.95,0],[1,.95,7],[2,.95,12],[3,.95,7]],roll:[[0,.2,0],[.5,.4,0],[1,.2,0],[1.5,.4,12],[2,.2,0],[2.5,.4,0],[3,.2,0],[3.5,.4,7]],garage:[[0,.7,0],[1.5,.4,0],[2.5,.75,0],[3.25,.25,12]],pop:[[0,.75,0],[1,.5,0],[1.5,.5,0],[2.5,.75,0],[3.5,.5,12]],lofi:[[0,1.5,0],[2,1,7],[3,.9,0]],off:[[.5,.4,0],[1.5,.4,0],[2.5,.4,0],[3.5,.4,0]],'808':[[0,1.4,0],[1.75,.5,0],[2.5,1.4,0]],whole:[[0,3.9,0]],eighth:[0,.5,1,1.5,2,2.5,3,3.5].map(t=>[t,.45,0])};
const GDP={jazz:{36:'x.......x.......',42:'x...x.x.x...x.x.',44:'....x.......x...'},house:{36:'x...x...x...x...',39:'....x.......x...',42:'.x.x.x.x.x.x.x.x',46:'..x...x...x...x.'},garage:{36:'x.........x.....',38:'....x.......x...',42:'x.xxx.x.x.xxx.x.',37:'.......x.......x'},pop:{36:'x.......x.x.....',38:'....x.......x...',42:'x.x.x.x.x.x.x.x.'},lofi:{36:'x.......x..x....',37:'....x.......x...',42:'x.xxx.x.x.xxx.x.'},
 four:{36:'x...x...x...x...',39:'....x.......x...',42:'.x.x.x.x.x.x.x.x',46:'..x...x...x...x.'},boom:{36:'x......x..x.....',38:'....x.......x...',42:'x.x.x.x.x.x.x.x.'},rock:{36:'x.......x.x.....',38:'....x.......x...',42:'x.x.x.x.x.x.x.x.'}};
const SCM={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10]};
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pickW=(rng,c)=>{let s=c.reduce((a,x)=>a+x.w,0)*rng();for(const x of c){s-=x.w;if(s<=0)return x.n}return c[c.length-1].n};
function gChord(deg,mode,sev){const sc=SCM[mode],i=deg-1,tn=k=>12*Math.floor(k/7)+sc[k%7],pcs=[tn(i),tn(i+2),tn(i+4)];if(sev)pcs.push(tn(i+6));if(mode==='min'&&deg===5)pcs[1]+=1;return pcs}
function gVoice(pcs,K,prev,center){let best=null,bs=1e9;for(let inv=0;inv<pcs.length;inv++)for(const base of [center-14,center-7,center]){const r=pcs.slice(inv).concat(pcs.slice(0,inv).map(x=>x+12));let n=r.map(x=>x+K);const sh=Math.ceil((base-n[0])/12)*12;n=n.map(x=>x+sh);
  const c=n.reduce((a,b)=>a+b,0)/n.length;let s=Math.abs(c-center)*.5;if(prev)s+=n.reduce((a,x,j)=>a+Math.abs(x-prev[Math.min(j,prev.length-1)]),0);if(s<bs){bs=s;best=n}}return best}
function compose(o){const st=GSTY[o.style]||GSTY.Pop,rng=mulberry(o.seed),K=o.key,mode=o.mode,B=o.bars,sev=!!st.sev,progs=(st.pr?CLUBPR:GPROG)[mode],prog=progs[Math.floor(rng()*progs.length)];
 const chords=prog.map(d=>gChord(d,mode,sev)),chordAt=b=>chords[b%chords.length],fp=n=>FACTORY.find(p=>p.name===n)||FACTORY[0],trs=[];
 const mk=(pn,name,vol)=>{const t=mkTrack(fp(pn),name);t.vol=vol;trs.push(t);return t};
 const sw=t=>st.sw&&Math.abs((t%1)-.5)<1e-6?t+.5*st.sw:st.sw16&&Math.abs((t%.5)-.25)<1e-6?t+.25*st.sw16:t,jit=x=>clamp(x+(rng()-.5)*.08,.05,1);
 if(o.parts.chords){const t=mk(st.ch,'Chords',.72);let prev=null;for(let b=0;b<B;b++){const v=gVoice(chordAt(b),K,prev,62);prev=v;
  for(const [x,len,vm] of GCR[st.cr])v.forEach((n,j)=>{const off=st.cr==='strum'?j*.03:0;t.notes.push({t:b*4+sw(x)+off,n,v:jit(.72*vm),d:Math.max(.1,len-.04-off)})})}}
 if(o.parts.pad){const t=mk(st.pd||'Warm Pad','Pad',.5);let prev=null;for(let b=0;b<B;b++){const v=gVoice(chordAt(b),K,prev,55);prev=v;v.forEach(n=>t.notes.push({t:b*4,n,v:jit(.55),d:3.95}))}}
 if(o.parts.bass){const t=mk(st.bs||'Synth Bass','Bass',.85);for(let b=0;b<B;b++){let n=36+((K+chordAt(b)[0])%12+12)%12;if(n>43)n-=12;
  for(const [x,len,iv] of GBP[st.bp])t.notes.push({t:b*4+sw(x),n:n+iv,v:jit(x%1?.75:.88),d:len})}}
 if(o.parts.drums){const t=mk(st.dr||'Drum Kit','Drums',.85),pat=GDP[st.dp]||GDP.pop;
  for(let b=0;b<B;b++){const fill=!st.nofill&&((b%4===3)||b===B-1);
   for(const k in pat)for(let s=0;s<16;s++){if(pat[k][s]!=='x')continue;const n=+k;if(fill&&s>=12&&n!==36)continue;const x=s*.25,on=s%4===0;
    const v=n===36?.95:n===38||n===39?.9:n===37?.7:n===46?.6:on?.7:s%2?.42:.55;t.notes.push({t:b*4+sw(x),n,v:jit(v),d:.25})}
   if(fill)[[3,45],[3.25,45],[3.5,43],[3.75,41]].forEach(([x,n],j)=>t.notes.push({t:b*4+x,n,v:jit(.7+j*.06),d:.25}));
   if(b%4===0&&st.dp!=='lofi'&&st.dp!=='boom')t.notes.push({t:b*4,n:47,v:jit(b?.75:.85),d:1})}}
 if(o.parts.melody){const t=mk(st.ml,'Melody',.8),sc=SCM[mode].map(x=>(x+K)%12),inScale=n=>sc.includes(((n%12)+12)%12),lo=67,hi=86,tonic=K%12;let prev=72+K>79?60+K:72+K;
  const phrase=(sb,cad)=>{let ons=[];for(let s=0;s<16;s++){const strong=s%2===0,p=s===0?1:strong?st.den+.2:st.den*.6;if(rng()<p)ons.push(s*.5)}
   if(cad){ons=ons.filter(x=>x<=6);if(!ons.includes(6))ons.push(6)}const out=[];
   ons.forEach((x,j)=>{const abs=sb*4+x,ch=chordAt(Math.floor(abs/4)).map(c=>((c+K)%12+12)%12),strong=Math.abs(x-Math.round(x))<1e-9,c=[];
    for(let n=lo;n<=hi;n++){if(!inScale(n))continue;const ct=ch.includes(n%12);if(strong&&!ct)continue;const d=Math.abs(n-prev);if(d>(strong?7:4))continue;c.push({n,w:(ct?2:1)/(1+d)})}
    let n=c.length?pickW(rng,c):prev;const last=j===ons.length-1;
    if(cad&&last){let best=n,bd=99;for(let m=lo;m<=hi;m++)if(m%12===tonic&&Math.abs(m-prev)<bd){bd=Math.abs(m-prev);best=m}n=best}
    const nx=ons[j+1]??8,d=cad&&last?8-x-.1:Math.min(nx-x,1.5)-.05;out.push({t:sb*4+sw(x),n,v:jit(strong?.8:.68),d:Math.max(.2,d)});prev=n});return out};
  const A1=phrase(0,false),B1=phrase(2,false),C1=phrase(2,true),seq=B<=4?[A1,C1]:[A1,B1,A1,C1],base=[0,2,2],src=[A1,B1,C1];
  for(let p=0;p<B/2;p++){const ph=seq[p%seq.length],from=base[src.indexOf(ph)];ph.forEach(n=>t.notes.push({...n,t:n.t+(p*2-from)*4}))}}
 trs.forEach((t,i)=>t.color=COLORS[i%COLORS.length]);return{trs,prog}}
const GKEY='keystage-compose';
$('#gstyle').innerHTML=Object.keys(GSTY).map(s=>`<option>${s}</option>`).join('');
$('#gkey').innerHTML=NAMES.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
const gDefaults=()=>{const st=GSTY[$('#gstyle').value];$('#gbpm').value=st.bpm;if(st.mode)$('#gmode').value=st.mode;$('#gp-drums').checked=!!st.dr;$('#gp-pad').checked=!!st.pd};
$('#gstyle').onchange=gDefaults;gDefaults();
try{const g=JSON.parse(localStorage.getItem(GKEY)||'{}');if(isObj(g)){if(GSTY[g.style]){$('#gstyle').value=g.style;gDefaults()}if(g.key>=0&&g.key<12)$('#gkey').value=g.key;if(g.mode==='maj'||g.mode==='min')$('#gmode').value=g.mode;if([4,8,16].includes(g.bars))$('#gbars').value=g.bars;
 if(isObj(g.parts))for(const k of ['chords','bass','drums','melody','pad'])if(typeof g.parts[k]==='boolean')$('#gp-'+k).checked=g.parts[k];if(g.put==='add')$('#gput').value='add';if(g.play===false)$('#gplay').checked=false;if(nf(g.bpm,0,30,300))$('#gbpm').value=Math.round(g.bpm)}}catch{}
function openCompose(){document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id!=='dg')d.close()});if(!$('#dg').open)$('#dg').showModal()}
$('#compb').onclick=openCompose;
$('#gform').addEventListener('submit',e=>{e.preventDefault();const style=$('#gstyle').value,o={style,key:+$('#gkey').value,mode:$('#gmode').value,bars:+$('#gbars').value,bpm:clamp(Math.round(+$('#gbpm').value)||GSTY[style].bpm,30,300),
  parts:Object.fromEntries(['chords','bass','drums','melody','pad'].map(k=>[k,$('#gp-'+k).checked])),put:$('#gput').value,play:$('#gplay').checked,seed:(Math.random()*4294967296)>>>0};
 if(!Object.values(o.parts).some(Boolean))return toast('Pick at least one part');
 try{localStorage.setItem(GKEY,JSON.stringify({...o,seed:undefined}))}catch{}
 const {trs,prog}=compose(o);if(T.on)stop();panic();
 if(o.put==='add'){const room=MAXTR-S.tracks.length;if(room<trs.length)return toast('There is not enough room for '+trs.length+' more tracks');pushUndo();S.sel=S.tracks.length;S.tracks.push(...trs)}
 else{pushUndo();S.tracks=trs;S.sel=0}
 {const fk=flatKey(o.key,o.mode)?FLATS:NAMES;S.chords=[];for(let b=0;b<o.bars;b++){const pcs=gChord(prog[b%prog.length],o.mode,!!GSTY[o.style].sev),r=(pcs[0]+o.key)%12,iv=pcs.map(p=>((p-pcs[0])%12+12)%12).join();S.chords.push({t:b*4,n:fk[r]+(CQ.find(c=>c[1].join()===iv)?.[0]??'')})}}
 const mi=S.tracks.indexOf(trs.find(t=>t.name==='Melody')||trs[0]);if(mi>=0)S.sel=mi;
 S.bpm=o.bpm;S.sig=4;S.loop={on:true,a:0,b:o.bars*4};S.head=0;S.perf.root=NAMES[o.key];S.perf.scale=o.mode==='maj'?'Major':'Natural minor';
 $('#dg').close();afterLoad();R.x0=0;drawRoll();renderModes();
 const rn=['','I','II','III','IV','V','VI','VII'],deg=prog.map(d=>o.mode==='min'&&[1,4].includes(d)?rn[d].toLowerCase():o.mode==='maj'&&[2,3,6].includes(d)?rn[d].toLowerCase():rn[d]).join(' – ');
 toast(`${o.style} in ${NAMES[o.key]} ${o.mode==='maj'?'major':'minor'}, ${o.bars} bars: ${deg}. Undo brings back what you had.`,true);if(o.play)play(false)});
/* ---------- live playing: quick sounds, split and layer, backing band, stage view ---------- */
GDP.ballad={36:'x.......x.......',37:'....x.......x...',42:'x...x...x...x...'};
GDP.funk={36:'x..x......x..x..',38:'....x..x.x..x..x',42:'x.x.x.x.x.x.x.x.',46:'.......x........'};
GBP.funk=[[0,.4,0],[.75,.25,12],[1.5,.4,0],[2,.3,7],[2.75,.25,10],[3.25,.25,12],[3.5,.4,0]];
GBP.walk=[[0,.45,0],[.5,.45,4],[1,.45,7],[1.5,.45,9],[2,.45,10],[2.5,.45,9],[3,.45,7],[3.5,.45,4]];
const BSTY={
 'Pop':{dp:'pop',bp:'pop',kit:'Drum Kit',bass:'Synth Bass',keys:'Grand Piano',cr:'pop'},
 'Rock':{dp:'rock',bp:'eighth',kit:'Drum Kit',bass:'Synth Bass',keys:'Bright Piano',cr:'eighth'},
 'Ballad':{dp:'ballad',bp:'whole',kit:'Tight Kit',bass:'Sub Bass',keys:'Electric Piano',cr:'half'},
 'Funk':{dp:'funk',bp:'funk',kit:'Tight Kit',bass:'Synth Bass',keys:'Electric Piano',cr:'pump'},
 'Shuffle':{dp:'rock',bp:'walk',kit:'Drum Kit',bass:'Synth Bass',keys:'Drawbar Organ',cr:'pump',sw:1/3},
 'Lo-fi':{dp:'lofi',bp:'lofi',kit:'Lo-fi Kit',bass:'Sub Bass',keys:'Rhodes Soft',cr:'strum',sw:1/3},
 'Hip-hop':{dp:'boom',bp:'808',kit:'808 Kit',bass:'808 Bass',keys:'Electric Piano',cr:'half',sw:.25},
 'EDM':{dp:'four',bp:'off',kit:'Tight Kit',bass:'Sub Bass',keys:'Supersaw',cr:'pump'},
 'House':{dp:'house',bp:'roll',kit:'House Kit',bass:'Rolling Bass',keys:'Club Stab',cr:'stab',sw16:.12},
 'Deep House':{dp:'house',bp:'off',kit:'House Kit',bass:'Rolling Bass',keys:'Deep Keys',cr:'pump',sw16:.18},
 'UK Garage':{dp:'garage',bp:'garage',kit:'House Kit',bass:'Sub Bass',keys:'Garage Organ',cr:'stab',sw16:.35}};
/* ---------- harmonize: chords for a tune you played (key from a Krumhansl profile, chords by a Viterbi search), then a band in a style ---------- */
const KSPM=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],KSPN=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
const HMC={maj:[[0,'maj'],[2,'min'],[4,'min'],[5,'maj'],[7,'maj'],[9,'min']],min:[[0,'min'],[3,'maj'],[5,'min'],[7,'maj'],[8,'maj'],[10,'maj']]};
/* how good each move is, by the chords' places in the list above (I ii iii IV V vi; i III iv V VI VII) */
const HMT={maj:{'0>3':.35,'0>4':.3,'0>5':.3,'0>1':.15,'1>4':.5,'1>3':.1,'2>5':.4,'2>3':.2,'3>4':.4,'3>0':.3,'3>1':.1,'4>0':.55,'4>5':.35,'4>3':-.1,'5>3':.4,'5>1':.35,'5>4':.15,'1>0':-.1},
 min:{'0>2':.35,'0>4':.3,'0>5':.25,'0>4b':0,'1>4':.3,'1>2':.2,'1>5':.2,'2>3':.45,'2>0':.3,'2>5':.25,'3>0':.55,'3>4':.35,'4>5':.35,'4>2':.3,'4>1':.25,'4>3':.2,'5>0':.4,'5>1':.4,'0>3':.3}};
function hmKey(notes){const h=new Array(12).fill(0);for(const n of notes)h[((n.n%12)+12)%12]+=Math.min(n.d,2)*(Math.abs(n.t-Math.round(n.t))<1e-6?1.3:1);
 const last=notes.reduce((a,n)=>n.t>a.t?n:a,notes[0]),corr=(p,r)=>{const xs=h.map((_,i)=>h[(i+r)%12]),mx=xs.reduce((a,b)=>a+b,0)/12,mp=p.reduce((a,b)=>a+b,0)/12;let s=0,sx=0,sp=0;for(let i=0;i<12;i++){s+=(xs[i]-mx)*(p[i]-mp);sx+=(xs[i]-mx)**2;sp+=(p[i]-mp)**2}return s/Math.sqrt(sx*sp||1)};
 let best=null;for(let r=0;r<12;r++)for(const [mode,p] of [['maj',KSPM],['min',KSPN]]){let sc=corr(p,r);if(((last.n-r)%12+12)%12===0)sc+=.08;if(!best||sc>best.sc)best={r,mode,sc}}return best}
/* chords for the tune: one or two a bar; returns [{t,d,r,q}] with r the root's pitch class */
function hmChords(notes,key,B,per){const sig=S.sig,seg=sig/per,N=B*per,cs=HMC[key.mode].map(([o,q])=>({r:(key.r+o)%12,q,pcs:new Set(QPC(q).map(x=>(x+key.r+o)%12))})),scale=new Set(SCM[key.mode].map(x=>(x+key.r)%12)),tr=HMT[key.mode];
 const em=[],has=[];for(let k=0;k<N;k++){const a=k*seg,b=a+seg;let tot=0;const e=cs.map(()=>0);
  for(const n of notes){const ov=Math.min(b,n.t+n.d,n.t+2)-Math.max(a,n.t);if(ov<=1e-6)continue;const pc=((n.n%12)+12)%12,w=ov*(Math.abs(n.t-a)<1e-6?1.6:Math.abs(n.t-Math.round(n.t))<1e-6?1.2:1);tot+=w;
   cs.forEach((c,i)=>{e[i]+=c.pcs.has(pc)?w*(pc===c.r?1.05:1):scale.has(pc)?-.3*w:-w})}
  has.push(tot>0);em.push(e.map(x=>tot?3*x/tot:0))}
 const NC=cs.length,sc=[],bp=[];for(let k=0;k<N;k++){sc.push(new Array(NC).fill(-1e9));bp.push(new Array(NC).fill(0));
  for(let j=0;j<NC;j++){const bonus=(k===0&&j===0?.8:0)+(k===N-1&&j===0?1.2:0)+(k===N-1-per&&per===1&&j===(key.mode==='maj'?4:3)?.3:0)+em[k][j];
   if(k===0){sc[k][j]=bonus;continue}for(let i=0;i<NC;i++){let t=i===j?(has[k]?-.05:.3):(tr[i+'>'+j]||0);if(i!==j&&per>1&&k%per)t-=.45;const v=sc[k-1][i]+t+bonus;if(v>sc[k][j]){sc[k][j]=v;bp[k][j]=i}}}}
 let j=sc[N-1].indexOf(Math.max(...sc[N-1]));const path=new Array(N);for(let k=N-1;k>=0;k--){path[k]=j;j=bp[k][j]}
 const out=[];path.forEach((j,k)=>{const c=cs[j],l=out[out.length-1];if(l&&l.r===c.r&&l.q===c.q)l.d+=seg;else out.push({t:k*seg,d:seg,r:c.r,q:c.q})});return out}
function hmBand(ev,style,B,parts){const st=BSTY[style]||BSTY.Pop,sig=S.sig,per=sig*4,trs=[],mk=(pn,nm,vol)=>{const t=mkTrack(fpatch(pn),nm);t.vol=vol;trs.push(t);return t};
 const at=t=>{let c=ev[0];for(const e of ev)if(e.t<=t+1e-6)c=e;return c},jit=v=>clamp(v+(Math.random()-.5)*.06,.05,1),last=B-1;
 const dr=parts.drums&&mk(st.kit,'Band drums',.8),bs=parts.bass&&mk(st.bass,'Band bass',.8),ch=parts.chords&&mk(st.keys,'Band chords',.6);let prevV=null;
 for(let b=0;b<B;b++)for(let s=0;s<per;s++){const x=s/4,t0=b*sig+x,tt=st.sw&&Math.abs((x%1)-.5)<1e-6?t0+.5*st.sw:st.sw16&&Math.abs((x%.5)-.25)<1e-6?t0+.25*st.sw16:t0,c=at(t0),iv=QIV[c.q]||QIV.maj,cc={root:c.r,iv};
  if(b===last){if(s)continue;if(dr){dr.notes.push({t:t0,n:47,v:.8,d:2},{t:t0,n:36,v:.92,d:.25})}if(bs){let r=36+c.r;if(r>43)r-=12;bs.notes.push({t:t0,n:r,v:.85,d:sig})}if(ch)gVoice(QPC(c.q),c.r,prevV,60).forEach(n=>ch.notes.push({t:t0,n,v:.6,d:sig-.05}));continue}
  const fill=b%8===7||b===last-1,fz=fill&&s>=per-4;
  if(dr){const pat=GDP[st.dp]||GDP.pop;if(s===0&&b%8===0)dr.notes.push({t:t0,n:47,v:b?.75:.82,d:1});
   for(const k in pat){if(pat[k][s%16]!=='x')continue;const n=+k;if(fz&&n!==36)continue;const on=s%4===0,v=n===36?.95:n===38?(on?.9:.42):n===39?.85:n===37?.7:n===46?.6:on?.66:s%2?.4:.55;dr.notes.push({t:tt,n,v:jit(v),d:.25})}
   if(fz){const j=s-(per-4);dr.notes.push({t:t0,n:[45,45,43,41][j],v:.7+j*.06,d:.25})}}
  if(bs){let r=36+(c.bass!=null&&Math.abs(c.t-t0)<.5?c.bass:c.r);if(r>43)r-=12;for(const[bx,len,biv]of GBP[st.bp]||GBP.pop)if(Math.abs(bx-x)<1e-6&&bx<sig){const nx=ev.find(e=>e.t>t0+1e-6);bs.notes.push({t:tt,n:r+mapIv(biv,cc),v:jit(x%1?.75:.88),d:Math.max(.1,Math.min(len,sig-bx,nx?nx.t-t0:len))})}}
  if(ch)for(const[cx,len,vm]of GCR[st.cr]||GCR.pop)if(Math.abs(cx-x)<1e-6&&cx<sig){const v=gVoice(QPC(c.q),c.r,prevV,60);prevV=v;const nx=ev.find(e=>e.t>t0+1e-6);v.forEach((n,j)=>ch.notes.push({t:tt+(st.cr==='strum'?j*.025:0),n,v:jit(.62*vm),d:Math.max(.1,Math.min(len,sig-cx,nx?nx.t-t0:len)-.05)}))}}
 return trs}
const HMK='keystage-harmonize';
function hmTune(){const c=cur();if(c&&!c.pseudo&&c.patch.engine!=='drums'&&c.notes.length&&!/^Band /.test(c.name))return c;return S.tracks.find(t=>t.patch.engine!=='drums'&&t.notes.length&&!/^Band /.test(t.name))||null}
function openHarm(src){const mel=S.tracks.filter(t=>!t.pseudo&&t.patch.engine!=='drums'&&t.notes.length&&!/^Band /.test(t.name)),marks=S.chords.length>0;
 if(!mel.length&&!marks)return toast('Record or write a tune, or type some chords (Track → Type a chord chart): Keystage adds a band to either');
 const tu=hmTune();$('#hmtr').innerHTML=(marks?`<option value="marks">No tune: play the song's chords (${S.chords.length})</option>`:'')+mel.map(t=>`<option value="${t.id}">${esc(t.name)} (${t.notes.length} notes)</option>`).join('');$('#hmtr').value=src==='marks'&&marks||!tu?'marks':String(tu.id);
 $('#hmsty').innerHTML=Object.keys(BSTY).map(s=>`<option>${s}</option>`).join('');let o={};try{o=JSON.parse(localStorage.getItem(HMK)||'{}')||{}}catch{}if(BSTY[o.style])$('#hmsty').value=o.style;if(o.per===2)$('#hmper').value='2';
 for(const k of ['chords','bass','drums'])$('#hm-'+k).checked=o.parts?.[k]!==false;hmKeyUI();document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dhm').showModal()}
/* the song's chord marks as chord events up to the end of the song (marks that are not chords are skipped) */
function hmMarks(){const cs=S.chords.slice().sort((a,b)=>a.t-b.t).map(c=>({t:c.t,c:chordParse(String(c.n).replace(/\s+/g,''))})).filter(x=>x.c),end=Math.max(songEnd(),cs.length?Math.floor(cs[cs.length-1].t/S.sig+1)*S.sig:0);
 return{ev:cs.map((x,i)=>({t:x.t,d:(cs[i+1]?.t??end)-x.t,r:x.c.r,q:x.c.q,bass:x.c.bass})),B:Math.max(1,Math.ceil(end/S.sig-1e-6))}}
function hmKeyUI(){const mk=$('#hmtr').value==='marks';$('#hmkeyl').hidden=mk;$('#hmperl').hidden=mk;const tr=S.tracks.find(t=>String(t.id)===$('#hmtr').value);if(!tr)return;const k=hmKey(tr.notes);
 $('#hmkey').innerHTML='<option value="auto">Found: '+(flatKey(k.r,k.mode)?FLATS:NAMES)[k.r]+(k.mode==='maj'?' major':' minor')+'</option>'+[...Array(12)].flatMap((_,r)=>[['maj',' major'],['min',' minor']].map(([m,l])=>`<option value="${r}:${m}">${(flatKey(r,m)?FLATS:NAMES)[r]+l}</option>`)).join('')}
$('#hmtr').onchange=hmKeyUI;
function hmFromMarks(){const{ev,B}=hmMarks();if(!ev.length)return toast('None of the chord marks is a chord Keystage knows');const style=$('#hmsty').value,parts=Object.fromEntries(['chords','bass','drums'].map(k=>[k,$('#hm-'+k).checked]));
 try{localStorage.setItem(HMK,JSON.stringify({style,per:+$('#hmper').value,parts}))}catch{}
 const keep=S.tracks.filter(t=>!/^Band (chords|bass|drums)$/.test(t.name)),nb=hmBand(ev,style,B,parts);if(keep.length+nb.length>MAXTR)return toast('There is not enough room for '+nb.length+' more tracks');
 if(T.on)stop();panic();pushUndo();const sel=cur();S.tracks=[...keep,...nb];S.tracks.forEach((t,i)=>{if(nb.includes(t))t.color=COLORS[(i+2)%COLORS.length]});S.sel=Math.max(0,S.tracks.indexOf(sel));nb.forEach(t=>{applyBus(t);gmNeed(t.patch)});
 $('#dhm').close();S.head=0;renderAll();drawRoll();save();toast(`${style} band playing the song's ${ev.length} chord${ev.length>1?'s':''} over ${B} bars. Undo takes it away.`,true);if($('#hmplay').checked)play(false)}
$('#hmform').addEventListener('submit',e=>{e.preventDefault();if($('#hmtr').value==='marks')return hmFromMarks();const tr=S.tracks.find(t=>String(t.id)===$('#hmtr').value);if(!tr||!tr.notes.length)return;
 const style=$('#hmsty').value,per=+$('#hmper').value===2?2:1,parts=Object.fromEntries(['chords','bass','drums'].map(k=>[k,$('#hm-'+k).checked])),kv=$('#hmkey').value;
 const key=kv==='auto'?hmKey(tr.notes):{r:+kv.split(':')[0],mode:kv.split(':')[1]};
 try{localStorage.setItem(HMK,JSON.stringify({style,per,parts}))}catch{}
 const end=tr.notes.reduce((m,n)=>Math.max(m,n.t+n.d),0),B=Math.max(1,Math.ceil((end-1e-6)/S.sig)),ev=hmChords(tr.notes,key,B,per);
 const keep=S.tracks.filter(t=>!/^Band (chords|bass|drums)$/.test(t.name)),nb=hmBand(ev,style,B,parts);if(keep.length+nb.length>MAXTR)return toast('There is not enough room for '+nb.length+' more tracks');
 if(T.on)stop();panic();pushUndo();const selT=tr;S.tracks=[...keep,...nb];S.tracks.forEach((t,i)=>{if(nb.includes(t))t.color=COLORS[(i+2)%COLORS.length]});S.sel=S.tracks.indexOf(selT);
 const fk=flatKey(key.r,key.mode)?FLATS:NAMES,nm=c=>fk[c.r]+(QN[c.q]??'');S.chords=S.chords.filter(c=>c.t>=B*S.sig-1e-6).concat(ev.map(c=>({t:c.t,n:nm(c)}))).sort((a,b)=>a.t-b.t);
 S.perf.root=NAMES[key.r];S.perf.scale=key.mode==='maj'?'Major':'Natural minor';nb.forEach(t=>{applyBus?.(t);gmNeed(t.patch)});
 $('#dhm').close();S.loop={on:true,a:0,b:B*S.sig};S.head=0;renderAll();renderModes();drawRoll();save();
 toast(`${fk[key.r]} ${key.mode==='maj'?'major':'minor'}: ${ev.slice(0,8).map(nm).join(' – ')}${ev.length>8?' …':''}. ${style} band added under your tune. Undo takes it away.`,true);if($('#hmplay').checked)play(false)});

const LIVEK='keystage-live',fpatch=n=>cleanPatch(structuredClone(FACTORY.find(p=>p.name===n)||FACTORY[0]));
const LV={slots:['Grand Piano','Electric Piano','Drawbar Organ','Strings','Warm Pad','Synth Lead','Brass','Nylon Guitar'].map(fpatch),band:{style:'Pop',dr:true,bs:true,ch:false,vol:.8},stage:false};
try{const o=JSON.parse(localStorage.getItem(LIVEK)||'{}');if(isObj(o)){if(Array.isArray(o.slots))o.slots.slice(0,8).forEach((p,i)=>{if(isObj(p))LV.slots[i]=cleanPatch(p)});
 if(isObj(o.band)){const b=o.band;if(Object.hasOwn(BSTY,b.style))LV.band.style=b.style;['dr','bs','ch'].forEach(k=>{if(typeof b[k]==='boolean')LV.band[k]=b[k]});LV.band.vol=nf(b.vol,.8,0,1.25)}LV.stage=o.stage===true}}catch{}
const saveLive=()=>{try{localStorage.setItem(LIVEK,JSON.stringify(LV))}catch{}};
function livePerf(src,o){if(isObj(src)){if(['off','split','layer'].includes(src.split))o.split=src.split;if(typeof src.sp2n==='string'&&FACTORY.some(f=>f.name===src.sp2n))o.sp2n=src.sp2n;
 const a=src.spAt,b=src.sp2o;if(Number.isInteger(a)&&(a===0||a>=36&&a<=84))o.spAt=a;if(Number.isInteger(b)&&b>=-2&&b<=2)o.sp2o=b}return o}

/* sound-only "tracks" that play live (second sound, band, phones); they get a mixer bus but are not part of the song */
function pseudo(o){if(A.mix&&o.mix!==A.mix){o.mix=A.mix;A.mix.setBus(o,true)}return o}
/* when recording, a live part's notes go into a song track of the same name, made on first use */
function partTrack(name,patch,vol=.85){let t=S.tracks.find(x=>x.name===name);if(t)return t;if(S.tracks.length>=MAXTR)return null;if(!pushed){pushUndo();pushed=true}
 t=mkTrack(patch,name);t.vol=vol;S.tracks.push(t);applyBus(t);renderTracks();return t}
const L2O={id:'L2',pseudo:true,name:'Second sound',patch:null,vol:.85,recTrack(){return partTrack((S.perf.split==='split'?'Left hand · ':'Layer · ')+this.patch.name,this.patch)}};
function L2(){if(L2O.patch?.name!==S.perf.sp2n){L2O.patch=fpatch(S.perf.sp2n);L2O.mix=null}return pseudo(L2O)}
const splitAt=()=>S.perf.spAt||baseNote()+12;
function splitMark(){const on=S.perf.split==='split',at=splitAt();for(let n=21;n<=108;n++){const e=KEYEL[n];if(!e)continue;e.classList.toggle('lz',on&&n<at);e.classList.toggle('spl',on&&n===at)}}
function setSplit(v){[...held.keys()].forEach(release);S.perf.split=v;
 if(v==='layer'&&S.perf.sp2n==='Synth Bass')S.perf.sp2n='Strings';if(v==='split'&&S.perf.sp2n==='Strings')S.perf.sp2n='Synth Bass';
 save();renderModes();liveUI();if(S.tab==='play')renderRack();
 if(v==='split')toast(`Split: ${S.perf.sp2n} plays below ${nn(splitAt())}. Change the sound and the split point on the Play tab.`);
 else if(v==='layer')toast(`Layer: ${S.perf.sp2n} plays along with every note. Change it on the Play tab.`)}

/* quick sound slots: F2 to F9 switch, Shift+F-key or right-click stores the current sound */
function slotsUI(){const el=$('#slots');if(!el)return;const nm=cur()?.patch.name;
 el.innerHTML=LV.slots.map((p,i)=>`<button class="slot${p.name===nm?' on':''}" data-s="${i}" title="F${i+2}: play ${esc(p.name)}. Shift+F${i+2} or right-click: keep the current sound here instead"><kbd>F${i+2}</kbd><span>${esc(p.name)}</span></button>`).join('')}
function slotKey(i,store){const tr=cur();if(!tr||!LV.slots[i])return;
 if(store){LV.slots[i]=cleanPatch(structuredClone(tr.patch));saveLive();slotsUI();toast(`${tr.patch.name} is now on F${i+2}`);return}
 if(tr.patch.name!==LV.slots[i].name||JSON.stringify(tr.patch)!==JSON.stringify(LV.slots[i]))loadPatch(LV.slots[i])}
function stepSound(d){const tr=cur();if(!tr)return;const list=FACTORY.filter(p=>inCat(p,pcat)),i=list.findIndex(p=>p.name===tr.patch.name);
 const p=list[((i<0?(d>0?-1:0):i)+d+list.length)%list.length];loadPatch(p);toast(p.name+(pcat?' · '+PCATS[pcat]:''))}
$('#slots').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;b.blur();slotKey(+b.dataset.s,e.shiftKey)});
$('#slots').addEventListener('contextmenu',e=>{const b=e.target.closest('[data-s]');if(!b)return;e.preventDefault();slotKey(+b.dataset.s,true)});

/* chord recognition for the band: what the chord hand holds (left of the split when split is on) */
const CQ=[['',[0,4,7]],['m',[0,3,7]],['7',[0,4,7,10]],['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['dim',[0,3,6]],['sus4',[0,5,7]],['sus2',[0,2,7]],['aug',[0,4,8]],['6',[0,4,7,9]],['m6',[0,3,7,9]],['m7♭5',[0,3,6,10]],['dim7',[0,3,6,9]]];
function detectChord(notes){if(!notes.length)return null;const lo=Math.min(...notes),pcs=[...new Set(notes.map(n=>((n%12)+12)%12))];
 if(pcs.length===1)return{root:pcs[0],q:'',iv:[0,4,7]};let best=null,bs=-1e9;
 for(const r of pcs){const iv=new Set(pcs.map(p=>(p-r+12)%12));for(const[q,t]of CQ){const hit=t.filter(x=>iv.has(x)).length;if(hit<2)continue;const miss=t.length-hit,no5=miss>0&&t.includes(7)&&!iv.has(7);
  const s=hit*2-(miss-(no5?1:0))*3-(no5?1:0)-(iv.size-hit)*2+(r===lo%12?1:0)-(t.length>3?.5:0);if(s>bs){bs=s;best={root:r,q,iv:t}}}}
 return best}
const chordName=c=>c?NAMES[c.root]+c.q:'—';
function chordNotes(){const out=[],sp=S.perf.split==='split';downN.forEach(e=>{if(!sp||e.left)out.push(...e.n)});return out}
function bandHear(){if(BAND.prog)return;const ns=chordNotes();if(!ns.length)return;const c=detectChord(ns);if(c){BAND.chord=c;chordUI()}if(BAND.armed)bandStart()}

/* backing band: drums, bass and keys that follow your chords */
const BAND={on:false,armed:false,t0:0,k:0,sd:0,timer:null,chord:null,prog:null,fillBar:false,fillReq:false,crash:false,prevV:null};
const BTR={dr:{id:'BD',name:'Band drums',patch:null,vol:.85},bs:{id:'BB',name:'Band bass',patch:null,vol:.85},ch:{id:'BK',name:'Band keys',patch:null,vol:.6}};
function bandPatches(){const st=BSTY[LV.band.style]||BSTY.Pop;[['dr',st.kit],['bs',st.bass],['ch',st.keys]].forEach(([k,n])=>{const o=BTR[k];if(o.patch?.name!==n){o.patch=fpatch(n);o.mix=null}});bandVol()}
function bandVol(){const base={dr:.85,bs:.85,ch:.6};for(const k in BTR){BTR[k].vol=base[k]*LV.band.vol;BTR[k].mix=null;if(BTR[k].patch)pseudo(BTR[k])}}
function bandToggle(force){const want=force??!(BAND.on||BAND.armed);if(!want){bandStop();return}if(BAND.on)return;audio();bandPatches();
 if(BAND.prog||chordNotes().length){if(!BAND.prog)bandHear();bandStart()}
 else{BAND.armed=true;bandUI();toast(S.perf.split==='split'?'The band starts with the first chord you play left of the split.':'The band starts with the first chord you play.')}}
function bandStart(){const ctx=audio();bandPatches();BAND.on=true;BAND.armed=false;BAND.sd=15/S.bpm;let t0=ctx.currentTime+.03;
 if(T.on){const b=beatAt(t0),nb=Math.ceil(b/S.sig-1e-6)*S.sig;t0=Math.max(t0,timeAt(nb))}
 BAND.t0=t0;BAND.k=0;BAND.crash=true;BAND.fillBar=BAND.fillReq=false;BAND.prevV=null;clearInterval(BAND.timer);BAND.timer=setInterval(bandTick,25);bandTick();bandUI()}
function bandHalt(){clearInterval(BAND.timer);const was=BAND.on||BAND.armed;BAND.on=BAND.armed=false;if(was)bandUI()}
function bandStop(){if(BAND.on&&A.ctx&&LV.band.dr){const t=A.ctx.currentTime+.02;bandNote('dr',47,.75,t,2,true);bandNote('dr',36,.9,t,.5,true)}bandHalt()}
function bandFill(){if(!BAND.on){toast('Start the band first (the ` key)');return}const per=S.sig*4,s=Math.floor((A.ctx.currentTime-BAND.t0)/BAND.sd)%per;if(s<per-5)BAND.fillBar=true;else BAND.fillReq=true}
function bandTick(){const ctx=A.ctx;if(!BAND.on||!ctx)return;const sd=15/S.bpm;if(Math.abs(sd-BAND.sd)>1e-9){const tk=BAND.t0+BAND.k*BAND.sd;BAND.sd=sd;BAND.t0=tk-BAND.k*sd}
 const now=ctx.currentTime;if(BAND.t0+BAND.k*sd<now-.2)BAND.k=Math.ceil((now-BAND.t0)/sd);
 while(BAND.t0+BAND.k*sd<now+.12){bandStep(BAND.k,BAND.t0+BAND.k*sd,sd);BAND.k++}}
function bandNote(part,n,v,t,beats,live){const o=pseudo(BTR[part]);let rt=null,b=0;
 if(T.on&&!live){b=beatAt(t);const tr=S.tracks.find(x=>x.name===o.name);if(tr&&audible(tr)&&tr.notes.some(q=>q.n===n&&Math.abs(q.t-b)<.03))return;
  if(T.rec&&b>=T.recStart-.01&&!(T.punch&&b>=T.punch.b))rt=tr||partTrack(o.name,o.patch,o.vol)}
 startVoice(o,n,v,t).stop(t+beats*60/S.bpm);if(rt)addRec(rt,{t:b,n,v,d:beats})}
const mapIv=(iv,c)=>iv===3||iv===4?c.iv[1]:iv===7?(c.iv[2]??7):iv===15||iv===16?c.iv[1]+12:iv;
function bandStep(k,t,sd){const st=BSTY[LV.band.style]||BSTY.Pop,per=S.sig*4,bar=Math.floor(k/per),s=k%per,x=s/4,beat=sd*4;let crash=false;if(s%4===0&&!T.on&&A.mix)A.mix.duck(t,beat);
 if(s===0){if(BAND.prog){BAND.chord=BAND.prog[bar%BAND.prog.length];chordUI()}crash=BAND.crash||BAND.fillBar;BAND.crash=false;BAND.fillBar=BAND.fillReq||bar%8===7;BAND.fillReq=false}
 const tt=st.sw&&Math.abs((x%1)-.5)<1e-6?t+.5*st.sw*beat:st.sw16&&Math.abs((x%.5)-.25)<1e-6?t+.25*st.sw16*beat:t,fill=BAND.fillBar&&s>=per-4,c=BAND.chord;
 if(LV.band.dr){const pat=GDP[st.dp]||GDP.pop;if(crash)bandNote('dr',47,.78,t,1);
  for(const key in pat){if(pat[key][s%16]!=='x')continue;const n=+key;if(fill&&n!==36)continue;const on=s%4===0;
   const v=n===36?.95:n===38?(on?.9:.42):n===39?.85:n===37?.7:n===46?.6:on?.66:s%2?.4:.55;bandNote('dr',n,clamp(v+(Math.random()-.5)*.06,.05,1),tt,.25)}
  if(fill){const j=s-(per-4);bandNote('dr',[45,45,43,41][j],.7+j*.06,t,.25)}}
 if(LV.band.bs&&c){let r=36+c.root;if(r>43)r-=12;for(const[bx,len,iv]of GBP[st.bp]||GBP.pop)if(Math.abs(bx-x)<1e-6&&bx<S.sig)bandNote('bs',r+mapIv(iv,c),x%1?.75:.88,tt,Math.min(len,S.sig-bx))}
 if(LV.band.ch&&c)for(const[cx,len,vm]of GCR[st.cr]||GCR.pop)if(Math.abs(cx-x)<1e-6&&cx<S.sig){const v=gVoice(c.iv,c.root,BAND.prevV,60);BAND.prevV=v;v.forEach((n,j)=>bandNote('ch',n,.6*vm,tt+(st.cr==='strum'?j*.025:0),Math.max(.1,Math.min(len,S.sig-cx)-.05)))}}
function chordUI(){const e=$('#bchord');if(e)e.textContent=chordName(BAND.chord)}
function bandUI(){const b=$('#bgo');b.textContent=BAND.on?'Stop band':BAND.armed?'Waiting for a chord':'Start band';b.classList.toggle('on',BAND.on);b.classList.toggle('arm',BAND.armed);$('#bsty').value=LV.band.style;chordUI()}
$('#bsty').innerHTML=Object.keys(BSTY).map(s=>`<option>${s}</option>`).join('');
$('#bsty').onchange=e=>{LV.band.style=e.target.value;saveLive();if(BAND.on)bandPatches();e.target.blur();if(S.tab==='play')renderRack()};
$('#bgo').onclick=e=>{e.currentTarget.blur();bandToggle()};$('#bfill').onclick=e=>{e.currentTarget.blur();bandFill()};
$('#spm').onchange=e=>{setSplit(e.target.value);e.target.blur()};

/* settings for split, layer and band on the Play tab */
function liveGroups(box){const sel=(label,opts,val,on)=>{const l=document.createElement('label');l.className='fs';l.innerHTML='<span></span><select></select>';l.firstChild.textContent=label;const s=l.lastChild;
  opts.forEach(([v,t])=>{const o=document.createElement('option');o.value=String(v);o.textContent=t;s.appendChild(o)});s.value=String(val);s.onchange=()=>on(s.value);return l};
 const grp=title=>{const g=document.createElement('div');g.className='grp';g.innerHTML='<h3></h3><div class="kn"></div>';g.firstChild.textContent=title;box.appendChild(g);return g.lastChild};
 let kn=grp('Split and layer');
 kn.appendChild(sel('Mode',[['off','Off'],['split','Split'],['layer','Layer']],S.perf.split,setSplit));
 kn.appendChild(sel('Second sound',FACTORY.map(p=>[p.name,p.name]),S.perf.sp2n,v=>{[...held.keys()].forEach(release);S.perf.sp2n=v;save();renderModes()}));
 const pts=[[0,'Q key (follows octave)']];for(let n=36;n<=84;n++)pts.push([n,nn(n)]);
 kn.appendChild(sel('Split at',pts,S.perf.spAt,v=>{[...held.keys()].forEach(release);S.perf.spAt=+v;splitMark();save();renderModes()}));
 kn.appendChild(sel('Second sound octave',[-2,-1,0,1,2].map(o=>[o,(o>0?'+':'')+o]),S.perf.sp2o,v=>{S.perf.sp2o=+v;save()}));
 kn=grp('Backing band');
 kn.appendChild(sel('Style',Object.keys(BSTY).map(s=>[s,s]),LV.band.style,v=>{LV.band.style=v;saveLive();if(BAND.on)bandPatches();bandUI()}));
 [['dr','Drums'],['bs','Bass'],['ch','Keys']].forEach(([k,t])=>kn.appendChild(sel(t,[['1','On'],['0','Off']],LV.band[k]?1:0,v=>{LV.band[k]=v==='1';saveLive()})));
 kn.appendChild(knob(['vol','Band volume',0,1.25,.8,{u:'%'}],LV.band,()=>{bandVol();saveLive()},false));
 const p=document.createElement('p');p.className='note gn';p.textContent='The band follows the chord you hold (left of the split when split is on) and keeps playing it until you change chord. Start or stop it with the ` key, add a drum fill with Shift+`. Notes you play while recording, band included, go into tracks you can edit.';box.appendChild(p)}

/* stage view: the keyboard and live controls, large, without the editor */
function stageUI(){document.body.classList.toggle('stage',LV.stage);$('#stageb').classList.toggle('on',LV.stage);$('#stageb').textContent=LV.stage?'Exit stage view':'Stage view'}
function toggleStage(){LV.stage=!LV.stage;saveLive();stageUI();requestAnimationFrame(()=>{keyLabels();fitRoll();drawRoll()})}
$('#stageb').onclick=e=>{e.currentTarget.blur();toggleStage()};
function liveUI(){phoneUI();slotsUI();$('#spm').value=S.perf.split;splitMark();bandUI();stageUI()}
/* ---------- learning path: lessons that light the next keys, wait for you or keep time, and remember your stars ---------- */
const ODE='E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2';
const UNITS=[
 {t:'Find your way around',d:'Where the notes are, and how the keys are named.',ls:[
  {id:'c',t:'Middle C',x:'C is the white key just left of each pair of black keys. Middle C is the one near the middle of the piano. Play it four times.',n:'C4 C4 C4 C4'},
  {id:'cg',t:'C to G',x:'Five white keys in a row: C D E F G. Put one finger on each, thumb on C, and walk up and back down.',n:'C4 D4 E4 F4 G4 G4 F4 E4 D4 C4:2'},
  {id:'oct',t:'All the white keys',x:'After G come A and B, then C again, one octave higher. The names repeat every 8 white keys.',n:'C4 D4 E4 F4 G4 A4 B4 C5:2 C5 B4 A4 G4 F4 E4 D4 C4:2'},
  {id:'blk',t:'The black keys',x:'Black keys come in groups of two and three. Each takes its name from a neighbour: C♯ is just above C, D♯ just above D, and so on.',n:'C#4 D#4 F#4 G#4 A#4 A#4 G#4 F#4 D#4 C#4:2'}]},
 {t:'First melodies',d:'Well-known tunes that sit under one hand.',ls:[
  {id:'mary',t:'Mary Had a Little Lamb',x:'Three notes: E, D and C. Your hand stays still; only the fingers move.',n:'E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4',bpm:100},
  {id:'ode',t:'Ode to Joy',x:'Beethoven\'s melody uses five notes, C to G. Watch for the two places where a note is held a little longer.',n:ODE,bpm:96},
  {id:'twk',t:'Twinkle, Twinkle, Little Star',x:'This one jumps from C up to G; stretch your hand so your little finger can reach A.',n:'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2',bpm:100},
  {id:'fj',t:'Frère Jacques',x:'Each line plays twice. The fast part near the end is four short notes; in "Learn the notes" you can take your time.',n:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2',bpm:100},
  {id:'jb',t:'Jingle Bells',x:'The chorus. Many repeated notes: lift your finger a little between them so each one sounds.',n:'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2',bpm:110}]},
 {t:'Scales',d:'The ladders melodies are built from. Scales train your fingers and your ear.',ls:[
  {id:'scc',t:'C major scale',x:'All white keys from C to C. Tip: play C D E with fingers 1 2 3, tuck your thumb under for F, then go on to C.',n:'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:2'},
  {id:'scg',t:'G major scale',x:'Start on G. Every note is white except F♯, the black key just above F.',n:'G3 A3 B3 C4 D4 E4 F#4 G4 F#4 E4 D4 C4 B3 A3 G3:2'},
  {id:'sca',t:'A minor scale',x:'All white keys again, but starting on A. Same keys as C major, a darker mood.',n:'A3 B3 C4 D4 E4 F4 G4 A4 G4 F4 E4 D4 C4 B3 A3:2'},
  {id:'pen',t:'Minor pentatonic',x:'Five notes, A C D E G, that sound good over almost anything in A minor. Remember them: you will improvise with them later.',n:'A3 C4 D4 E4 G4 A4 G4 E4 D4 C4 A3:2'},
  {id:'blu',t:'Blues scale',x:'The pentatonic plus one extra "blue" note, F♯ here. Starting on C: C E♭ F F♯ G B♭ C.',n:'C4 Eb4 F4 F#4 G4 Bb4 C5 Bb4 G4 F#4 F4 Eb4 C4:2'}]},
 {t:'Chords',d:'Several notes together. Hold all the keys of a chord at the same time.',ls:[
  {id:'chc',t:'The C chord',x:'C, E and G together: skip a white key between each. Press all three at once and hold them.',n:'C4+E4+G4:2 C4+E4+G4:2 C4+E4+G4:2 C4+E4+G4:2',m:'wait'},
  {id:'chfg',t:'F and G chords',x:'F is F A C, played here as C F A; G is G B D, played here as B D G. Your hand hardly moves.',n:'C4+E4+G4:2 C4+F4+A4:2 B3+D4+G4:2 C4+E4+G4:2 C4+F4+A4:2 B3+D4+G4:2 C4+E4+G4:4',m:'wait'},
  {id:'cham',t:'A minor chord',x:'A C E: a minor chord. Compare its colour with C major, which shares two of its notes.',n:'A3+C4+E4:2 C4+E4+G4:2 A3+C4+E4:2 C4+E4+G4:2',m:'wait'},
  {id:'prog',t:'The four-chord song',x:'C, G, A minor, F: the chords behind hundreds of pop songs. Hold each one for a whole bar.',n:'C4+E4+G4:4 B3+D4+G4:4 A3+C4+E4:4 A3+C4+F4:4 C4+E4+G4:4 B3+D4+G4:4 A3+C4+E4:4 A3+C4+F4:4',bpm:90}]},
 {t:'Rhythm and timing',d:'Playing in time. These lessons count you in and score how close you are to the beat.',ls:[
  {id:'beat',t:'A steady beat',x:'One note on every click. Listen to the count-in, then play with the clicks, not after them.',n:'C4 C4 C4 C4 E4 E4 E4 E4 G4 G4 G4 G4 C5:4',m:'time',bpm:80},
  {id:'long',t:'Long notes',x:'Half notes last two beats, whole notes four. Count while you hold them.',n:'C4:2 E4:2 G4:4 E4:2 D4:2 C4:4',m:'time',bpm:84},
  {id:'eig',t:'Eighth notes',x:'Two notes on each beat: "one-and two-and". Keep them even.',n:'C4:.5 D4:.5 E4:.5 F4:.5 G4:2 G4:.5 F4:.5 E4:.5 D4:.5 C4:2',m:'time',bpm:76},
  {id:'rst',t:'Rests',x:'Silence counts too. Where there is a gap, wait a beat and keep counting.',n:'C4 r C4 r E4 E4 r:2 G4 r G4 r C5:2',m:'time',bpm:84},
  {id:'odet',t:'Ode to Joy, in time',x:'The melody you learned, now with the clicks. Slow the tempo down if you need to.',n:ODE,m:'time',bpm:84}]},
 {t:'Two hands',d:'Left hand low, right hand high, together.',ls:[
  {id:'bm',t:'Bass and melody',x:'Your left hand plays one low note with some of the melody notes. Press the two together.',n:'C3+E4 E4 G3+F4 G4 C3+G4 F4 G3+E4 D4 C3+C4 C4 G3+D4 E4 C3+E4:1.5 D4:.5 G3+D4:2',bpm:84},
  {id:'brk',t:'Broken chords',x:'Play the notes of a chord one after another, low to high: a gentle accompaniment pattern.',n:'C3 G3 E4 G3 C3 G3 E4 G3 A2 E3 C4 E3 F2 C3 A3 C3 G2 D3 B3 D3 C3:4',bpm:96},
  {id:'ag',t:'Amazing Grace',x:'A slow song in three: count "one two three" in each bar. Left hand adds the low notes.',n:'D4 G2+G4:2 B4:.5 G4:.5 B4:2 A4 C3+G4:2 E4 G2+D4:2 D4 G2+G4:2 B4:.5 G4:.5 B4:2 A4 D3+D5:3',bpm:72,sig:3}]},
 {t:'Make music',d:'Play with the backing band and make up your own lines.',ls:[
  {id:'band',t:'Chords with the band',x:'The band follows the chord you hold. Play each chord and keep holding it until the next one lights up; the band changes with you.',n:'C3+E3+G3:4 B2+D3+G3:4 A2+C3+E3:4 A2+C3+F3:4 C3+E3+G3:4 B2+D3+G3:4 A2+C3+E3:4 A2+C3+F3:4',m:'wait',band:'Pop'},
  {id:'impro',t:'Improvise with the band',x:'The band plays A minor, G and F. Make up a melody using only the marked keys, the A minor pentatonic. There are no wrong rhythms: try short and long notes, repeat ideas, leave gaps.',kind:'free',goal:48,band:'Lo-fi',root:'A',scale:'Minor pentatonic',prog:[[9,'m'],[7,''],[5,''],[7,'']],bpm:84}]}];
const LKEY='keystage-learn';let LP={};try{const o=JSON.parse(localStorage.getItem(LKEY)||'{}');if(isObj(o))LP=o}catch{}
const LALL=UNITS.flatMap(u=>u.ls);
const noteNum=x=>{const m=/^([A-G])(#|b)?(\d)$/.exec(x);return 12*(+m[3]+1)+[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(m[1])]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
function parseL(s){const steps=[];let t=0;for(const tok of s.trim().split(/\s+/)){const[a,d0]=tok.split(':'),d=d0?+d0:1;if(a!=='r')steps.push({n:a.split('+').map(noteNum),t,d});t+=d}return steps}
const best=id=>Math.max(LP[id]?.w||0,LP[id]?.t||0,LP[id]?.f||0);
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);

const LS={on:false,les:null,steps:[],mode:'wait',i:0,miss:0,down:new Map(),run:null,saved:null,bpm:80,timers:[],tick:null,fin:false};
function pcKey(n){const b=baseNote(),i=n-b;return i>=12&&i<12+UPC.length?UPC[i-12]:i>=0&&i<LOWC.length?LOWC[i]:''}
function fitOct(steps){const all=steps.flatMap(s=>s.n);if(!all.length)return;const lo=Math.min(...all),hi=Math.max(...all);let bo=null,bs=-1;
 for(let o=0;o<=7;o++){const b=12*(o+1);if(lo<b||hi>b+31)continue;const s=all.filter(n=>n>=b+12).length;if(s>=bs){bs=s;bo=o}}
 if(bo===null)bo=clamp(Math.floor(lo/12)-1,0,7);if(bo!==S.oct){S.oct=bo;keyLabels()}}
function lessonStart(les,custom){if(T.on)stop();panic();bandHalt();lessonClean();document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 if(cur()?.patch.engine==='drums'){const i=S.tracks.findIndex(t=>t.patch.engine!=='drums');if(i>=0){S.sel=i;renderAll()}else{pushUndo();S.tracks.push(mkTrack(fpatch('Grand Piano')));S.sel=S.tracks.length-1;applyAll();renderAll()}}
 const P=S.perf;LS.saved={perf:{...P},oct:S.oct,band:BAND.prog};
 Object.assign(P,{chord:'Off',arp:'Off',trans:0,snap:'off'});if(les.scale){P.root=les.root;P.scale=les.scale}if(les.band&&P.split==='split')P.split='off';
 LS.on=true;LS.les=les;LS.custom=!!custom;LS.orig=!!(les.src&&hasVoxIn(les.src.a,les.src.b));LS.steps=les.kind==='free'?[]:custom?les.steps:parseL(les.n);LS.bpm=les.bpm||Math.min(S.bpm,100);
 LS.mode=les.kind==='free'?'free':les.m==='time'?'time':'wait';LS.fin=false;
 fitOct(LS.steps);
 keyLabels(false);renderModes();if(S.tab==='play')renderRack();
 if(les.band){LV.band.style=les.band;BAND.prog=les.prog?les.prog.map(([r,q])=>({root:r,q,iv:CQ.find(c=>c[0]===q)[1]})):null;if(les.bpm)setBpm(les.bpm);bandUI();bandToggle(true)}
 $('#coach').hidden=false;$('#lbpm').max=Math.max(160,Math.ceil(LS.bpm));$('#lbpm').value=LS.bpm;coachUI();lessonReset()}
function lessonClean(){clearTimeout(LS.rampT);origStop();accStop();LS.ft0=null;LS.timers.forEach(clearTimeout);LS.timers=[];clearInterval(LS.tick);LS.tick=null;LS.run=null;document.querySelectorAll('#keys .go,#keys .nx,#keys .ok,#keys .bad').forEach(e=>e.classList.remove('go','nx','ok','bad'))}
function lessonExit(){if(!LS.on)return;lessonClean();origFree();if(LS.les.band){bandHalt();BAND.prog=LS.saved.band}
 Object.assign(S.perf,LS.saved.perf);S.oct=LS.saved.oct;LS.on=false;LS.les=null;$('#coach').hidden=true;keyLabels(false);renderModes();liveUI();if(S.tab==='play')renderRack();save()}
function lessonReset(){lessonClean();LS.i=0;LS.miss=0;LS.fin=false;$('#lres').hidden=true;$('#lgo').hidden=LS.mode!=='time';$('#lgo').textContent='Start';
 if(LS.mode==='free')LS.run={notes:0,inScale:0};lessonHint();lessonNotes();lessonStatus()}
function coachUI(){const les=LS.les;$('#lt').textContent=les.t;$('#ltxt').textContent=les.x||'';
 const seg=$('#lmode');seg.hidden=les.kind==='free'||!!les.m;seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===LS.mode));
 $('#ltempo').hidden=les.kind==='free'||!!les.band;$('#llisten').hidden=les.kind==='free';$('#lbpmv').textContent=LS.bpm;
 {const rb=$('#lramp'),show=LS.mode==='time'&&!!LS.les&&LS.les.kind!=='free'&&!LS.les.band;rb.hidden=!show;rb.classList.toggle('on',!!LS.ramp);rb.setAttribute('aria-pressed',!!LS.ramp)}$('#lorig').hidden=!LS.orig;$('#lorig').classList.toggle('on',LS.orig&&LS.withOrig!==false);$('#lorig').setAttribute('aria-pressed',LS.withOrig!==false);const ha=!!LS.les?.acc?.length;$('#lacc').hidden=!ha;$('#lacc').classList.toggle('on',ha&&LS.withAcc!==false);$('#lacc').setAttribute('aria-pressed',LS.withAcc!==false)}
const RAMPK='keystage-ramp';LS.ramp=(()=>{try{return localStorage.getItem(RAMPK)==='1'}catch{return false}})();
$('#lramp').onclick=e=>{e.currentTarget.blur();LS.ramp=!LS.ramp;try{localStorage.setItem(RAMPK,LS.ramp?'1':'0')}catch{}coachUI();toast(LS.ramp?'Speed trainer on: each good run in time goes a little faster':'Speed trainer off')};
$('#lacc').onclick=e=>{e.currentTarget.blur();LS.withAcc=LS.withAcc===false;if(!LS.withAcc)accStop();coachUI()};
$('#lorig').onclick=e=>{e.currentTarget.blur();LS.withOrig=LS.withOrig===false;if(!LS.withOrig)origStop();coachUI()};
function lessonNotes(){const el=$('#lnotes');if(LS.mode==='free'){el.innerHTML='';return}
 el.innerHTML=LS.steps.map((s,i)=>`<span class="ln" data-i="${i}">${s.n.map(n=>{const k=pcKey(n);return esc(nn(n))+(k?`<kbd>${esc(k)}</kbd>`:'')}).join('<i>+</i>')}</span>`).join('');lessonMark()}
function lessonMark(){const el=$('#lnotes');el.querySelectorAll('.ln').forEach(x=>{const i=+x.dataset.i,r=LS.run?.res;x.classList.toggle('cur',i===LS.i&&!LS.fin);x.classList.toggle('done',i<LS.i&&LS.mode==='wait');
  if(r){x.classList.toggle('hit',r[i]===1);x.classList.toggle('mis',r[i]===2)}});const c=el.querySelector('.cur');if(c)el.scrollTo({left:c.offsetLeft-el.clientWidth/3,behavior:'smooth'})}
function lessonHint(){document.querySelectorAll('#keys .go,#keys .nx').forEach(e=>e.classList.remove('go','nx'));if(LS.fin||LS.mode==='free')return;
 const a=LS.steps[LS.i],b=LS.steps[LS.i+1];if(b)b.n.forEach(n=>KEYEL[n]?.classList.add('nx'));if(a)a.n.forEach(n=>{KEYEL[n]?.classList.remove('nx');KEYEL[n]?.classList.add('go')})}
function lessonStatus(){const s=$('#lsp');if(LS.mode==='free'){const r=LS.run;s.textContent=`${r.notes} of ${LS.les.goal} notes · ${r.notes?Math.round(100*r.inScale/r.notes):100}% on the marked keys`;return}
 s.textContent=LS.mode==='wait'?`Step ${Math.min(LS.i+1,LS.steps.length)} of ${LS.steps.length} · ${LS.miss} wrong key${LS.miss===1?'':'s'}`:LS.run?.res?`${LS.run.res.filter(x=>x===1).length} of ${LS.steps.length} in time`:`${LS.steps.length} notes at ${LS.bpm} BPM. Press Start, listen to the count-in, then play with the clicks.`}
function flashKey(n,cls){const e=KEYEL[n];if(!e)return;e.classList.add(cls);LS.timers.push(setTimeout(()=>e.classList.remove(cls),cls==='bad'?350:220))}
/* hooks from the keyboard: every key you press or release while a lesson is open */
function lsDown(id,n){LS.down.set(id,n);if(LS.fin||!LS.les)return;
 if(LS.mode==='free'){const r=LS.run,ss=scaleSet();r.notes++;if(ss&&ss.has(n%12))r.inScale++;else flashKey(n,'bad');lessonStatus();if(r.notes>=LS.les.goal)lessonDone(r.inScale/r.notes);return}
 if(LS.mode==='wait'){const st=LS.steps[LS.i];if(!st)return;if(!st.n.includes(n)){LS.miss++;flashKey(n,'bad');lessonStatus();return}
  const dn=new Set(LS.down.values());if(st.n.every(x=>dn.has(x))){st.n.forEach(x=>flashKey(x,'ok'));accBurst(st.t,LS.steps[LS.i+1]?.t??Infinity);LS.i++;if(LS.i>=LS.steps.length)lessonDone();else{lessonHint();lessonMark();lessonStatus()}}return}
 const r=LS.run;if(!r?.t0)return;const now=recNow(),spb=60/LS.bpm,win=.38*spb;let bj=-1,be=1e9;
 LS.steps.forEach((s,j)=>{if(r.res[j]||!s.n.includes(n)||r.got[j].has(n))return;const e=now-(r.t0+s.t*spb);if(Math.abs(e)<win&&Math.abs(e)<Math.abs(be)){be=e;bj=j}});
 if(bj<0){r.stray++;flashKey(n,'bad');return}r.got[bj].add(n);r.err.push(be/spb);
 if(r.got[bj].size===LS.steps[bj].n.length){r.res[bj]=1;flashKey(n,'ok');$('#lfb').textContent=Math.abs(be)<.12*spb?'Perfect':be<0?'A little early':'A little late';lessonMark();lessonStatus()}}
function lsUp(id){LS.down.delete(id)}
function timeStart(){const ctx=audio();lessonClean();const spb=60/LS.bpm,sig=LS.les.sig||4,t0=ctx.currentTime+.25+sig*spb,end=LS.steps.reduce((m,s)=>Math.max(m,s.t+s.d),0);
 LS.run={t0,res:LS.steps.map(()=>0),got:LS.steps.map(()=>new Set()),err:[],stray:0,nextClick:-sig};
 if(LS.orig&&LS.withOrig!==false){const s=LS.les.src,from=Math.max(0,s.a-sig);origPlay(from,s.b+1,t0-(s.a-from)*spb)}accStart(t0);LS.ft0=t0;LS.i=0;LS.fin=false;$('#lres').hidden=true;$('#lgo').textContent='Restart';$('#lfb').textContent='Count-in…';lessonMark();lessonStatus();
 LS.tick=setInterval(()=>{const r=LS.run;if(!r)return;const now=ctx.currentTime;
  while(r.nextClick<=end&&r.t0+r.nextClick*spb<now+.12){click(r.t0+r.nextClick*spb,((r.nextClick%sig)+sig)%sig===0?2:1);r.nextClick++}
  const heard=recNow();let i=LS.steps.findIndex((s,j)=>!r.res[j]&&r.t0+s.t*spb+.38*spb>heard);
  LS.steps.forEach((s,j)=>{if(!r.res[j]&&r.t0+s.t*spb+.38*spb<=heard){r.res[j]=2;lessonMark()}});
  if(i<0)i=LS.steps.length;if(i!==LS.i){LS.i=i;lessonHint();lessonMark();lessonStatus()}
  if(heard>r.t0+.1*spb&&$('#lfb').textContent==='Count-in…')$('#lfb').textContent='';
  if(heard>r.t0+(end+.5)*spb){clearInterval(LS.tick);LS.tick=null;lessonDone(r.res.filter(x=>x===1).length/LS.steps.length)}},20);lessonHint()}
function lessonDone(score){LS.fin=true;clearInterval(LS.tick);LS.tick=null;lessonHint();lessonMark();const les=LS.les,mode=LS.mode;let st,msg;
 if(mode==='wait'){st=LS.miss<=1?3:LS.miss<=4?2:1;msg=LS.miss?`Done, with ${LS.miss} wrong key${LS.miss===1?'':'s'}.`:'Done, without a single wrong key!'}
 else if(mode==='time'){const p=Math.round(score*100);st=score>=.9?3:score>=.75?2:score>=.5?1:0;const e=LS.run.err,avg=e.length?e.reduce((a,b)=>a+b,0)/e.length:0;
  msg=`${p}% of the notes in time.`+(Math.abs(avg)>.08?avg<0?' You tend to play a little early.':' You tend to play a little late.':'')+(st?'':' Try a slower tempo, then speed up.')}
 else{st=score>=.9?3:score>=.75?2:1;msg=`${Math.round(score*100)}% of your notes were on the marked keys.`}
 if(!LS.custom&&les.id&&st){const k=mode==='wait'?'w':mode==='time'?'t':'f',o=LP[les.id]||{};o[k]=Math.max(o[k]||0,st);LP[les.id]=o;try{localStorage.setItem(LKEY,JSON.stringify(LP))}catch{}}
 const i=LALL.indexOf(les),next=LS.custom?null:LALL[i+1];const r=$('#lres');r.hidden=false;
 r.innerHTML=`<b class="stars">${stars(st)}</b> <span></span> `+(mode==='wait'&&!les.m?'<button class="sb acc" data-a="time">Now play it in time</button> ':'')+'<button class="sb" data-a="again">Try again</button> '+(next?'<button class="sb acc" data-a="next">Next lesson</button> ':'')+'<button class="sb" data-a="path">All lessons</button>';
 r.querySelector('span').textContent=msg+(next?' Next: '+next.t+'.':'');
 r.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;e.target.blur();if(a==='again')lessonReset();else if(a==='time'){LS.mode='time';coachUI();lessonReset()}else if(a==='next')lessonStart(next);else if(a==='path')openLearn()};
 if(mode==='time'&&LS.ramp&&!les.band){const nat=les.bpm||LS.bpm;if(st>=2&&LS.bpm<nat-.01){const nb=Math.min(nat,Math.round(LS.bpm*1.05));LS.bpm=nb;$('#lbpm').value=nb;$('#lbpmv').textContent=nb;
   r.querySelector('span').textContent=msg+' Speeding up to '+nb+' BPM…';clearTimeout(LS.rampT);LS.rampT=setTimeout(()=>{if(LS.on&&LS.fin){lessonReset();timeStart()}},2200);return}
  if(st>=2&&LS.bpm>=nat-.01)r.querySelector('span').textContent=msg+' Full speed!'}
 if(st===3)toast('Three stars!')}
function lessonListen(){const ctx=audio(),tr=cur(),spb=60/LS.bpm;lessonClean();const t0=ctx.currentTime+.15;if(LS.orig&&LS.withOrig!==false)origPlay(LS.les.src.a,LS.les.src.b+1,t0);accStart(t0);LS.ft0=t0;
 LS.steps.forEach((s,j)=>{const t=t0+s.t*spb;s.n.forEach(n=>{startVoice(tr,n,.75,t).stop(t+s.d*spb*.92)});
  LS.timers.push(setTimeout(()=>{s.n.forEach(n=>flashKey(n,'ok'));LS.i=j;lessonMark()},(t-ctx.currentTime)*1000))});
 LS.timers.push(setTimeout(()=>lessonReset(),(LS.steps.reduce((m,s)=>Math.max(m,s.t+s.d),0)*spb+.4)*1000))}
$('#lmode').onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m)return;e.target.blur();LS.mode=m;coachUI();lessonReset()};
$('#lbpm').oninput=e=>{const nat=LS.les?.bpm||0;let v=+e.target.value;if(nat&&Math.abs(v-nat)<.75)v=nat;LS.bpm=v;$('#lbpmv').textContent=LS.bpm;if(LS.mode==='time'&&!LS.run?.t0)lessonStatus()};
$('#lbpm').onchange=e=>e.target.blur();
$('#lgo').onclick=e=>{e.currentTarget.blur();timeStart()};
$('#llisten').onclick=e=>{e.currentTarget.blur();lessonListen()};
$('#lrestart').onclick=e=>{e.currentTarget.blur();if(LS.mode==='free'&&LS.les.band&&!BAND.on)bandToggle(true);lessonReset()};
$('#lexit').onclick=e=>{e.currentTarget.blur();lessonExit()};
/* the lesson list */
/* practice time: counted in 15-second steps while a lesson is open and you have played in the last half minute */
const PSK='keystage-practice',PS={last:0,d:(()=>{try{const o=JSON.parse(localStorage.getItem(PSK)||'{}');return isObj(o)?o:{}}catch{return{}}})()};
const dayKey=(t=new Date())=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
setInterval(()=>{if(!LS.on||Date.now()-PS.last>30000)return;const k=dayKey();PS.d[k]=(+PS.d[k]||0)+15;const ks=Object.keys(PS.d).sort();while(ks.length>400)delete PS.d[ks.shift()];try{localStorage.setItem(PSK,JSON.stringify(PS.d))}catch{}},15000);
function practiceLine(){const day=k=>+PS.d[k]||0,t=new Date(),m=s=>Math.round(s/60);let streak=0;for(let i=0;i<400;i++){const d=new Date(t);d.setDate(t.getDate()-i);if(day(dayKey(d))>=60)streak++;else if(i>0)break}
 let wk=0;for(let i=0;i<7;i++){const d=new Date(t);d.setDate(t.getDate()-i);wk+=day(dayKey(d))}const today=day(dayKey(t));
 return`Today ${m(today)} min · this week ${m(wk)} min`+(streak>1?` · ${streak}-day streak`:streak===1&&today>=60?' · keep it going tomorrow':'')}
function openLearn(){const done=LALL.filter(l=>best(l.id)>0).length,next=LALL.find(l=>!best(l.id));
 $('#lprog').innerHTML=`<b>${done} of ${LALL.length}</b> lessons done<span class="bar"><i style="width:${Math.round(100*done/LALL.length)}%"></i></span><small class="lpt">${practiceLine()}</small>`;
 $('#lpath').innerHTML=UNITS.map((u,ui)=>`<section class="unit"><h3><span>${ui+1}</span>${esc(u.t)}</h3><p>${esc(u.d)}</p><div class="lcards">`+u.ls.map(l=>{const b=best(l.id),tm=LP[l.id]?.t;
  return`<button class="lcard${l===next?' nxt':''}${b?' dn':''}" data-id="${l.id}"><b>${esc(l.t)}</b><small>${l===next?'Up next':b?stars(b)+(tm?' · in time':''):l.kind==='free'?'Free play':l.m==='time'?'In time':/\+/.test(l.n)?'Chords':'Notes'}</small></button>`}).join('')+'</div></section>').join('');
 const mel=S.tracks.filter(t=>t.patch.engine!=='drums'&&t.notes.length),hands=handPair();$('#lptr').innerHTML=mel.length?(hands?`<option value="both">Both hands (${hands[0].notes.length+hands[1].notes.length} notes)</option>`:'')+mel.map(t=>`<option value="${t.id}">${esc(t.name)} (${t.notes.length} notes)</option>`).join(''):'<option value="">No tracks with notes yet</option>';
 $('#lpgo').disabled=!mel.length;const c=cur();if(c&&mel.includes(c))$('#lptr').value=String(c.id);lpSec();
 document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id!=='dl')d.close()});if(!$('#dl').open)$('#dl').showModal()}
$('#lpath').onclick=e=>{const id=e.target.closest('[data-id]')?.dataset.id;const l=LALL.find(x=>x.id===id);if(l)lessonStart(l)};
const handPair=()=>{const r=S.tracks.find(t=>t.name==='Right hand'&&t.notes.length),l=S.tracks.find(t=>t.name==='Left hand'&&t.notes.length);return r&&l?[r,l]:null};
const lpTr=()=>$('#lptr').value==='both'?handPair():S.tracks.find(t=>String(t.id)===$('#lptr').value);
const lpSec=()=>{const x=lpTr();sectionOpts($('#lpsec'),Array.isArray(x)?{notes:x.flatMap(t=>t.notes)}:x)};$('#lptr').onchange=lpSec;$('#lsong').onclick=()=>learnSongOpen();
$('#lpgo').onclick=()=>{const tr=lpTr();if(!tr)return;const[a,b]=$('#lpsec').value.split(':').map(Number);practise(tr,a,isFinite(b)?b:Infinity)};
$('#learnb').onclick=e=>{e.currentTarget.blur();openLearn()};
/* ---------- guitar: tab for any track, chord shapes, strummed parts and a tuner (vendor/guitar.js) ---------- */
async function openGuitar(v){try{if(typeof gtTab!=='function')await loadJS('vendor/guitar.js')}catch(e){return toast(errMsg(e))}if(LS.on)lessonExit();
 const tun=$('#gttun');if(!tun.options.length){tun.innerHTML=Object.entries(gtTunings).map(([k,t])=>`<option value="${k}">${esc(t.name)}</option>`).join('');$('#gtcapo').innerHTML=Array.from({length:10},(_,i)=>`<option value="${i}">${i?'Fret '+i:'None'}</option>`).join('')}
 tun.value=GT.tun;$('#gtcapo').value=GT.capo;
 const ts=S.tracks.filter(t=>t.patch.engine!=='drums'&&t.notes.length),pick=ts.includes(cur())?cur():ts.find(t=>/guitar/i.test(t.patch.name+' '+t.name))||ts[0];
 $('#gttr').innerHTML=ts.length?ts.map(t=>`<option value="${t.id}"${t===pick?' selected':''}>${esc(t.name)}</option>`).join(''):'<option value="">No tracks with notes yet</option>';
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());GT.v=v||GT.v;$('#dgt').showModal();GT.on=true;gtDraw()}
const gtOpts=()=>({tuning:GT.tun,capo:GT.capo});
function gtDraw(){const D=$('#dgt'),view=$('#gtview'),note=$('#gtnote');D.className='wide sheetd v-'+GT.v;document.querySelectorAll('#dgt [data-gv]').forEach(b=>{b.classList.toggle('on',b.dataset.gv===GT.v);b.setAttribute('aria-pressed',b.dataset.gv===GT.v)});
 if(GT.v!=='tuner')gtTunerStop();
 if(GT.v==='tab'){const tr=S.tracks.find(t=>String(t.id)===$('#gttr').value);GT.tab=null;if(!tr){view.innerHTML='';note.textContent='Add some notes to a track, or learn a song, and its guitar tab shows here.';return}
  const bass=GT.tun.startsWith('bass');try{GT.tab=gtTab(tr.notes,{...gtOpts(),bpm:S.bpm,transpose:'auto'});const sm=GT.tab.summary||{};
   view.innerHTML=gtTabSVG(GT.tab,{...gtOpts(),sig:S.sig,chords:S.chords,width:Math.max(600,view.clientWidth-24||900),bg:'#22252d'});GT.q=-1;gtAt(S.head);
   const tp=sm.transpose||0;note.textContent=`Tab for ${tr.name} on ${bass?'bass':'guitar'} (${gtTunings[GT.tun].name}${GT.capo?', capo on fret '+GT.capo:''}). Each line is a string, the low one at the bottom; the numbers are the frets.`+(tp?` Played ${Math.abs(tp/12)} octave${Math.abs(tp)>12?'s':''} ${tp<0?'lower':'higher'} so it fits the neck.`:'')+(sm.shifted?` ${sm.shifted} note${sm.shifted>1?'s were':' was'} moved by an octave to be playable.`:'')+(sm.unplayable?.length?' Some spots have more notes than a hand can hold; they are marked.':'')}
  catch(e){console.error(e);view.innerHTML='';note.textContent='The tab could not be written: '+errMsg(e)}return}
 if(GT.v==='chords'){const names=[...new Set(S.chords.map(c=>c.n))].filter(n=>n&&n!=='N.C.').slice(0,60);
  if(!names.length){view.innerHTML='';note.textContent='This song has no chords yet. Compose a song or learn one from audio, and the shapes for its chords show here.';return}
  view.innerHTML='<div class="gtchs">'+names.map(n=>{const sh=gtChordShapes(n,{...gtOpts(),max:8});if(!sh.length)return'';const i=(GT.shp[n+'|'+GT.tun+'|'+GT.capo]||0)%sh.length;
   return`<button class="gtch" data-ch="${esc(n)}" title="Click for another way to play ${esc(n)}">${gtChordSVG(sh[i],n,{bg:'#22252d'})}<small>${i+1} of ${sh.length}</small></button>`}).join('')+'</div>';
  note.textContent=`The chords of this song, in the order they come${GT.capo?', with the capo on fret '+GT.capo+' (shapes are relative to the capo)':''}. Click a chord to see another way to play it. Add a strummed guitar track to hear them.`;return}
 view.innerHTML=`<div class="gttun"><div class="big" id="gtnn">–</div><div class="cents" id="gtcents">Play one string at a time</div><div class="gtmeter"><i id="gtneedle"></i></div><div class="gtstr" id="gtstr">${gtTunings[GT.tun].strings.map((m,i)=>`<button class="sb" data-gs="${m}" title="Hear this string">${esc(gtNoteName?gtNoteName(m):nn(m))}</button>`).join('')}</div><button class="tb pri" id="gtmic">Start tuner</button></div>`;
 note.textContent='Uses your microphone. Click a string name to hear the note it should be. Green means in tune.';
 $('#gtmic').onclick=()=>GT.stop?gtTunerStop():gtTunerStart();$('#gtstr').onclick=e=>{const b=e.target.closest('[data-gs]');if(b)earNotes([[+b.dataset.gs+GT.capo,0,2]])}}
async function gtTunerStart(){if(!await micOpen())return;if(!$('#dgt').open||GT.v!=='tuner')return;gtTunerStop();
 GT.stop=gtTuner.start(A.ctx,MIC.src,p=>{const nE=$('#gtnn');if(!nE)return;if(!p.hz){return}const st=p.string&&Math.abs(p.string.cents)<=150?p.string:null,c=st?st.cents:p.cents,ok=Math.abs(c)<5;
  nE.textContent=st?st.note:p.note;nE.classList.toggle('ok',ok);$('#gtcents').textContent=(c>0?'+':'')+c.toFixed(0)+' cents · '+p.hz.toFixed(1)+' Hz'+(st?ok?' · in tune':c<0?' · tune up':' · tune down':' · not near a string of this tuning');
  $('#gtneedle').style.left=clamp(50+c,2,98)+'%';document.querySelectorAll('#gtstr .sb').forEach((b,i)=>b.classList.toggle('on',!!st&&i===st.string))},{tuning:GT.tun,size:4096});
 $('#gtmic').textContent='Stop tuner'}
function gtTunerStop(){if(GT.stop){try{GT.stop()}catch{}GT.stop=null;if(!VREC.on&&!(S.vsel>=0))micClose()}const b=$('#gtmic');if(b)b.textContent='Start tuner'}
/* the note being played lights up in the tab */
function gtAt(b){if(!GT.on||GT.v!=='tab'||!GT.tab)return;const q=Math.floor(b*8);if(q===GT.q)return;GT.q=q;$('#gtview').querySelectorAll('.gt-n').forEach(e=>{const t=+e.dataset.t;e.classList.toggle('on',b>=t&&b<t+ +e.dataset.d)})}
function gtAddStrum(){const names=S.chords.filter(c=>c.n&&c.n!=='N.C.');if(!names.length)return toast('This song has no chords to strum');if(S.tracks.length>=MAXTR)return toast('A song can have up to '+MAXTR+' tracks');
 const st=$('#gtsty').value,ns=gtStrum(S.chords,{style:st,bpm:S.bpm,sig:S.sig,...gtOpts(),length:songEnd()}).map(n=>({t:n.t,n:n.n,v:clamp(n.v,.05,1),d:Math.max(1/32,n.d)})).filter(n=>n.n>=0&&n.n<=127);
 if(!ns.length)return toast('None of these chords could be strummed');pushUndo();const tr=mkTrack(fpatch(GT.tun.startsWith('bass')?'Finger Bass':st==='travis'||st==='arpeggio'?'Classical Guitar':'Acoustic Guitar'),'Guitar ('+$('#gtsty').selectedOptions[0].textContent+')');
 tr.notes=ns.slice(0,MAXN);S.tracks.push(tr);applyBus(tr);gmNeed(tr.patch);renderAll();save();toast(`Added a guitar track: ${tr.notes.length} notes strummed from ${names.length} chords`,true);
 const o=document.createElement('option');o.value=tr.id;o.textContent=tr.name;$('#gttr').append(o)}
document.querySelectorAll('#dgt [data-gv]').forEach(b=>b.onclick=()=>{GT.v=b.dataset.gv;gtDraw()});
$('#gttr').onchange=()=>gtDraw();$('#gttun').onchange=e=>{GT.tun=e.target.value;gtDraw()};$('#gtcapo').onchange=e=>{GT.capo=+e.target.value;gtDraw()};
$('#gtview').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b)return;const k=b.dataset.ch+'|'+GT.tun+'|'+GT.capo;GT.shp[k]=(GT.shp[k]||0)+1;gtDraw()});
$('#gtadd').onclick=gtAddStrum;$('#gtplay').onclick=e=>{e.currentTarget.blur();T.on?stop():play(false)};
$('#gtcopy').onclick=async()=>{if(!GT.tab)return;const txt=gtTabText(GT.tab,{...gtOpts(),sig:S.sig,chords:S.chords});try{await navigator.clipboard.writeText(txt)}catch{const ta=document.createElement('textarea');ta.value=txt;document.body.append(ta);ta.select();document.execCommand('copy');ta.remove()}toast('Tab copied. Paste it into any text editor (use a fixed-width font).',true)};
$('#dgt').addEventListener('close',()=>{GT.on=false;gtTunerStop()});
$('#gtb').onclick=e=>{e.currentTarget.blur();openGuitar()};$('#capb').onclick=e=>{e.currentTarget.blur();capture()};
/* ---------- beat maker: a step grid for drum tracks, with grooves to start from ---------- */
const BROWS=[11,10,6,8,9,7,5,3,4,2,1,0];/* kit slots top to bottom: crash, open hat, closed hat, pedal hat, toms, clap, snares, rim, kick */
const BPRE={/* per kit slot, one bar of 16ths: X accent, x hit, o soft, - rest */
 'Rock':{0:'X-------X-x-----',2:'----X-------X---',6:'x-x-x-x-x-x-x-x-'},
 'Pop':{0:'X-----x-X-------',2:'----X-------X---',3:'----x-------x---',6:'xoxoxoxoxoxoxoxo'},
 'Four on the floor':{0:'X---X---X---X---',3:'----X-------X---',6:'o-o-o-o-o-o-o-o-',10:'--x---x---x---x-'},
 'Disco':{0:'X---X---X---X---',2:'----X-------X---',6:'x-o-x-o-x-o-x-o-',10:'--X---X---X---X-'},
 'Funk':{0:'X--x--x---X--x--',2:'----X--o-o--X--o',6:'XoxoXoxoXoxoXoxo'},
 'Hip hop':{0:'X------x-xX-----',2:'----X-------X---',6:'x-x-x-x-x-x-x-xx'},
 'Half-time':{0:'X-------------x-',2:'--------X-------',6:'x-x-x-x-x-x-x-x-'},
 'Shuffle':{0:'X-----x-X-------',2:'----X-------X---',6:'x-xxx-xxx-xxx-xx',_sw:100},
 'One drop':{0:'--------X-------',1:'--------X-------',6:'x-x-x-x-x-x-x-x-',_sw:60},
 'Bossa nova':{0:'X--xX--xX--xX--x',1:'x--x--x---x--x--',6:'oooooooooooooooo'},
 'Waltz':{0:'X-----------',2:'----x---x---',6:'x-x-x-x-x-x-'},
 'Ballad':{0:'X-------x-x-----',1:'----x-------x---',6:'x-x-x-x-x-x-x-x-'}};
const BM={g:[],bars:1,sw:0,fill:0,crash:true,on:false,timer:0,next:0,step:0};
const BMTR={id:'BEAT',patch:null};
const bmSteps=()=>S.sig*4*BM.bars;
function bmTarget(){const c=cur();if(c&&!c.pseudo&&c.patch.engine==='drums')return c;return S.tracks.find(t=>t.patch.engine==='drums')||null}
function bmPreset(name){const p=BPRE[name];if(!p)return;const n=bmSteps();BM.g=BROWS.map(()=>new Array(n).fill(0));
 BROWS.forEach((s,r)=>{const str=p[s];if(!str)return;for(let i=0;i<n;i++){const c=str[i%str.length];BM.g[r][i]=c==='X'?1:c==='x'?.8:c==='o'?.5:0}});BM.sw=p._sw||0;$('#bmsw').value=BM.sw;bmDraw()}
function bmRead(tr,a){const n=bmSteps(),g=BROWS.map(()=>new Array(n).fill(0));let any=false;
 for(const x of tr.notes){const i=Math.round((x.t-a)*4);if(i<0||i>=n||Math.abs((x.t-a)*4-i)>.34)continue;const r=BROWS.indexOf(((x.n%12)+12)%12);g[r][i]=Math.max(g[r][i],x.v>=.95?1:x.v<.6?.5:.8);any=true}
 return any?g:null}
function openBeat(){const tr=bmTarget(),bar=Math.floor(Math.max(0,S.head)/S.sig);$('#bmfrom').value=bar+1;
 const endBar=Math.max(bar+8,Math.ceil(songEnd()/S.sig));$('#bmto').value=S.loop.on&&S.loop.b>S.loop.a?Math.round(S.loop.b/S.sig):endBar;if(S.loop.on&&S.loop.b>S.loop.a)$('#bmfrom').value=Math.floor(S.loop.a/S.sig)+1;
 const got=tr&&bmRead(tr,bar*S.sig);if(got){BM.g=got;bmDraw()}else bmPreset(S.sig===3?'Waltz':'Rock');
 $('#bmtr').textContent=tr?'Writes to the track “'+tr.name+'”.':'Makes a new drum track.';$('#dbeat').showModal()}
function bmDraw(){const n=bmSteps(),q=S.sig*4,box=$('#bmgrid');box.style.gridTemplateColumns=`92px repeat(${n},minmax(14px,1fr))`;let h='';
 BROWS.forEach((s,r)=>{h+=`<button type="button" class="bmrow" data-row="${r}" title="Hear it">${DRUMN[s]}</button>`;
  for(let i=0;i<n;i++){const v=BM.g[r]?.[i]||0;h+=`<button type="button" class="bmc${v?v>=1?' ac':v<.6?' so':' on':''}${i%4===0?' bt':''}${i%q===0?' br':''}" data-r="${r}" data-i="${i}" aria-label="${DRUMN[s]} step ${i+1}" aria-pressed="${!!v}"></button>`}});
 box.innerHTML=h;bmMark()}
function bmMark(){const box=$('#bmgrid');box.querySelectorAll('.bmc.now').forEach(e=>e.classList.remove('now'));if(BM.on)box.querySelectorAll(`.bmc[data-i="${BM.cur}"]`).forEach(e=>e.classList.add('now'))}
function bmHit(r,v,t){audio();const tr=bmTarget();if(!BMTR.patch||BMTR.src!==(tr&&tr.patch)){BMTR.src=tr&&tr.patch;BMTR.patch=tr?tr.patch:fpatch('Studio Kit');gmNeed(BMTR.patch)}
 const x=startVoice(BMTR,36+BROWS[r],v,t);x.stop(t+.4)}
function bmTime(i){const s=spb()/4,sw=BM.sw/100;return i*s+(i%4===2?sw*s*2/3:i%4===3?sw*s/3:0)}
function bmPlay(on){BM.on=on;$('#bmplay').textContent=on?'Stop':'Play';$('#bmplay').setAttribute('aria-pressed',on);clearInterval(BM.timer);if(!on){bmMark();return}
 audio();const n=bmSteps(),barLen=S.sig*spb()*BM.bars;BM.t0=A.ctx.currentTime+.08;BM.k=0;
 BM.timer=setInterval(()=>{const now=A.ctx.currentTime;for(;;){const loop=Math.floor(BM.k/n),i=BM.k%n,t=BM.t0+loop*barLen+bmTime(i);if(t>now+.12)break;
   BM.g.forEach((row,r)=>{if(row[i])bmHit(r,row[i]*.95,t)});setTimeout(()=>{BM.cur=i;bmMark()},Math.max(0,(t-now)*1000));BM.k++}},25)}
function bmWrite(){const a=(clamp(Math.round(+$('#bmfrom').value)||1,1,9999)-1)*S.sig,b=clamp(Math.round(+$('#bmto').value)||1,1,9999)*S.sig;if(b<=a)return toast('The last bar must come after the first');
 let tr=bmTarget();if(!tr&&S.tracks.length>=MAXTR)return toast('A song can have up to '+MAXTR+' tracks');pushUndo();
 if(!tr){tr=mkTrack(cleanPatch(structuredClone(fpatch('Studio Kit'))),'Drums');S.tracks.push(tr);applyBus(tr);gmNeed(tr.patch)}
 const n=bmSteps(),len=S.sig*BM.bars,fill=+$('#bmfill').value,crash=$('#bmcr').checked,secStarts=new Set(S.secs.map(x=>Math.round(x.t*4)));
 tr.notes=tr.notes.filter(x=>x.t<a-1e-6||x.t>=b-1e-6);const add=[];
 for(let p=a;p<b-1e-6;p+=len){for(let i=0;i<n;i++){const t=p+bmTime(i)/spb();if(t>=b-1e-6)break;const bar=Math.floor((t-a+1e-6)/S.sig),inFill=fill&&(bar+1)%fill===0&&(t-(a+bar*S.sig))>=S.sig/2-1e-6;
   if(inFill)continue;BM.g.forEach((row,r)=>{if(row[i])add.push({t:+t.toFixed(4),n:36+BROWS[r],v:row[i],d:.25})})}}
 if(fill)for(let bar=fill-1;a+bar*S.sig<b-1e-6;bar+=fill){const st=a+bar*S.sig+S.sig/2,k=S.sig*2;/* the second half of the bar: snare then toms down the kit */
  for(let i=0;i<k;i++){const t=st+i/4;if(t>=b-1e-6)break;const f=i/k,slot=f<.25?2:f<.5?9:f<.75?7:5;add.push({t,n:36+slot,v:.6+.4*f,d:.25});if(i%2===0)add.push({t,n:36,v:.7,d:.25})}}
 if(crash)for(let t=a;t<b-1e-6;t+=S.sig){const bar=Math.round((t-a)/S.sig);if(t===a||(fill&&bar%fill===0)||secStarts.has(Math.round(t*4))){add.push({t,n:47,v:.9,d:.5});const j=add.findIndex(x=>Math.abs(x.t-t)<1e-6&&x.n===42);if(j>=0)add.splice(j,1)}}
 const seen=new Set();tr.notes.push(...add.filter(x=>{const k=x.n+'@'+Math.round(x.t*96);if(seen.has(k))return false;seen.add(k);return true}));tr.notes.sort((x,y)=>x.t-y.t);if(tr.notes.length>MAXN)tr.notes.length=MAXN;S.sel=S.tracks.indexOf(tr);S.vsel=-1;bmPlay(false);$('#dbeat').close();renderAll();drawRoll();save();
 toast(`Drums written to bars ${a/S.sig+1} to ${b/S.sig}`,true)}
$('#bmgrid').addEventListener('pointerdown',e=>{const c=e.target.closest('.bmc');if(c){const r=+c.dataset.r,i=+c.dataset.i,v=BM.g[r][i];BM.g[r][i]=e.shiftKey?(v>=1?0:1):v?0:.8;if(BM.g[r][i])bmHit(r,BM.g[r][i],A.ctx?A.ctx.currentTime:0);bmDraw();return}
 const rb=e.target.closest('.bmrow');if(rb)bmHit(+rb.dataset.row,.9,A.ctx?A.ctx.currentTime:0)});
$('#bmgrid').addEventListener('contextmenu',e=>{const c=e.target.closest('.bmc');if(!c)return;e.preventDefault();const r=+c.dataset.r,i=+c.dataset.i,v=BM.g[r][i];BM.g[r][i]=!v?.5:v<.6?.8:v<1?1:0;bmDraw()});
$('#bmpre').onchange=e=>{if(e.target.value)bmPreset(e.target.value);e.target.value=''};
$('#bmbars').onchange=e=>{const nb=+e.target.value,old=BM.g,n0=bmSteps();BM.bars=nb;const n=bmSteps();BM.g=old.map(row=>Array.from({length:n},(_,i)=>row[i%n0]||0));bmDraw();if(BM.on){bmPlay(false);bmPlay(true)}};
$('#bmsw').oninput=e=>BM.sw=+e.target.value;
$('#bmclr').onclick=()=>{BM.g=BROWS.map(()=>new Array(bmSteps()).fill(0));bmDraw()};
$('#bmplay').onclick=()=>bmPlay(!BM.on);$('#bmok').onclick=bmWrite;
$('#dbeat').addEventListener('close',()=>bmPlay(false));
$('#beatb').onclick=e=>{e.currentTarget.blur();openBeat()};
/* ---------- song sheet: the words with the chords above each line, ready to print ---------- */
async function openLead(){if($('#ldgt').checked&&typeof gtChordSVG!=='function'){try{await loadJS('vendor/guitar.js')}catch{}}document.querySelectorAll('dialog[open]').forEach(d=>d.close());drawLead();$('#dlead').showModal()}
function drawLead(){const ch=[...S.chords].sort((a,b)=>a.t-b.t),L=S.lyr.filter(l=>l.t!=null).sort((a,b)=>a.t-b.t),loose=S.lyr.filter(l=>l.t==null),ri=NAMES.indexOf(S.perf.root);
 let h=`<h1>${esc(S.name)}</h1><div class="meta">${Math.round(S.bpm)} BPM · ${S.sig}/4${ri>=0&&S.perf.scale!=='Off'?' · key of '+esc(S.perf.root+(/minor/i.test(S.perf.scale)?' minor':' major')):''}</div>`;
 const names=[...new Set(ch.map(c=>c.n))].filter(n=>n&&n!=='N.C.');
 if($('#ldgt').checked&&typeof gtChordShapes==='function'&&names.length)h+='<div class="dg">'+names.slice(0,40).map(n=>{const sh=gtChordShapes(n,{max:1})[0];return sh?gtChordSVG(sh,n,{paper:true,ink:'#1b1b1b',accent:'#c2410c',bg:'#ffffff',width:84}):''}).join('')+'</div>';
 if(L.length){const end=Math.max(songEnd(),ch.length?ch[ch.length-1].t+S.sig:0);
  /* chords from the start of the song up to the first line go on a line of their own */
  if(L[0].t>0){const pre=ch.filter(c=>c.t<L[0].t);if(pre.length)h+=`<div class="lsl"><div class="lsc">${esc(dedupe(pre).join('   '))}</div><div class="lst">&nbsp;</div></div>`}
  const gaps=L.slice(1).map((l,i)=>l.t-L[i].t).sort((a,b)=>a-b),typ=gaps.length?gaps[gaps.length>>1]:2*S.sig,lastE=Math.min(end,L[L.length-1].t+typ);
  L.forEach((l,i)=>{const e=i+1<L.length?L[i+1].t:lastE,cs=ch.filter(c=>c.t>=l.t-.01&&c.t<e-.01),held=[...ch].reverse().find(c=>c.t<l.t-.01);const list=dedupe(cs.length&&cs[0].t<=l.t+.01?cs:(held?[held,...cs]:cs));
   const si=secAt(l.t),ps=i?secAt(L[i-1].t):-1;if(si>=0&&si!==ps)h+=`<div class="lsh">${esc(S.secs[si].n)}</div>`;
   h+=`<div class="lsl"><div class="lsc">${esc(list.join('   '))}</div><div class="lst">${esc(l.x)}</div></div>`})
  const post=ch.filter(c=>c.t>=lastE-.01);if(post.length)h+=`<div class="lsl"><div class="lsc">${esc(dedupe(post).join('   '))}</div><div class="lst"><i>(to the end)</i></div></div>`}
 else if(ch.length){const bars=Math.ceil((ch[ch.length-1].t+.01)/S.sig)+1,cells=[];for(let b=0;b<bars;b++){const here=dedupe(ch.filter(c=>c.t>=b*S.sig-.01&&c.t<(b+1)*S.sig-.01));cells.push(`<div>${esc(here.join(' ')||'%')}</div>`)}
  h+=`<div class="bars">${cells.join('')}</div>`}
 else h+='<p>This song has no chords or timed lyrics yet.</p>';
 if(loose.length)h+='<div class="lsl">'+loose.map(l=>`<div class="lst">${esc(l.x)}</div>`).join('')+'</div>';
 $('#lead').innerHTML=h}
const dedupe=cs=>{const o=[];for(const c of cs)if(o[o.length-1]!==c.n)o.push(c.n);return o};
$('#ldgt').onchange=()=>openLead();$('#lyrsheet').onclick=()=>{lyrSyncStop();lyrCommit();openLead()};
$('#ldprint').onclick=()=>{document.documentElement.classList.add('plead');setTimeout(()=>{window.print();document.documentElement.classList.remove('plead')},50)};
/* ---------- lyrics: one line per line of the song, each with the beat it starts on ---------- */
const lyrFmt=t=>{const bar=Math.floor(t/S.sig)+1,bt=Math.round((t-(bar-1)*S.sig)*100)/100+1;return bt===1?`[${bar}]`:`[${bar}:${bt}]`};
function lyrText(){return S.lyr.map(l=>(l.t!=null?lyrFmt(l.t)+' ':'')+l.x).join('\n')}
function lyrParse(txt){const out=[];for(const raw of txt.split('\n').slice(0,2000)){const m=/^\s*\[(\d+)(?::(\d+(?:\.\d+)?))?\]\s*(.*)$/.exec(raw);const x=(m?m[3]:raw).replace(/[\x00-\x1f]/g,' ').trim().slice(0,200);if(!x)continue;
 out.push({t:m?Math.min(MAXB,(+m[1]-1)*S.sig+(m[2]?clamp(+m[2],1,S.sig+.99)-1:0)):null,x})}return out}
function lyrAt(b){const L=S.lyr;if(!L.length||!L.some(l=>l.t!=null)){if(!$('#lyrbar').hidden)$('#lyrbar').hidden=true;return}let i=-1;for(let k=0;k<L.length;k++){if(L[k].t!=null&&L[k].t<=b+.05)i=k;else if(L[k].t!=null&&L[k].t>b+.05)break}
 if($('#lyrbar').hidden)$('#lyrbar').hidden=false;if(i===LY.i)return;LY.i=i;const nx=L.slice(i+1).find(l=>l.t!=null);$('#lyrc').textContent=i>=0?L[i].x:'';$('#lyrn').textContent=nx?nx.x:''}
function openLyrics(){if(LS.on)lessonExit();document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#lyrt').value=lyrText();$('#lyrst').textContent='';$('#lyrnext').disabled=true;$('#lyrsync').textContent='Sync';$('#dlyr').showModal();$('#lyrt').focus()}
function lyrCommit(){const L=lyrParse($('#lyrt').value);if(JSON.stringify(L)!==JSON.stringify(S.lyr)){pushUndo();S.lyr=L;save()}LY.i=-2;lyrAt(T.on&&A.ctx?beatAt(A.ctx.currentTime):S.head)}
function lyrSyncStop(){if(!LY.sync)return;LY.sync=null;if(T.on)stop();$('#lyrnext').disabled=true;$('#lyrsync').textContent='Sync';$('#lyrt').readOnly=false}
$('#lyrsync').onclick=()=>{if(LY.sync){lyrSyncStop();$('#lyrst').textContent='Stopped. Lines you did not reach keep no timing.';return}
 const L=lyrParse($('#lyrt').value).map(l=>({...l,t:null}));if(!L.length)return $('#lyrst').textContent='Type the words first, one line per line.';
 LY.sync={L,i:0};$('#lyrt').value=L.map(l=>l.x).join('\n');$('#lyrt').readOnly=true;$('#lyrnext').disabled=false;$('#lyrsync').textContent='Stop';$('#lyrst').textContent=`Press Space as line 1 begins: "${L[0].x.slice(0,40)}"`;$('#lyrnext').focus();
 if(T.on)stop();S.head=0;play(false)};
function lyrTap(){const s=LY.sync;if(!s||!T.on||!A.ctx)return;const b=Math.max(0,Math.round(beatAt(A.ctx.currentTime)*2)/2);s.L[s.i].t=b;s.i++;$('#lyrt').value=s.L.map(l=>(l.t!=null?lyrFmt(l.t)+' ':'')+l.x).join('\n');
 if(s.i>=s.L.length){lyrSyncStop();$('#lyrst').textContent='All lines are timed. Press Done to keep them.';return}$('#lyrst').textContent=`Line ${s.i+1}: "${s.L[s.i].x.slice(0,40)}"`}
$('#lyrnext').onclick=lyrTap;
$('#dlyr').addEventListener('keydown',e=>{if(LY.sync&&e.code==='Space'){e.preventDefault();if(!e.repeat)lyrTap()}});
$('#lyrclr').onclick=()=>{lyrSyncStop();$('#lyrt').value=lyrParse($('#lyrt').value).map(l=>l.x).join('\n')};
$('#lyrok').onclick=()=>{lyrSyncStop();lyrCommit();$('#dlyr').close();toast(S.lyr.length?`Lyrics saved: ${S.lyr.length} line${S.lyr.length>1?'s':''}`+(S.lyr.some(l=>l.t!=null)?'':'. Sync them to see them as the song plays.'):'Lyrics removed',true)};
$('#dlyr').addEventListener('close',()=>{lyrSyncStop()});
$('#lyrb').onclick=e=>{e.currentTarget.blur();openLyrics()};

/* ---------- ear training: name intervals and chords, play back short tunes ---------- */
const EARI=['Minor 2nd','Major 2nd','Minor 3rd','Major 3rd','Perfect 4th','Tritone','Perfect 5th','Minor 6th','Major 6th','Minor 7th','Major 7th','Octave'];
const EARIL=[[3,4,7,12],[2,3,4,5,7,9,12],[1,2,3,4,5,6,7,8,9,10,11,12]];
const EARC=[['Major',[0,4,7]],['Minor',[0,3,7]],['Diminished',[0,3,6]],['Augmented',[0,4,8]],['Dominant 7th',[0,4,7,10]],['Major 7th',[0,4,7,11]],['Minor 7th',[0,3,7,10]],['Sus4',[0,5,7]],['Half-diminished',[0,3,6,10]]];
const EARCL=[2,4,9],EARK='keystage-ear';
const EAR={m:'int',lv:0,q:null,ok:0,n:0,st:0,best:{},got:[],T:[]};try{const v=JSON.parse(localStorage.getItem(EARK)||'{}');if(isObj(v)&&isObj(v.best))for(const k in v.best)EAR.best[k]=nf(v.best[k],0,0,1e4)}catch{}
const EARTR={id:'EAR',patch:null};
function earNotes(list){audio();if(!EARTR.patch)EARTR.patch=fpatch('Grand Piano');EAR.T.forEach(clearTimeout);EAR.T=[];const t0=A.ctx.currentTime+.08;
 for(const[n,a,d]of list){const v=startVoice(EARTR,n,.75,t0+a);v.stop(t0+a+d)}}
function earAsk(){const lv=EAR.lv,r=k=>k[Math.floor(Math.random()*k.length)];EAR.got=[];$('#earfb').textContent='';
 if(EAR.m==='int'){const iv=r(EARIL[lv]),lo=r([55,57,58,60,62,64,65]),dir=lv===0?'up':r(lv===1?['up','down']:['up','down','together']);EAR.q={a:iv,lo,dir}}
 else if(EAR.m==='chd'){const c=Math.floor(Math.random()*EARCL[lv]);EAR.q={a:c,root:r([53,55,57,58,60,62])}}
 else{const len=[3,4,6][lv],sc=lv===0?[0,2,4,7,9]:[0,2,4,5,7,9,11,12],root=r([60,62,65,67]);let i=0;const ns=[root];for(let k=1;k<len;k++){i=clamp(i+r(lv===2?[-3,-2,-1,1,2,3]:[-2,-1,1,2]),0,sc.length-1);ns.push(root+sc[i])}EAR.q={a:ns,root}}
 earUI();earPlay()}
function earPlay(){const q=EAR.q;if(!q)return;
 if(EAR.m==='int'){const a=q.dir==='down'?q.lo+q.a:q.lo,b=q.dir==='down'?q.lo:q.lo+q.a;earNotes(q.dir==='together'?[[a,0,1.4],[b,0,1.4]]:[[a,0,.8],[b,.85,1]])}
 else if(EAR.m==='chd'){const iv=EARC[q.a][1];earNotes(iv.map((x,i)=>[q.root+x,i*.06,1.6]).concat(iv.map(x=>[q.root+x,1.9,1.4])))}
 else earNotes(q.a.map((n,i)=>[n,i*.6,.55]))}
function earUI(){document.querySelectorAll('#dear [data-em]').forEach(b=>{b.classList.toggle('on',b.dataset.em===EAR.m);b.setAttribute('aria-pressed',b.dataset.em===EAR.m)});$('#earlv').value=EAR.lv;
 const k=EAR.m+EAR.lv;$('#earsc').textContent=`${EAR.ok} of ${EAR.n} right`+(EAR.st>1?` · ${EAR.st} in a row`:'')+(EAR.best[k]?` · best run ${EAR.best[k]}`:'');
 const q=EAR.q;if(EAR.m==='mel'){$('#earq').textContent=q?`Play these ${q.a.length} notes back on the keyboard (the computer keys, a MIDI keyboard or the mouse). The first note is ${nn(q.a[0])}; it is lit for you.`:'';
  $('#earans').innerHTML=q?q.a.map((n,i)=>`<span class="sb${i<EAR.got.length?' ok':''}">${i<EAR.got.length?esc(nn(n)):'?'}</span>`).join(''):'';lightEar();return}
 $('#earq').textContent=EAR.m==='int'?'Which interval is this? Two notes, '+(q?.dir==='together'?'played together.':q?.dir==='down'?'the second one lower.':'the second one higher.'):'Which kind of chord is this? It plays spread out, then all at once.';
 const opts=EAR.m==='int'?EARIL[EAR.lv].map(i=>[i,EARI[i-1]]):EARC.slice(0,EARCL[EAR.lv]).map((c,i)=>[i,c[0]]);
 $('#earans').innerHTML=opts.map(([v,t])=>`<button class="sb" data-ea="${v}">${esc(t)}</button>`).join('')}
let earLit=null;function lightEar(){if(earLit!=null){light(earLit,-1);earLit=null}const q=EAR.q;if($('#dear').open&&EAR.m==='mel'&&q&&!EAR.got.length){earLit=q.a[0];light(earLit,1)}}
function earScore(ok){EAR.n++;if(ok){EAR.ok++;EAR.st++;const k=EAR.m+EAR.lv;if(EAR.st>(EAR.best[k]||0)){EAR.best[k]=EAR.st;try{localStorage.setItem(EARK,JSON.stringify({best:EAR.best}))}catch{}}}else EAR.st=0}
$('#earans').onclick=e=>{const b=e.target.closest('[data-ea]');if(!b||!EAR.q||EAR.q.done)return;const v=+b.dataset.ea,ok=v===EAR.q.a;
 if(ok){EAR.q.done=1;b.classList.add('ok');earScore(!EAR.q.miss);earUI();document.querySelector(`#earans [data-ea="${v}"]`)?.classList.add('ok');$('#earfb').textContent=EAR.q.miss?'That\'s it. Next one…':'Right! Next one…';EAR.T.push(setTimeout(()=>{if($('#dear').open)earAsk()},1300))}
 else{if(!EAR.q.miss){EAR.q.miss=1}b.classList.add('no');b.disabled=true;$('#earfb').textContent='Not quite. Listen again and try another answer.';earPlay()}};
/* a note played while the play-it-back exercise is open */
function earHear(n){const q=EAR.q;if(!q||q.done||EAR.m!=='mel')return;const want=q.a[EAR.got.length];
 if(n===want){EAR.got.push(n);if(EAR.got.length===q.a.length){q.done=1;earScore(!q.miss);$('#earfb').textContent=q.miss?'You got there. Next one…':'Perfect! Next one…';EAR.T.push(setTimeout(()=>{if($('#dear').open)earAsk()},1500))}earUI()}
 else{q.miss=1;$('#earfb').textContent=`Not ${nn(n)}. Listen again from the start.`;EAR.got=[];EAR.T.push(setTimeout(earPlay,500));earUI()}}
document.querySelectorAll('#dear [data-em]').forEach(b=>b.onclick=()=>{EAR.m=b.dataset.em;EAR.ok=EAR.n=EAR.st=0;earAsk()});
$('#earlv').onchange=e=>{EAR.lv=+e.target.value;EAR.ok=EAR.n=EAR.st=0;earAsk()};$('#earplay').onclick=earPlay;$('#earnext').onclick=()=>{if(EAR.q&&!EAR.q.done){EAR.n++;EAR.st=0}earAsk()};
$('#dear').addEventListener('close',()=>{EAR.T.forEach(clearTimeout);EAR.T=[];lightEar()});
function openEar(){if(T.on)stop();if(LS.on)lessonExit();document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dear').show();earAsk()}
$('#learb').onclick=openEar;$('#ear2read').onclick=()=>openRead();
/* ---------- read music: a note on the staff, play it (or name it); untimed practice or a one-minute challenge ---------- */
const RDK='keystage-read',RDL=[{t:'First notes (around middle C)',tr:[60,67],bs:[53,60]},{t:'Notes on the staff',tr:[64,77],bs:[43,57]},{t:'Ledger lines too',tr:[57,84],bs:[36,64]},{t:'Sharps and flats',tr:[57,84],bs:[36,64],acc:1}];
const RD={clef:'treble',lv:0,mode:'practice',any:false,q:null,ok:0,n:0,st:0,best:{},T:[],t0:0,end:0,tick:0,times:[],lit:null,last:-1};
try{const v=JSON.parse(localStorage.getItem(RDK)||'{}');if(isObj(v)){if(isObj(v.best))RD.best=v.best;if(['treble','bass','both'].includes(v.clef))RD.clef=v.clef;if(v.lv>=0&&v.lv<RDL.length)RD.lv=v.lv|0;RD.any=v.any===true}}catch{}
const rdSave=()=>{try{localStorage.setItem(RDK,JSON.stringify({best:RD.best,clef:RD.clef,lv:RD.lv,any:RD.any}))}catch{}};
const RDW=[0,2,4,5,7,9,11],RDLET='CDEFGAB';
/* a note to read: white key in the level's range, with a sharp or flat at the last level (never E♯, B♯, C♭ or F♭) */
function rdPick(){const L=RDL[RD.lv],clef=RD.clef==='both'?(Math.random()<.5?'treble':'bass'):RD.clef,[lo,hi]=clef==='treble'?L.tr:L.bs,c=[];
 for(let n=lo;n<=hi;n++){const pc=n%12,w=RDW.indexOf(pc);if(w<0)continue;c.push({w,o:Math.floor(n/12)-1,n,acc:''});if(L.acc){if(w!==2&&w!==6)c.push({w,o:Math.floor(n/12)-1,n:n+1,acc:'^'});if(w!==0&&w!==3)c.push({w,o:Math.floor(n/12)-1,n:n-1,acc:'_'})}}
 let q;do q=c[Math.floor(Math.random()*c.length)];while(c.length>1&&q.n===RD.last&&q.acc==='');RD.last=q.n;return{...q,clef}}
const rdName=q=>RDLET[q.w]+(q.acc==='^'?'♯':q.acc==='_'?'♭':'')+q.o;
const rdAbc=q=>{const l=RDLET[q.w],s=q.o>=5?l.toLowerCase()+"'".repeat(q.o-5):l+','.repeat(4-q.o);return`X:1\nL:1/1\nK:C clef=${q.clef}\n${q.acc}${s}|]`};
function rdDraw(){const el=$('#rdstaff'),q=RD.q;if(!q||!window.ABCJS)return;ABCJS.renderAbc(el,rdAbc(q),{staffwidth:140,scale:2.6,paddingtop:6,paddingbottom:6,paddingleft:4,paddingright:4,add_classes:true});
 const svg=el.querySelector('svg');if(svg){svg.setAttribute('role','img');svg.setAttribute('aria-label',`A note on the ${q.clef} staff`)}}
function rdLight(n){if(RD.lit!=null){light(RD.lit,-1);RD.lit=null}if(n!=null){RD.lit=n;light(n,1)}}
function rdUI(){document.querySelectorAll('#dread [data-rc]').forEach(b=>{const on=b.dataset.rc===RD.clef;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 document.querySelectorAll('#dread [data-rm]').forEach(b=>{const on=b.dataset.rm===RD.mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#rdlv').value=RD.lv;$('#rdany').checked=RD.any;
 const k=RD.clef+RD.lv+RD.mode,b=RD.best[k],avg=RD.times.length?RD.times.reduce((a,x)=>a+x,0)/RD.times.length:0;
 $('#rdsc').textContent=RD.mode==='timed'?(RD.end?`${Math.max(0,Math.ceil((RD.end-performance.now())/1000))} s left · ${RD.ok} read`:'')+(b?` · best ${b} in a minute`:''):`${RD.ok} of ${RD.n} right`+(RD.st>1?` · ${RD.st} in a row`:'')+(b?` · best run ${b}`:'')+(avg?` · ${avg.toFixed(1)} s a note`:'');
 const L=RDL[RD.lv],names=L.acc?['C','C♯/D♭','D','D♯/E♭','E','F','F♯/G♭','G','G♯/A♭','A','A♯/B♭','B']:['C','D','E','F','G','A','B'];
 if($('#rdnames').dataset.k!==String(!!L.acc)){$('#rdnames').dataset.k=String(!!L.acc);$('#rdnames').innerHTML=names.map(x=>`<button class="sb" data-rn="${L.acc?NAMES.indexOf(x.split('/')[0].replace('♯','♯')):RDW[RDLET.indexOf(x)]}">${x}</button>`).join('')}
 $('#rdgo').hidden=RD.mode!=='timed'||!!RD.end;$('#rdnext').hidden=RD.mode==='timed'}
function rdAsk(){RD.T.forEach(clearTimeout);RD.T=[];rdLight(null);RD.q=RD.mode==='timed'&&!RD.end?null:rdPick();if(RD.q){RD.q.at=performance.now();RD.q.miss=0}
 $('#rdfb').textContent=RD.q?(RD.mode==='timed'?'Go!':'Play this note on the keyboard, or click its name.'):'Read as many notes as you can in one minute. Press Start when you are ready.';$('#rdstaff').classList.toggle('dim',!RD.q);if(RD.q)rdDraw();else{$('#rdstaff').innerHTML=''}rdUI()}
function rdAnswer(n,byName){const q=RD.q;if(!q||q.done)return;const ok=byName?((n-q.n)%12+12)%12===0:RD.any?((n-q.n)%12+12)%12===0:n===q.n;
 if(ok){q.done=1;RD.n++;if(!q.miss){RD.ok++;RD.st++;RD.times.push((performance.now()-q.at)/1000);if(RD.times.length>20)RD.times.shift()}else RD.st=0;
  if(RD.mode==='practice'){const k=RD.clef+RD.lv+RD.mode;if(RD.st>(RD.best[k]||0)){RD.best[k]=RD.st;rdSave()}}
  if(byName)earNotes([[q.n,0,.7]]);$('#rdstaff').classList.add('ok');$('#rdfb').textContent=(q.miss?'That\'s it: ':'Right: ')+rdName(q);RD.T.push(setTimeout(()=>{$('#rdstaff').classList.remove('ok');if($('#dread').open&&RD.q===q)rdAsk()},RD.mode==='timed'?250:700))}
 else{if(!q.miss){q.miss=1;RD.st=0}if(RD.mode==='timed'){RD.n++;$('#rdfb').textContent=`Not ${byName?NAMES[n%12]:nn(n)}: it was ${rdName(q)}`;q.done=1;RD.T.push(setTimeout(()=>{if($('#dread').open&&RD.q===q)rdAsk()},600));rdUI();return}
  $('#rdfb').textContent=`Not ${byName?NAMES[n%12]:nn(n)}. ${RD.lv<2?'Count the lines and spaces from a note you know.':'Try again.'}`+(q.miss>1||RD.lv===0?` The note is ${rdName(q)}, lit on the keyboard.`:'');q.miss++;if(q.miss>2||RD.lv===0)rdLight(q.n)}rdUI()}
function readHear(n){if(RD.q&&!RD.q.done)rdAnswer(n,false)}
function rdStart(){RD.ok=RD.n=RD.st=0;RD.times=[];RD.end=performance.now()+60000;clearInterval(RD.tick);RD.tick=setInterval(()=>{if(!$('#dread').open){clearInterval(RD.tick);return}if(performance.now()>=RD.end)rdFinish();else rdUI()},250);rdAsk()}
function rdFinish(){clearInterval(RD.tick);RD.end=0;const k=RD.clef+RD.lv+'timed',was=RD.best[k]||0;if(RD.ok>was){RD.best[k]=RD.ok;rdSave()}RD.q=null;RD.T.forEach(clearTimeout);rdLight(null);$('#rdstaff').innerHTML='';
 $('#rdfb').textContent=`Time! You read ${RD.ok} note${RD.ok===1?'':'s'} in a minute`+(RD.n>RD.ok?` (${RD.n-RD.ok} missed)`:'')+(RD.ok>was&&was?`, a new best (was ${was}).`:RD.ok>was?'.':`; your best is ${was}.`)+' Press Start to go again.';rdUI()}
async function openRead(){if(!window.ABCJS){try{await loadJS('vendor/abcjs.js')}catch(e){return toast(errMsg(e))}}if(T.on)stop();if(LS.on)lessonExit();document.querySelectorAll('dialog[open]').forEach(d=>d.close());RD.ok=RD.n=RD.st=0;RD.times=[];RD.end=0;$('#dread').show();rdAsk()}
const rdReset=()=>{clearInterval(RD.tick);RD.end=0;RD.ok=RD.n=RD.st=0;RD.times=[];rdSave();rdAsk()};
document.querySelectorAll('#dread [data-rc]').forEach(b=>b.onclick=()=>{RD.clef=b.dataset.rc;rdReset()});
document.querySelectorAll('#dread [data-rm]').forEach(b=>b.onclick=()=>{RD.mode=b.dataset.rm;rdReset()});
$('#rdlv').innerHTML=RDL.map((l,i)=>`<option value="${i}">${l.t}</option>`).join('');$('#rdlv').onchange=e=>{RD.lv=+e.target.value;rdReset()};$('#rdany').onchange=e=>{RD.any=e.target.checked;rdSave()};
$('#rdnames').onclick=e=>{const b=e.target.closest('[data-rn]');if(b)rdAnswer(+b.dataset.rn,true)};$('#rdnext').onclick=()=>{if(RD.q&&!RD.q.done){RD.n++;RD.st=0}rdAsk()};$('#rdgo').onclick=rdStart;
$('#dread').addEventListener('close',()=>{RD.T.forEach(clearTimeout);RD.T=[];clearInterval(RD.tick);RD.end=0;rdLight(null)});
/* ---------- sing along: your voice's pitch drawn over the piano roll, scored against the tune ---------- */
const SING={on:false,pts:[],an:null,src:null,buf:null,timer:0,hit:0,tot:0,best:0,last:null,tgt:null};
function singTarget(){const pick=n=>S.tracks.find(t=>t.name===n&&t.notes.length);return pick('Melody')||pick('Lead')||pick('Right hand')||(cur()&&!cur().pseudo&&cur().patch.engine!=='drums'&&cur().notes.length?cur():null)||S.tracks.find(t=>t.patch.engine!=='drums'&&t.notes.length)||null}
function singNoteAt(tr,b){let best=null;for(const n of tr.notes)if(n.t<=b&&n.t+n.d>b&&(!best||n.n>best.n))best=n;return best}
async function singToggle(on=!SING.on){if(on===SING.on)return;if(!on){SING.on=false;clearInterval(SING.timer);try{SING.src&&SING.an&&SING.src.disconnect(SING.an)}catch{}SING.src=SING.an=null;
  if(!VREC.on&&!(S.vsel>=0)&&!GT.stop)micClose();singUI();drawRoll();return}
 if(typeof gtPitch==='undefined')try{await loadJS('vendor/guitar.js')}catch(e){return toast(errMsg(e))}if(!await micOpen())return toast('Keystage needs the microphone to hear you sing');SING.on=true;SING.pts=[];SING.hit=SING.tot=0;SING.tgt=singTarget();
 if(!SING.tgt)toast('Sing along: there is no tune to follow, so your pitch is shown without a score');else toast('Sing along with “'+SING.tgt.name+'”: press Play and sing. Your pitch is drawn over the notes.');
 if(SING.tgt&&S.tracks.indexOf(SING.tgt)>=0&&cur()!==SING.tgt){S.sel=S.tracks.indexOf(SING.tgt);S.vsel=-1;renderAll();drawRoll()}SING.timer=setInterval(singTick,30);singUI()}
function singTick(){if(!SING.on)return;if(!MIC.src){micOpen();return}
 if(SING.src!==MIC.src){try{SING.src&&SING.an&&SING.src.disconnect(SING.an)}catch{}SING.an=A.ctx.createAnalyser();SING.an.fftSize=2048;SING.buf=new Float32Array(2048);MIC.src.connect(SING.an);SING.src=MIC.src}
 SING.an.getFloatTimeDomainData(SING.buf);const p=gtPitch(SING.buf,A.ctx.sampleRate,{fmin:70,fmax:1100,minRms:.008,threshold:.15});
 const m=p.hz&&p.clarity>.6?69+12*Math.log2(p.hz/440):null;SING.last=m;
 if(T.on&&m!=null){const b=beatAt(recNow()-.03);if(b>=0){let ok=null;const tg=SING.tgt&&singNoteAt(SING.tgt,b);
   if(tg){const d=((m-tg.n)%12+18)%12-6;ok=Math.abs(d)<=.5;SING.tot++;if(ok)SING.hit++}
   if(SING.pts.length>20000)SING.pts.splice(0,5000);SING.pts.push({b,m,ok})}}
 singUI()}
function singUI(){const b=$('#singb');b.setAttribute('aria-pressed',SING.on);b.classList.toggle('on',SING.on);const el=$('#singsc');el.hidden=!SING.on;if(!SING.on)return;
 const nm=SING.last!=null?NAMES[((Math.round(SING.last)%12)+12)%12]+(Math.floor(Math.round(SING.last)/12)-1):'–',pc=SING.tot>8?Math.round(100*SING.hit/SING.tot)+'% in tune':'';el.textContent=nm+(pc?' · '+pc:'')}
function singDraw(W){if(!SING.on&&!SING.pts.length)return;const pts=SING.pts;if(!pts.length)return;g.save();g.beginPath();g.rect(KW,RH,W-KW,cv.clientHeight-RH);g.clip();g.lineWidth=3;g.lineCap='round';let prev=null;
 for(const p of pts){const x=xOf(p.b),y=yOf(p.m)+R.rowH/2;if(x<KW-20||x>W+20){prev=null;continue}
  if(prev&&p.b-prev.b<.2&&p.b>prev.b&&Math.abs(p.m-prev.m)<3){g.strokeStyle=p.ok==null?'rgba(255,255,255,.85)':p.ok?'#57d38c':'#f2a93b';g.beginPath();g.moveTo(prev.x,prev.y);g.lineTo(x,y);g.stroke()}prev={b:p.b,m:p.m,x,y}}
 g.restore()}
function singStart(){if(!SING.on)return;SING.pts=SING.pts.filter(p=>p.b<S.head-1e-6||p.b>T.songEnd);SING.hit=SING.tot=0;SING.tgt=singTarget()}
function singStop(){if(!SING.on||SING.tot<20)return;const pc=Math.round(100*SING.hit/SING.tot);const best=pc>SING.best;if(best)SING.best=pc;
 toast(`You sang in tune ${pc}% of the time${best&&SING.best>0?' · your best so far':''}. Green is in tune, orange is off.`)}
$('#singb').onclick=e=>{e.currentTarget.blur();singToggle()};

/* ---------- chord and scale finder: any chord or scale, shown on the keys and played ---------- */
const FDCN={'':'major',m:'minor',dim:'diminished',aug:'augmented',sus2:'suspended 2nd',sus4:'suspended 4th','7':'dominant 7th',maj7:'major 7th',m7:'minor 7th','m7♭5':'half-diminished',dim7:'diminished 7th',mMaj7:'minor-major 7th','6':'major 6th',m6:'minor 6th','7sus4':'7th suspended 4th',add9:'added 9th',madd9:'minor added 9th','9':'dominant 9th',maj9:'major 9th',m9:'minor 9th','6/9':'six-nine','11':'dominant 11th','13':'dominant 13th','7♯9':'7th sharp 9th','7♭9':'7th flat 9th','5':'power chord'};
const FDSC={...Object.fromEntries(Object.entries(SCALES).filter(([k,v])=>v)),'Melodic minor':[0,2,3,5,7,9,11],'Lydian':[0,2,4,6,7,9,11],'Phrygian':[0,1,3,5,7,8,10],'Locrian':[0,1,3,5,6,8,10],'Whole tone':[0,2,4,6,8,10],'Chromatic':[0,1,2,3,4,5,6,7,8,9,10,11]};
const FDFL=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const FD={m:'chd',r:0,q:'',s:'Major',inv:0,lit:[]};
function fdFlat(){const mi=FD.m==='chd'?/^m(?!aj)|dim|♭5/.test(FD.q):/minor|Dorian|Phrygian|Locrian|Blues|pentatonic/.test(FD.s)&&!/Major/.test(FD.s);return [5,10,3,8,1].includes(FD.r)||(mi&&[0,2,5,7].includes(FD.r))}
const fdName=pc=>(fdFlat()?FDFL:NAMES)[((pc%12)+12)%12];
function fdDeg(iv,q){if(FD.m==='chd'){if(iv===2&&/9|11|13/.test(q))return '9';if(iv===5&&/11/.test(q))return '11';if(iv===9&&/13/.test(q))return '13';if(iv===3&&/♯9/.test(q))return '♯9';if(iv===1&&/♭9/.test(q))return '♭9';if(iv===9&&/dim7/.test(q))return '♭♭7'}return({0:'1',1:'♭2',2:'2',3:'♭3',4:'3',5:'4',6:'♭5',7:'5',8:FD.m==='chd'?'♯5':'♭6',9:'6',10:'♭7',11:'7'})[iv]}
function fdNotes(){if(FD.m==='scl'){const s=FDSC[FD.s]||FDSC.Major;return [...s.map(i=>60+FD.r+i),72+FD.r]}
 const iv=(CHT.find(c=>c[0]===FD.q)||CHT[0])[1];let ns=iv.map(i=>60+FD.r+i);if(FD.r>=7)ns=ns.map(n=>n-12);for(let k=0;k<FD.inv%ns.length;k++){const x=ns.shift();ns.push(x+12)}return ns}
function fdShow(){fdLight(false);const ns=fdNotes();FD.lit=ns;fdLight(true);
 const lab=FD.m==='chd'?fdName(FD.r)+FD.q:fdName(FD.r)+' '+FD.s.replace(/^(Major|Natural|Harmonic|Melodic|Minor|Blues|Whole|Chromatic)/,m=>m.toLowerCase()),full=FD.m==='chd'?fdName(FD.r)+' '+FDCN[FD.q]:lab;
 const ivs=FD.m==='chd'?(CHT.find(c=>c[0]===FD.q)||CHT[0])[1]:FDSC[FD.s];
 $('#fdname').textContent=FD.m==='chd'?lab+' · '+full:full;
 $('#fdnotes').textContent=ivs.map(i=>fdName(FD.r+i)).join('  ');$('#fddeg').textContent=ivs.map(i=>fdDeg(i,FD.q)).join('  ');
 document.querySelectorAll('#fdroots [data-r]').forEach(b=>{b.classList.toggle('on',+b.dataset.r===FD.r);b.textContent=fdFlat()&&FDFL[+b.dataset.r]!==NAMES[+b.dataset.r]?FDFL[+b.dataset.r]:NAMES[+b.dataset.r]});
 document.querySelectorAll('#fdtypes [data-q]').forEach(b=>b.classList.toggle('on',FD.m==='chd'?b.dataset.q===FD.q:b.dataset.q===FD.s));
 $('#fdinvl').hidden=FD.m!=='chd';$('#fdinv').innerHTML=['Root position','1st inversion','2nd inversion','3rd inversion','4th inversion','5th inversion'].slice(0,ivs.length).map((x,i)=>`<option value="${i}">${x}</option>`).join('');FD.inv=Math.min(FD.inv,ivs.length-1);$('#fdinv').value=FD.inv;
 const kw=$('#kw'),e=KEYEL[Math.min(...ns)],e2=KEYEL[Math.max(...ns)];if(e&&e2&&(e.offsetLeft<kw.scrollLeft||e2.offsetLeft+e2.offsetWidth>kw.scrollLeft+kw.clientWidth))kw.scrollTo({left:Math.max(0,e.offsetLeft-kw.clientWidth/3),behavior:'smooth'})}
function fdLight(on){for(const n of FD.lit)KEYEL[n]?.classList.toggle('fd',on);if(!on)FD.lit=[]}
function fdTypes(){const box=$('#fdtypes');box.innerHTML=FD.m==='chd'?CHT.map(([q])=>`<button class="sb" data-q="${esc(q)}" title="${esc(FDCN[q]||q)}">${q===''?'maj':esc(q)}</button>`).join(''):Object.keys(FDSC).map(k=>`<button class="sb" data-q="${esc(k)}">${esc(k)}</button>`).join('');
 document.querySelectorAll('#dfind [data-fm]').forEach(b=>b.classList.toggle('on',b.dataset.fm===FD.m))}
function fdPlay(){audio();const tr=cur()&&!cur().pseudo&&cur().patch.engine!=='drums'?cur():(EARTR.patch||(EARTR.patch=fpatch('Grand Piano')),EARTR),ns=FD.lit.length?FD.lit:fdNotes(),t0=A.ctx.currentTime+.05;
 if(FD.m==='chd'){ns.forEach(n=>startVoice(tr,n,.7,t0).stop(t0+1.2));ns.forEach((n,i)=>startVoice(tr,n,.6,t0+1.4+i*.22).stop(t0+1.4+i*.22+.5))}
 else{const seq=[...ns,...ns.slice(0,-1).reverse()];seq.forEach((n,i)=>startVoice(tr,n,.65,t0+i*.25).stop(t0+i*.25+.3))}}
function openFind(){if(!$('#fdroots').childElementCount)$('#fdroots').innerHTML=NAMES.map((x,i)=>`<button class="sb" data-r="${i}">${x}</button>`).join('');fdTypes();$('#dfind').show();fdShow()}
$('#dfind').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.fm){FD.m=b.dataset.fm;FD.inv=0;fdTypes();fdShow()}else if(b.dataset.r!=null){FD.r=+b.dataset.r;fdShow();fdPlay()}else if(b.dataset.q!=null){if(FD.m==='chd'){FD.q=b.dataset.q;FD.inv=0}else FD.s=b.dataset.q;fdShow();fdPlay()}else if(b.id==='fdplay')fdPlay()});
$('#fdinv').onchange=e=>{FD.inv=+e.target.value;fdShow();fdPlay()};
$('#dfind').addEventListener('close',()=>fdLight(false));
$('#lfindb').onclick=()=>{$('#dl').close();openFind()};

/* ---------- song analysis: tempo, beat grid, key, chords and melody from a recording ---------- */
/* x: mono Float32Array at 22050 Hz. Returns times in seconds. Runs in slices so the page stays responsive. */
/* Returns {dur,bpm,P,ph,beats,tempoSteady,maxDev,down,key,tune (cents),grid,
   chords:[{t0,t1,r,q,bass?}]  r = root pitch class (-1: no chord), q = a key of AN_QIV, bass = pitch class of the bass when it is not the root (slash chord),
   sections:[{t0,t1,label,name,bars}]  label 'A','B',... (the same letter = the same music), name 'Intro','Verse 1','Chorus 2','Bridge',...} */
const AN_SR=22050;
function fftMake(N){const lg=Math.log2(N),rev=new Uint32Array(N),cs=new Float64Array(N/2),sn=new Float64Array(N/2);
 for(let i=0;i<N;i++){let r=0;for(let b=0;b<lg;b++)r|=((i>>b)&1)<<(lg-1-b);rev[i]=r}for(let i=0;i<N/2;i++){cs[i]=Math.cos(-2*Math.PI*i/N);sn[i]=Math.sin(-2*Math.PI*i/N)}
 const re=new Float64Array(N),im=new Float64Array(N),win=new Float64Array(N);for(let i=0;i<N;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/N);
 /* magnitude spectrum of x[o..o+N) into out (N/2 bins) */
 return(x,o,out)=>{for(let i=0;i<N;i++){const j=rev[i],k=o+j;re[i]=k>=0&&k<x.length?x[k]*win[j]:0;im[i]=0}
  for(let s=2;s<=N;s<<=1){const h=s>>1,st=N/s;for(let i=0;i<N;i+=s)for(let j=0;j<h;j++){const a=i+j,b=a+h,c=cs[j*st],d=sn[j*st],tr=re[b]*c-im[b]*d,ti=re[b]*d+im[b]*c;re[b]=re[a]-tr;im[b]=im[a]-ti;re[a]+=tr;im[a]+=ti}}
  for(let i=0;i<out.length;i++)out[i]=Math.hypot(re[i],im[i])}}
const anYield=()=>new Promise(r=>setTimeout(r,0));
const KMAJ=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],KMIN=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
function corr(a,b){const n=a.length,ma=a.reduce((s,x)=>s+x,0)/n,mb=b.reduce((s,x)=>s+x,0)/n;let p=0,qa=0,qb=0;for(let i=0;i<n;i++){p+=(a[i]-ma)*(b[i]-mb);qa+=(a[i]-ma)**2;qb+=(b[i]-mb)**2}return p/Math.sqrt(qa*qb+1e-12)}
/* ---- tempo-following beats and the time warp that lines a recording up with a steady grid ---- */
/* ---------- beat tracking that follows a changing tempo ---------- */
/* dpBeats: env = onset envelope (>=0, one value per frame), fr = frames per second, P = global beat period in seconds (the seed).
   Dynamic programming over (frame, last beat interval): a beat sequence scores the onset strength under its beats, minus a
   penalty each time the interval changes (tempo continuity) and a small pull back toward P. Returns beat times in seconds. */
function dpBeats(env,fr,P,opts={}){const o={lo:.7,hi:1.43,a:20,b:.15,w:.5,c:.2,dur:env.length/fr,...opts},F=env.length,l0=Math.max(2,Math.floor(P*fr*o.lo)),l1=Math.max(l0+1,Math.ceil(P*fr*o.hi)),L=l1-l0+1;
 if(F<l1*2)return[];
 /* scale so a typical beat onset is about 1, and cap so one loud hit cannot outvote the tempo */
 const pk=[];for(let f=1;f<F-1;f++)if(env[f]>env[f-1]&&env[f]>=env[f+1])pk.push(env[f]);pk.sort((x,y)=>y-x);const nb=Math.max(1,Math.min(pk.length,Math.round(F/(P*fr))));let sc=0;for(let i=0;i<nb;i++)sc+=pk[i]||0;sc=sc/nb||1;
 const e=new Float32Array(F);for(let f=0;f<F;f++)e[f]=Math.min(2,env[f]/sc);
 const pen=new Float32Array(L*L),pull=new Float32Array(L),w=new Int32Array(L);for(let j=0;j<L;j++){pull[j]=o.b*Math.log((l0+j)/(P*fr))**2;w[j]=Math.max(2,Math.round((l0+j)*o.w));for(let k=0;k<L;k++){const d=Math.log((l0+j)/(l0+k))**2;pen[j*L+k]=o.a*d/(1+d/(o.c*o.c))}}
 const D=new Float32Array(F*L).fill(-1e9),bk=new Int16Array(F*L).fill(-1);
 for(let t=l0;t<F;t++)for(let j=0;j<L;j++){const p=t-l0-j;if(p<0)break;let best=e[p],bi=-1;
  if(p>=l0){const k0=Math.max(0,j-w[j]),k1=Math.min(L-1,j+w[j]),pb=p*L,pj=j*L;for(let k=k0;k<=k1;k++){const s=D[pb+k]-pen[pj+k];if(s>best){best=s;bi=k}}}
  D[t*L+j]=e[t]+best-pull[j];bk[t*L+j]=bi}
 /* best ending in the last beat period, then walk back */
 let bt=F-1,bj=0,bs=-1e9;for(let t=Math.max(l0,F-l1);t<F;t++)for(let j=0;j<L;j++)if(D[t*L+j]>bs){bs=D[t*L+j];bt=t;bj=j}
 const fb=[];for(;;){fb.push(bt);const k=bk[bt*L+bj];bt-=l0+bj;if(k<0){fb.push(bt);break}bj=k}fb.reverse();
 /* beats tracked through leading/trailing silence carry no information: drop them and re-extend below */
 let f0=0,f9=F-1;while(f0<F-1&&e[f0]<.2)f0++;while(f9>f0&&e[f9]<.2)f9--;while(fb.length>4&&fb[0]<f0-2)fb.shift();while(fb.length>4&&fb[fb.length-1]>f9+2)fb.pop();
 /* sub-frame time: parabola through the onset peak when the beat sits on one */
 const beats=fb.map(f=>{if(f>0&&f<F-1&&e[f]>.1&&e[f]>=e[f-1]&&e[f]>=e[f+1]){const d=e[f-1]-2*e[f]+e[f+1];if(d<0)return(f+.5*(e[f-1]-e[f+1])/d)/fr}return f/fr});
 /* cover the file: back to the first onset, forward to the end, continuing the tempo of the nearest few beats (least-squares slope) */
 const slope=(i,n)=>{i=Math.max(0,Math.min(beats.length-n,i));n=Math.min(n,beats.length);let sx=0,sy=0,sxx=0,sxy=0;for(let k=0;k<n;k++){sx+=k;sy+=beats[i+k];sxx+=k*k;sxy+=k*beats[i+k]}return(n*sxy-sx*sy)/(n*sxx-sx*sx)};
 const I0=slope(0,8),I1=slope(beats.length-8,8);
 while(beats[0]-I0>=Math.max(-.06,f0/fr-.3*I0))beats.unshift(beats[0]-I0);while(beats[beats.length-1]+I1<o.dur)beats.push(beats[beats.length-1]+I1);
 return beats}
/* steadiness: can one constant period explain every beat to within tol seconds? Also returns that straight-line fit (t = t0 + i*period). */
function steadiness(beats,tol=.035){const n=beats.length;if(n<3)return{steady:true,maxDev:0,t0:beats[0]||0,period:n>1?beats[1]-beats[0]:0};
 let sx=0,sy=0,sxx=0,sxy=0;for(let i=0;i<n;i++){sx+=i;sy+=beats[i];sxx+=i*i;sxy+=i*beats[i]}const period=(n*sxy-sx*sy)/(n*sxx-sx*sx),t0=(sy-period*sx)/n;
 let maxDev=0;for(let i=0;i<n;i++)maxDev=Math.max(maxDev,Math.abs(beats[i]-t0-i*period));return{steady:maxDev<=tol,maxDev,t0,period}}
/* beatPos: time (s) -> fractional beat index; beatTime: the inverse. Straight lines between beats, first/last interval continued outside. */
function beatPos(t,beats){const n=beats.length;if(n<2)return n?t-beats[0]:t;let lo=0,hi=n-2;if(t<=beats[0])hi=0;else if(t>=beats[n-1])lo=n-2;while(lo<hi){const m=(lo+hi+1)>>1;if(beats[m]<=t)lo=m;else hi=m-1}return lo+(t-beats[lo])/(beats[lo+1]-beats[lo])}
function beatTime(b,beats){const n=beats.length;if(n<2)return n?b+beats[0]:b;const i=Math.max(0,Math.min(n-2,Math.floor(b)));return beats[i]+(b-i)*(beats[i+1]-beats[i])}
/* ---------- time-warp audio without changing pitch (WSOLA) ---------- */
/* warpAudio(x, sr, src, dst): input time src[k] (s) lands at output time dst[k] (s), straight lines in between; before the first and
   after the last anchor the nearest segment's ratio continues. Output starts at output time 0 (input that maps before 0 is dropped,
   a gap is silence) and ends where the end of the input lands. src and dst: increasing, same length (>=2).
   Method: 46 ms Hann windows at 50% overlap; each window is taken from where the map says, nudged by up to +-10 ms to the offset
   whose waveform best continues the previous window (cross-correlation, coarse on a 4x-decimated copy, then fine). While the
   natural continuation of the previous window is within 5 ms of the map, it is used as is: unwarped stretches are copied exactly.
   A jump is put off (up to 25 ms of drift) while a note attack sits in the overlap, so attacks are not doubled or swallowed. */
function warpAudio(x,sr,src,dst){const n=x.length,K=src.length;if(K<2||K!==dst.length)return x.slice();
 const seg=(a,t)=>{let i=0,j=K-2;while(i<j){const m=(i+j+1)>>1;if(a[m]<=t)i=m;else j=m-1}return i},
  fwd=t=>{const i=seg(src,t);return dst[i]+(t-src[i])*(dst[i+1]-dst[i])/(src[i+1]-src[i])},inv=u=>{const i=seg(dst,u);return src[i]+(u-dst[i])*(src[i+1]-src[i])/(dst[i+1]-dst[i])};
 const H=Math.round(sr*.023),W=2*H,tol=Math.round(sr*.01),drift=Math.round(sr*.025),D=sr>=32000?4:2,pad=W+2*tol+8*D,outLen=Math.max(0,Math.round(fwd(n/sr)*sr)),out=new Float32Array(outLen+W);
 /* padded input, a decimated copy with running energy for the coarse search */
 const xp=new Float32Array(n+2*pad);xp.set(x,pad);const nd=Math.floor(xp.length/D),xd=new Float32Array(nd),cum=new Float64Array(nd+1);
 for(let i=0;i<nd;i++){let s=0;for(let k=0;k<D;k++)s+=xp[i*D+k];xd[i]=s/D;cum[i+1]=cum[i]+xd[i]*xd[i]}
 const win=new Float32Array(W);for(let i=0;i<W;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/W);
 /* attacks: 6 ms blocks whose high-frequency energy jumps well above the blocks before; at[i] counts them up to block i */
 const B=Math.round(sr*.006),nb=Math.floor(xp.length/B),hf=new Float64Array(nb),att=new Int32Array(nb+1);let tot=0;
 for(let b=0;b<nb;b++){let e=0;for(let i=b*B+1;i<(b+1)*B;i++){const d=xp[i]-xp[i-1];e+=d*d}hf[b]=e;tot+=e}
 for(let b=0;b<nb;b++){const p=b>2?(hf[b-1]+hf[b-2]+hf[b-3])/3:0;att[b+1]=att[b]+(hf[b]>2.5*p+.02*tot/nb?1:0)}
 const hit=(a,b)=>{a=Math.max(0,Math.floor(a/B));b=Math.min(nb,Math.ceil(b/B));return b>a&&att[b]>att[a]};
 const Hd=Math.floor(H/D),lim=v=>Math.max(0,Math.min(xp.length-W,v));let prev=NaN;
 for(let m=0;(m-1)*H<outLen;m++){/* window m covers output [(m-1)H,(m+1)H); tg = where its start sits in the padded input */
  const tg=Math.round(inv(m*H/sr)*sr)-H+pad,nat=prev+H;let s=lim(tg);
  if(nat===nat&&nat>=0&&nat<=xp.length-W&&tg>-W&&tg<xp.length){
   if(Math.abs(nat-tg)<=tol>>1)s=nat;
   else if(Math.abs(nat-tg)<=drift&&hit(Math.min(nat,tg-tol)+.2*H,Math.max(nat,tg+tol)+.8*H))s=nat;
   else{/* coarse: best continuation of the previous window among starts tg-tol..tg+tol, on the decimated copy */
    const a=Math.round(nat/D),c0=Math.max(0,Math.round((tg-tol)/D)),c1=Math.min(nd-Hd-1,Math.round((tg+tol)/D));let bs=-1e30,bc=-1;
    if(a+Hd<nd)for(let c=c0;c<=c1;c++){let p=0;for(let i=0;i<Hd;i++)p+=xd[a+i]*xd[c+i];const q=p/Math.sqrt(cum[c+Hd]-cum[c]+1e-9);if(q>bs){bs=q;bc=c}}
    if(bc>=0&&bs>0){/* fine: +-D samples around it at full rate */
     let fs=-1e30;for(let c=lim(bc*D-D);c<=lim(bc*D+D);c++){let p=0,e=1e-9;for(let i=0;i<H;i+=2){p+=xp[nat+i]*xp[c+i];e+=xp[c+i]*xp[c+i]}const q=p/Math.sqrt(e);if(q>fs){fs=q;s=c}}}}}
  const o=(m-1)*H;for(let i=o<0?-o:0;i<W&&o+i<outLen;i++)out[o+i]+=xp[s+i]*win[i];prev=s}
 return out.subarray(0,outLen)}
/* ---------- chords ---------- */
/* chord qualities: intervals from the root (AN_QIV, what the app voices) and the suffix shown after the root name (AN_QN) */
const AN_QIV={maj:[0,4,7],min:[0,3,7],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],aug:[0,4,8],'6':[0,4,7,9],m6:[0,3,7,9],'9':[0,4,7,10,14],add9:[0,4,7,14],m7b5:[0,3,6,10],dim7:[0,3,6,9],'7sus4':[0,5,7,10]};
const AN_QN={maj:'',min:'m','7':'7',maj7:'maj7',m7:'m7',sus2:'sus2',sus4:'sus4',dim:'dim',aug:'aug','6':'6',m6:'m6','9':'9',add9:'add9',m7b5:'m7♭5',dim7:'dim7','7sus4':'7sus4'};
/* tuned on rendered songs (tools/tune.js).
   h3,h5,h7: how much of a lower peak is taken off a peak that sits where its 3rd/5th/7th overtone would be (w7: half-width in semitones for the 7th);
   tw0,tw1: a peak this far (semitones) from the note's pitch counts fully / not at all; b3: h3 for the bass chroma;
   wb,wbi: bass on the root / on another chord note; dia: chord made of the key's notes; pen: what a quality must beat a plain triad by;
   mv: price of a chord change on a downbeat / half bar / other beat; vote,vm: share of beats (and margin) a rare quality must win in its span;
   slw: weight of a bar's first beat for the bass; sl1,sl2: how much stronger than the root the bass must be for a slash chord (chord note / other note) */
const AN_P={h3:.5,h5:.3,h7:.5,w7:.2,tw0:.15,tw1:.35,b3:1,wb:.33,wbi:.075,dia:.04,
 pen:{maj:0,min:0,'7':.06,maj7:.03,m7:.06,sus2:.11,sus4:.16,dim:.1,aug:.1,'6':.14,m6:.1,'9':.12,add9:.11,m7b5:.1,dim7:.1,'7sus4':.18},
 mv:[.1,.35,.55],vote:.6,vm:.02,slw:3,sl1:2,sl2:3.75};
const AN_NB=16;
const anT=(()=>{const cen=v=>{const m=v.reduce((a,z)=>a+z,0)/12;let s=0;v=v.map(z=>{z-=m;s+=z*z;return z});s=Math.sqrt(s)||1;return v.map(z=>z/s)},T=[];
 for(let r=0;r<12;r++)for(const q in AN_QIV){const t=new Array(12).fill(0);AN_QIV[q].forEach((iv,j)=>t[(r+iv)%12]=j===0?1:j===2?.85:j>=3?.75:.9);T.push({r,q,t:cen(t),pcs:AN_QIV[q].map(iv=>(r+iv)%12),minor:AN_QIV[q][1]===3})}return{T,cen}})();
/* F: per-beat features {nB,bc (treble chroma),bb (bass chroma),be (energy),low (low-band onset)}. Returns {key,down,chords:[{b0,b1,r,q,bass?}]} in beats. */
function anChords(F,p=AN_P){const{nB,bc,bb,be,low}=F,{T,cen}=anT,NT=T.length,NQ=NT/12;
 /* key (first guess, from the pitch-class profile) */
 const tot=new Float64Array(12);bc.forEach(c=>c.forEach((z,k)=>tot[k]+=z));let key={s:-2};for(let r=0;r<12;r++)for(const[mode,pf]of[['maj',KMAJ],['min',KMIN]]){const s=corr([...tot],pf.map((_,k)=>pf[((k-r)%12+12)%12]));if(s>key.s)key={root:r,mode,s}}
 /* every chord (12 roots x 16 qualities) scored per beat: template match on the treble chroma, plus the bass on the root (or, weaker, on another
    chord note: inversions), plus a bonus for chords made of the key's notes, minus the quality's penalty (rare qualities need clear evidence) */
 const scl=new Set((key.mode==='maj'?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10]).map(d=>(d+key.root)%12)),dia=T.map(t=>t.pcs.slice(0,3).every(k=>scl.has(k))?p.dia:0),pen=T.map(t=>p.pen[t.q]);
 const eMax=Math.max(...be,1e-9),em=bc.map((c,i)=>{const v=cen([...c]),bmx=Math.max(...bb[i])||1,bn=bb[i],quiet=be[i]<eMax*.004,e=new Array(NT+1);
  for(let s=0;s<NT;s++){const t=T[s];if(quiet){e[s]=-1;continue}let d=0;for(let k=0;k<12;k++)d+=t.t[k]*v[k];let bi=0;for(let j=1;j<t.pcs.length;j++)bi=Math.max(bi,bn[t.pcs[j]]);e[s]=d+(p.wb*bn[t.r]+p.wbi*bi)/bmx+dia[s]-pen[s]}
  e[NT]=quiet?.9:.1;return e});
 /* downbeat: the phase (of four) where changes of the chord's root and low-end hits are most common */
 const raw=em.map(e=>{const s=e.indexOf(Math.max(...e));return s<NT?T[s].r:-1});let dph=0,dbs=-1;for(let k=0;k<4;k++){let s=0,n=0;for(let i=1;i<nB;i++)if((i%4)===k){s+=(raw[i]!==raw[i-1]?1:0)+.002*low[i];n++}s/=n||1;if(s>dbs){dbs=s;dph=k}}
 /* smoothing (Viterbi): a chord stays, or the best other chord takes over at a price that is lowest on bar lines */
 const S0=NT+1,back=[];let cur=em[0]||[];for(let i=1;i<nB;i++){const pn=((i-dph)%4+4)%4===0?p.mv[0]:((i-dph)%2+2)%2===0?p.mv[1]:p.mv[2],bi=cur.indexOf(Math.max(...cur)),bv=cur[bi],nx=new Array(S0),bk=new Int16Array(S0);
  for(let s=0;s<S0;s++){const stay=cur[s],move=bv-pn;if(stay>=move){nx[s]=stay+em[i][s];bk[s]=s}else{nx[s]=move+em[i][s];bk[s]=bi}}back.push(bk);cur=nx}
 const path=new Array(nB);path[nB-1]=cur.indexOf(Math.max(...cur));for(let i=nB-1;i>0;i--)path[i-1]=back[i-1][path[i]];
 /* rare qualities must hold for most beats of their span (a passing melody note makes a 6 or sus for a beat, the band's chord lasts); else the plain triad */
 for(let a=0;a<nB;){let b=a+1;while(b<nB&&path[b]===path[a])b++;const s=path[a];if(s<NT&&T[s].q!=='maj'&&T[s].q!=='min'){const s0=s-s%NQ,s1=s0+1;let n=0,d0=0,d1=0;for(let i=a;i<b;i++){if(em[i][s]>Math.max(em[i][s0]+pen[s0],em[i][s1]+pen[s1])-pen[s]+p.vm)n++;d0+=em[i][s0];d1+=em[i][s1]}
   if(n<p.vote*(b-a)){const t=d0>=d1?s0:s1;for(let i=a;i<b;i++)path[i]=t}}a=b}
 const chords=[];path.forEach((s,i)=>{const c=s<NT?T[s]:null,l=chords[chords.length-1];if(l&&l.c===c)l.b1=i+1;else chords.push({c,b0:i,b1:i+1})});
 /* slash chords: bar by bar within a chord, the bass (its first beat counts most) sits clearly on another note than the root */
 {const o=[];for(const c of chords){if(!c.c){o.push(c);continue}let a=c.b0;while(a<c.b1){let b=a+1;while(b<c.b1&&((b-dph)%4+4)%4!==0)b++;if(c.b1-b<2)b=c.b1;
    const s=new Float64Array(12);for(let i=a;i<b;i++){const w=i===a?p.slw:1;for(let k=0;k<12;k++)s[k]+=w*bb[i][k]}
    const m=s.indexOf(Math.max(...s)),r=c.c.r,bass=m!==r&&s[m]>(c.c.pcs.includes(m)?p.sl1:p.sl2)*s[r]?m:undefined,l=o[o.length-1];
    if(l&&l.c===c.c&&l.bass===bass&&l.b1===a)l.b1=b;else o.push({c:c.c,b0:a,b1:b,bass});a=b}}
  chords.length=0;chords.push(...o)}
 /* key, settled from the chords: the key whose scale holds most of them, and whose home chord is used most and at the ends (or its dominant at the very end) */
 {const len=c=>c.b1-c.b0,ks=[];let j0=0,jl=chords.length-1;while(j0<jl&&!chords[j0].c)j0++;while(jl>j0&&!chords[jl].c)jl--;for(let r=0;r<12;r++)for(const mode of['maj','min']){const sc=(mode==='maj'?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10]).map(d=>(d+r)%12);let s=0;
   chords.forEach((c,j)=>{if(!c.c)return;const L=len(c),tri=c.c.pcs.slice(0,3).every(k=>sc.includes(k)),home=c.c.r===r&&c.c.minor===(mode==='min');s+=L*(tri?1:0)+L*(home?.6:0)+(home&&(j<=1||j===jl)?(j===j0?4:3):0)+(j===jl&&!c.c.minor&&c.c.r===(r+7)%12?1.5:0)});
   const pf=mode==='maj'?KMAJ:KMIN;s=s/nB+.15*corr([...tot],pf.map((_,k)=>pf[((k-r)%12+12)%12]));ks.push({root:r,mode,s})}
  ks.sort((a,b)=>b.s-a.s);key={root:ks[0].root,mode:ks[0].mode,s:ks[0].s}}
 return{key,down:dph,chords:chords.map(c=>{const o={b0:c.b0,b1:c.b1,r:c.c?c.c.r:-1,q:c.c?c.c.q:''};if(c.bass!==undefined)o.bass=c.bass;return o})}}
/* ---------- sections ---------- */
/* wT,wC,wL: weights of timbre, harmony and loudness in the bar-to-bar similarity; th: novelty a boundary must reach; lp: prior on section length in bars;
   wR: weight of the chord sequence (vs timbre) when two sections are compared; tau: similarity above which two sections get the same letter */
const AN_S={wT:.5,wC:.35,wL:.15,th:.35,lp:{8:0,4:-.12,16:-.08,12:-.3,24:-.4,2:-.6,6:-.6,10:-.6,14:-.6,20:-.5},lpOdd:-1.2,wR:.5,tau:.5,dl:.15,solo:.6};
/* F: per-beat features (see anChords), dph: downbeat phase. Returns [{t0,t1,label,name,bars}] */
function anSections(F,dph,p=AN_S){const{nB,beats,dur,bc,be,bm}=F;if(nB<24)return[];
 /* bars: four beats from each downbeat (beats before the first downbeat make a short opening bar) */
 const st=[];for(let i=dph;i<nB;i+=4)st.push(i);if(dph>0)st.unshift(0);if(nB-st[st.length-1]<3&&st.length>1)st.pop();
 const n=st.length,en=k=>k+1<n?st[k+1]:nB,eMax=Math.max(...be,1e-9),NT=bm[0].length,loud=[],sil=[],tim=[],c12=[],c48=[];
 for(let k=0;k<n;k++){let e=0,m=0;const t=new Float64Array(NT),c=new Float64Array(12),cc=new Float64Array(48);
  for(let i=st[k];i<en(k);i++){e+=be[i];m++;for(let j=0;j<NT;j++)t[j]+=bm[i][j];const q=Math.min(3,i-st[k]);for(let j=0;j<12;j++){c[j]+=bc[i][j];cc[q*12+j]+=bc[i][j]}}
  e/=m;loud.push(10*Math.log10(e/eMax+1e-7));sil.push(e<eMax*.004);tim.push(t.map(z=>z/m));const s=c.reduce((a,z)=>a+z,0)||1;c12.push(c.map(z=>z/s));c48.push(cc.map(z=>z/s))}
 let a0=0,a1=n;while(a0<n&&sil[a0])a0++;while(a1>a0&&sil[a1-1])a1--;if(a1-a0<6)return[];
 /* features relative to the song's average (z-scores for timbre), so that what the bars have in common does not count as similarity */
 const zs=(V,sd)=>{const d=V[0].length,mu=new Float64Array(d),sg=new Float64Array(d);let m=0;for(let k=a0;k<a1;k++){m++;for(let j=0;j<d;j++){mu[j]+=V[k][j];sg[j]+=V[k][j]**2}}
  for(let j=0;j<d;j++){mu[j]/=m;sg[j]=Math.sqrt(Math.max(1e-12,sg[j]/m-mu[j]**2))}return V.map(v=>v.map((z,j)=>(z-mu[j])/(sd?sg[j]+1e-3:1)))};
 const cos=(a,b)=>{let s=0,x=0,y=0;for(let i=0;i<a.length;i++){s+=a[i]*b[i];x+=a[i]*a[i];y+=b[i]*b[i]}return s/Math.sqrt(x*y+1e-12)};
 const tz=zs(tim,1),cz=zs(c12,0),rz=zs(c48,0);
 const nov=new Float64Array(n+1),Sh=[],Sr=[];for(let i=0;i<n;i++){Sh.push(new Float64Array(n));Sr.push(new Float64Array(n))}
 for(let i=a0;i<a1;i++)for(let j=i;j<a1;j++){const T=cos(tz[i],tz[j]),L=1-Math.min(1,Math.abs(loud[i]-loud[j])/10)*2;
  Sh[i][j]=Sh[j][i]=p.wT*T+p.wC*cos(cz[i],cz[j])+p.wL*L;Sr[i][j]=Sr[j][i]=p.wR*cos(rz[i],rz[j])+(1-p.wR)*(.75*T+.25*L)}
 /* novelty: how different the bars before and after a bar line are, compared with how alike each side is in itself (checkerboard kernel, 4 and 8 bars) */
 for(let b=a0+2;b<=a1-2;b++){let v=0;for(const L of[4,8]){const g=i=>Math.exp(-.5*((i+.5)/(L*.6))**2);let wa=0,wb=0,wx=0,sa=0,sb=0,sx=0;
   for(let i=-L;i<L;i++)for(let j=-L;j<L;j++){const x=b+i,y=b+j;if(x<a0||y<a0||x>=a1||y>=a1||x===y)continue;const w=g(i<0?-i-1:i)*g(j<0?-j-1:j),s=Sh[x][y];if(i<0&&j<0){sa+=w*s;wa+=w}else if(i>=0&&j>=0){sb+=w*s;wb+=w}else{sx+=w*s;wx+=w}}
   v+=.5*(.5*(sa/(wa||1)+sb/(wb||1))-sx/(wx||1))}nov[b]=Math.max(0,v)}
 {const pk=[];for(let b=a0+1;b<a1;b++)if(nov[b]>nov[b-1]&&nov[b]>=nov[b+1])pk.push(nov[b]);pk.sort((x,y)=>y-x);const sc=pk[Math.min(3,pk.length-1)]||1;for(let b=0;b<=n;b++)nov[b]=Math.min(1.5,nov[b]/sc)}
 /* boundaries: the set of bar lines with the most novelty, where sections of 8 (4, 16) bars cost nothing and odd lengths cost a lot (dynamic programming) */
 const best=new Float64Array(n+1).fill(-1e9),from=new Int32Array(n+1);best[a0]=0;
 for(let j=a0+1;j<=a1;j++)for(let i=Math.max(a0,j-32);i<j;i++){const l0=j-i,end=j===a1,len=end&&l0>4&&l0%4<=2?l0-l0%4:l0/* a closing bar or two after the last section belongs to it */,edge=i===a0||end,lp=end&&l0<3&&i>a0?-2:p.lp[len]!==undefined?p.lp[len]:edge&&len<8?-.5:p.lpOdd,s=best[i]+(i>a0?nov[i]-p.th:0)+(edge&&len<=8?Math.max(lp,-.3):lp);if(s>best[j]){best[j]=s;from[j]=i}}
 let segs=[];for(let j=a1;j>a0;j=from[j])segs.unshift({a:from[j],b:j});
 /* which sections are the same: bar by bar (chords in order, timbre, loudness), then average-link clustering.
    A longer section is compared tile by tile (a 16-bar verse is twice the 8-bar verse: every tile must match); bars that differ weigh double */
 const al=(x,y,o)=>{const L=x.b-x.a,v=[];for(let k=0;k<L;k++)v.push(Sr[x.a+k][y.a+o+k]);v.sort((p,q)=>p-q);let s=0,w=0;v.forEach((z,k)=>{const g=k<L/2?2:1;s+=g*z;w+=g});return s/w};
 const sim=(x,y)=>{if(x.b-x.a>y.b-y.a)[x,y]=[y,x];const L=x.b-x.a,Ly=y.b-y.a;if(Ly===L)return al(x,y,0);if(Ly%L||L<4){let bs=-1;for(let o=0;o+L<=Ly;o++)bs=Math.max(bs,al(x,y,o));return bs-p.dl}let ms=1;for(let o=0;o+L<=Ly;o+=L)ms=Math.min(ms,al(x,y,o));return ms};
 /* a long section whose halves differ, one of them matching another section, is two sections (a boundary without much novelty) */
 for(let i=0;i<segs.length;i++){const s=segs[i],L=s.b-s.a;if(L<8||L%8)continue;const h1={a:s.a,b:s.a+L/2},h2={a:s.a+L/2,b:s.b};if(sim(h1,h2)>=p.tau)continue;
  if(segs.some(t=>t!==s&&t.b-t.a<=L/2&&(sim(t,h1)>p.tau)!==(sim(t,h2)>p.tau))){segs.splice(i,1,h1,h2);i++}}
 const m=segs.length,M=segs.map(x=>segs.map(y=>x===y?1:sim(x,y)));let cl=segs.map((_,i)=>[i]);
 for(;;){let bs=p.tau,bi=-1,bj=-1;for(let i=0;i<cl.length;i++)for(let j=i+1;j<cl.length;j++){let s=0;for(const x of cl[i])for(const y of cl[j])s+=M[x][y];s/=cl[i].length*cl[j].length;if(s>bs){bs=s;bi=i;bj=j}}
  if(bi<0)break;cl[bi]=cl[bi].concat(cl[bj]);cl.splice(bj,1)}
 cl.forEach((c,ci)=>c.forEach(i=>segs[i].c=ci));
 /* neighbours with the same letter are one section; letters in order of appearance */
 {const o=[];for(const s of segs){const l=o[o.length-1];if(l&&l.c===s.c)l.b=s.b;else o.push({...s})}segs=o}
 const ids=[];segs.forEach(s=>{if(!ids.includes(s.c))ids.push(s.c);s.c=ids.indexOf(s.c)});
 /* names. Chorus: repeated and loud. Verse: repeated, leads to the chorus (pre-chorus between them). Intro/outro: the ends. One-offs: solo when the
    chords are a known section's with another sound, bridge otherwise (second half) or interlude. Nothing repeats: 'Part A', 'Part B'. */
 const K=ids.length,cs=[];for(let c=0;c<K;c++){const ss=segs.filter(s=>s.c===c);let l=0,bars=0;for(const s of ss)for(let k=s.a;k<s.b;k++){l+=loud[k];bars++}cs.push({c,n:ss.length,bars,loud:l/bars,name:''})}
 const rep=cs.filter(c=>c.n>1),mL=cs.reduce((a,c)=>a+c.loud*c.bars,0)/(a1-a0),nextOf=(x,y)=>segs.filter((s,i)=>s.c===x.c&&segs[i+1]&&segs[i+1].c===y.c).length;
 let cho=null,ver=null,pre=null;for(const c of rep){c.sc=(c.loud-mL)/3+.5*c.n;if(!cho||c.sc>cho.sc)cho=c}
 if(cho){cho.name='Chorus';const lead=rep.filter(c=>c!==cho).map(c=>({c,k:nextOf(c,cho)})).filter(x=>x.k>0&&x.k*2>=x.c.n).sort((x,y)=>y.k-x.k)[0];
  if(lead){const bf=rep.filter(c=>c!==cho&&c!==lead.c).map(c=>({c,k:nextOf(c,lead.c)})).filter(x=>x.k>0&&x.k*2>=x.c.n).sort((x,y)=>y.k-x.k)[0];if(bf){ver=bf.c;pre=lead.c}else ver=lead.c}
  else ver=rep.filter(c=>c!==cho).sort((x,y)=>y.bars-x.bars)[0]||null}
 else if(rep.length){ver=rep.sort((x,y)=>y.bars-x.bars)[0]}
 if(ver)ver.name='Verse';if(pre)pre.name='Pre-chorus';
 const chSim=(s,c)=>{let bs=-1;for(const t of segs)if(t.c===c.c){let x=s,y=t;if(x.b-x.a>y.b-y.a)[x,y]=[y,x];const L=x.b-x.a;for(let o=0;o+L<=y.b-y.a;o++){let v=0;for(let k=0;k<L;k++)v+=cos(rz[x.a+k],rz[y.a+o+k]);bs=Math.max(bs,v/L)}}return bs};
 const cnt={},tot={};segs.forEach((s,i)=>{const c=cs[s.c];let nm=c.name;
  if(!nm){if(!rep.length)nm='Part '+String.fromCharCode(65+Math.min(25,s.c));/* nothing repeats (a short clip): no roles to tell */else if(i===0)nm='Intro';else if(i===segs.length-1)nm='Outro';else if(c.n===1&&[ver,cho].some(k=>k&&chSim(s,k)>p.solo))nm='Solo';else if(c.n===1&&s.a-a0>=(a1-a0)*.4)nm='Bridge';else nm='Interlude'}
  s.nm=nm;tot[nm]=(tot[nm]||0)+1});
 return segs.map(s=>{const k=(cnt[s.nm]=(cnt[s.nm]||0)+1);return{t0:beats[st[s.a]],t1:s.b<n?beats[st[s.b]]:dur,label:String.fromCharCode(65+Math.min(25,s.c)),name:s.nm+(tot[s.nm]>1?' '+k:''),bars:s.b-s.a}})}
async function analyzeSong(x,prog=()=>{},cancel=()=>false,opt){const sr=AN_SR,dur=x.length/sr;
 /* pass 1: short frames (2048, hop 256) for onsets and melody salience */
 const N1=2048,H1=256,B1=Math.ceil(5000*N1/sr),F1=Math.max(1,Math.floor(x.length/H1)),fr=sr/H1,fft1=fftMake(N1),mag=new Float64Array(N1/2),prev=new Float64Array(B1);
 const onset=new Float32Array(F1),lowOn=new Float32Array(F1),energy=new Float32Array(F1);
 /* band energies (16 bands, 60 Hz - 5 kHz, equal steps in log frequency): the timbre that tells sections apart */
 const band=new Float32Array(F1*AN_NB),bandOf=new Uint8Array(B1);for(let i=1;i<B1;i++)bandOf[i]=Math.max(0,Math.min(AN_NB-1,Math.floor(AN_NB*Math.log(i*sr/N1/60)/Math.log(5000/60))));
 const binLo=Math.floor(150*N1/sr);
 for(let f=0;f<F1;f++){fft1(x,f*H1-N1/2,mag);let e=0,fl=0,lf=0;
  const fb=f*AN_NB;
  for(let i=1;i<B1;i++){const m=mag[i];e+=m*m;band[fb+bandOf[i]]+=m*m;const l=Math.log1p(100*m),d=l-prev[i];if(d>0){fl+=d;if(i<binLo)lf+=d}prev[i]=l}
  onset[f]=fl;lowOn[f]=lf;energy[f]=e;
  if(f%1500===0){prog(.25*f/F1,'Listening for the beat');await anYield();if(cancel())return null}}
 /* tempo: autocorrelation of the onset curve with a preference for 70–150 BPM */
 const on=new Float32Array(F1),aw=Math.round(fr*.4);{let s=0;const q=[];for(let f=0;f<F1;f++){q.push(onset[f]);s+=onset[f];if(q.length>2*aw+1)s-=q.shift();const avg=s/q.length;on[f]=Math.max(0,onset[f]-avg)}}
 {let m=0,v=0;for(const z of on){m+=z}m/=F1;for(const z of on)v+=(z-m)**2;const sd=Math.sqrt(v/F1)||1;for(let f=0;f<F1;f++)on[f]/=sd}
 const ac=l=>{let s=0;for(let f=l;f<F1;f++)s+=on[f]*on[f-l];return s/(F1-l)};
 let bestL=0,bestS=-1e9;const lMin=Math.floor(fr*60/200),lMax=Math.ceil(fr*60/55),acv=new Float64Array(lMax*2+2);for(let l=lMin;l<=Math.min(lMax*2+1,F1-1);l++)acv[l]=ac(l);
 const scv=new Float64Array(lMax+2).fill(-1e9);
 for(let l=lMin;l<=lMax;l++){const bpm=60*fr/l,pr=Math.exp(-.5*(Math.log2(bpm/110)/.8)**2),sc=(acv[l]+.5*(acv[2*l]||0))*pr;scv[l]=sc;if(sc>bestS){bestS=sc;bestL=l}}
 prog(.27,'Finding the tempo');await anYield();
 /* fine grid: the steady beat (period and phase) that lines up best with the onsets over the whole song */
 const sm=new Float32Array(F1);for(let f=0;f<F1;f++){let s=0;for(let k=-3;k<=3;k++){const g=f+k;if(g>=0&&g<F1)s+=on[g]*Math.exp(-k*k/4.5)}sm[f]=s}
 const at=t=>{const p=t*fr,i=Math.floor(p),w=p-i;return i>=0&&i<F1-1?sm[i]*(1-w)+sm[i+1]*w:0};
 /* beats: follow the player's tempo with dynamic programming, seeded by the global period */
 let P=bestL/fr,beats=dpBeats(sm,fr,P,{dur}),ph,grid=0;const mean=b=>{let s=0;for(const t of b)s+=at(t);return s/(b.length||1)};
 /* the steady beat (one period and phase) that lines up best with the onsets over the whole song */
 const rigid=P=>{let best={s:-1e9};const bpm0=60/P;
  for(let b=bpm0*.97;b<=bpm0*1.03;b+=.02){const p=60/b,nb=Math.floor(dur/p);for(let ph=0;ph<p;ph+=.006){let s=0;for(let i=0;i<nb;i++)s+=at(ph+i*p);s/=nb;if(s>best.s)best={s,p,ph}}}return best};
 /* share of the beats that sit on the grid g (k=1) or on it and halfway between (k=2) */
 const onG=(bt,g,k)=>bt.filter(t=>{const z=k*(t-g.ph)/g.p;return Math.abs(z-Math.round(z))*g.p/k<.04}).length/(bt.length||1);
 let best=rigid(P);
 /* steady playing: the tracked beats fit one straight line, or the rigid grid catches the onsets about as well as the tracked beats do,
    or most tracked beats sit on the rigid grid or halfway between (club tracks: the tracker can drift onto the off-beat in a breakdown) */
 const st=steadiness(beats),onGrid=onG(beats,best,2);let tempoSteady=st.steady||beats.length<8||best.s>=.9*mean(beats)||onGrid>=.8,maxDev=st.maxDev;
 /* no steady beat at the likeliest period: the period itself may be the wrong one. Where every eighth note is played, three eighths repeat as well
    as two or four do, and a grid of three eighths in 4/4 lands on strong and weak notes in turn, so it never looks steady. The next likeliest
    periods get their turn before the tempo is called free. One is taken only on clear evidence, which a free tempo cannot give at any period:
    its rigid grid catches the onsets as well as beats tracked from it do, and those beats sit on that grid */
 if(!tempoSteady){const alt=[];for(let l=lMin;l<=lMax;l++)if(scv[l]>0&&scv[l]>scv[l-1]&&scv[l]>=scv[l+1]&&Math.abs(l-bestL)>.04*bestL)alt.push(l);alt.sort((a,b)=>scv[b]-scv[a]);
  for(const l of alt.slice(0,4)){await anYield();if(cancel())return null;const b2=dpBeats(sm,fr,l/fr,{dur});if(b2.length<8)continue;const g=rigid(l/fr);
   if(g.s>=.9*mean(b2)&&onG(b2,g,1)>=.8){best=g;tempoSteady=true;maxDev=steadiness(b2).maxDev;break}}}
 if(tempoSteady){P=best.p;ph=best.ph;grid=best.s;while(ph-P>-.06)ph-=P;const n=Math.floor((dur-ph)/P)+1;beats=[];for(let i=0;i<n;i++)beats.push(Math.max(0,ph+i*P))}
 else{/* tracked at twice the beat? then every other beat is weak (often empty): track again at half the tempo */
  const med=v=>v.sort((a,b)=>a-b)[v.length>>1]||0,ivs=()=>beats.slice(1).map((b,i)=>b-beats[i]),md=k=>med(beats.filter((_,i)=>(i&1)===k).map(at)),m0=md(0),m1=md(1);
  if(Math.min(m0,m1)<.3*Math.max(m0,m1)&&P<.6){const b2=dpBeats(sm,fr,2*med(ivs()),{dur});if(b2.length>3)beats=b2}
  P=med(ivs());ph=beats[0];beats[0]=Math.max(0,ph);grid=mean(beats)}
 const bpm=60/P,nB=beats.length,bEnd=i=>i+1<nB?beats[i+1]:beats[i]+P;
 prog(.4,'Finding the chords');await anYield();
 /* pass 2: long frames (8192, hop 1024). Spectral peaks (sub-bin frequency by a parabola through the log magnitudes) are kept,
    so that the tuning can be measured first and each peak then lands on the right note; peaks that stand out of their
    neighbourhood are the harmonic part of the sound (drums and noise have none). */
 const N2=8192,H2=1024,F2=Math.max(1,Math.floor(x.length/H2)),fft2=fftMake(N2),mag2=new Float64Array(N2/2),fr2=sr/H2,lg2=new Float64Array(N2/2);
 const iLo=Math.max(2,Math.floor(38*N2/sr)),iHi=Math.min(N2/2-2,Math.ceil(2100*N2/sr)),iTop=Math.min(N2/2-1,iHi+Math.round(iHi*.06)+1),pkM=[],pkA=[],pk0=new Int32Array(F2+1);
 for(let f=0;f<F2;f++){fft2(x,f*H2-N2/2,mag2);for(let i=1;i<=iTop;i++)lg2[i]=Math.log1p(1000*mag2[i]);
  for(let i=iLo;i<=iHi;i++){const m=mag2[i];if(m<mag2[i-1]||m<mag2[i+1])continue;const w=Math.max(4,Math.round(i*.06));let s2=0,n2=0;for(let j=i-w;j<=i+w;j+=2){if(j>0&&j<=iTop){s2+=lg2[j];n2++}}if(lg2[i]-s2/n2<=.7)continue;
   const a=Math.log(mag2[i-1]+1e-9),b=Math.log(m+1e-9),c=Math.log(mag2[i+1]+1e-9),dn=a-2*b+c,d=dn<0?Math.max(-.5,Math.min(.5,.5*(a-c)/dn)):0;
   pkM.push(69+12*Math.log2((i+d)*sr/N2/440));pkA.push(Math.sqrt(m))}
  pk0[f+1]=pkM.length;
  if(f%120===0){prog(.4+.5*f/F2,'Finding the chords');await anYield();if(cancel())return null}}
 /* tuning: where the peaks sit between the notes of A = 440 Hz (in semitones, -0.5..0.5) */
 let tune=0;{let cs=0,sn=0,sa=0;for(let j=0;j<pkM.length;j++){if(pkM[j]<47)continue;const a=pkA[j],p=2*Math.PI*pkM[j];cs+=a*Math.cos(p);sn+=a*Math.sin(p);sa+=a}if(Math.hypot(cs,sn)>.2*sa)tune=Math.atan2(sn,cs)/(2*Math.PI)}
 /* chroma: treble (130-2100 Hz) for the chord, bass (38-250 Hz, mostly below 120) for the root and slash chords. A peak a twelfth, two octaves and a third or two octaves and a
    seventh above another peak is mostly that note's 3rd, 5th or 7th overtone: it counts less, so that overtones do not pose as fifths, thirds and sevenths. */
 const chF=new Float32Array(F2*12),baF=new Float32Array(F2*12),PP=AN_P;
 for(let f=0;f<F2;f++){const j0=pk0[f],j1=pk0[f+1];for(let j=j0;j<j1;j++){const m=pkM[j]-tune,r=Math.round(m),dv=Math.abs(m-r);if(dv>=PP.tw1)continue;const tw=dv<PP.tw0?1:(PP.tw1-dv)/(PP.tw1-PP.tw0);
   let a3=0,a5=0,a7=0;for(let k=j0;k<j;k++){const dm=pkM[j]-pkM[k];if(dm>34.1)continue;if(dm<18.6)break;if(Math.abs(dm-19.02)<.35)a3=Math.max(a3,pkA[k]);else if(Math.abs(dm-27.86)<.35)a5=Math.max(a5,pkA[k]);else if(Math.abs(dm-33.69)<PP.w7)a7=Math.max(a7,pkA[k])}
   const pc=((r%12)+12)%12,fq=440*2**((m-69)/12),a=pkA[j];
   if(fq>=130)chF[f*12+pc]+=tw*Math.max(0,a-Math.max(PP.h3*a3,PP.h5*a5,PP.h7*a7))*(fq<260?.5:fq<1000?1:.6);
   if(fq<250)baF[f*12+pc]+=Math.max(0,a-PP.b3*a3)*(fq<120?1:(250-fq)/130)}}
 /* per beat: treble chroma, bass chroma, energy, band energies (timbre) */
 const bc=[],bb=[],be=[],bm=[],low=[];for(let i=0;i<nB;i++){const a=Math.floor(beats[i]*fr2),b=Math.max(a+1,Math.floor(bEnd(i)*fr2)),c=new Float64Array(12),d=new Float64Array(12),mb=new Float64Array(2*AN_NB);
  for(let f=a;f<b&&f<F2;f++)for(let k=0;k<12;k++){c[k]+=chF[f*12+k];d[k]+=baF[f*12+k]}
  let en=0,n=0;const f0=Math.floor(beats[i]*fr),f1=Math.floor(bEnd(i)*fr);for(let f=f0;f<f1&&f<F1;f++){en+=energy[f];n++;for(let k=0;k<AN_NB;k++){const l=Math.log(1e-7+band[f*AN_NB+k]);mb[k]+=l;mb[AN_NB+k]+=l*l}}
  for(let k=0;k<AN_NB;k++){mb[k]/=n||1;mb[AN_NB+k]=Math.sqrt(Math.max(0,mb[AN_NB+k]/(n||1)-mb[k]*mb[k]))}
  bc.push(c);bb.push(d);be.push(en/Math.max(1,f1-f0));bm.push(mb);low.push(lowOn[Math.round(beats[i]*fr)]||0)}
 prog(.92,'Finding the chords');await anYield();if(cancel())return null;
 const F={nB,beats,dur,P,bc,bb,be,bm,low,tune},C=anChords(F,PP);
 prog(.96,'Finding the sections');await anYield();
 const sections=anSections(F,C.down);
 prog(1,'Done');if(opt&&opt.feat)opt.feat(F);/* test tools only: the per-beat features */
 return{dur,bpm,P,ph,beats,tempoSteady,maxDev,down:C.down,key:C.key,tune:tune*100,chords:C.chords.map(c=>{const r={t0:beats[c.b0],t1:c.b1<nB?beats[c.b1]:dur,r:c.r,q:c.q};if(c.bass!==undefined)r.bass=c.bass;return r}),sections,grid}}

const SONGX=/\.(mp3|wav|m4a|aac|flac|ogg|oga|opus|webm|wma|aiff?)$/i;

/* ---------- learn a song from a recording: Basic Pitch writes down the notes, the analysis above finds beat, key and chords ---------- */
const SG={busy:false,cancel:false,res:null},SGCANCEL=new Error('cancelled');
const FLATS=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'],QN={...AN_QN},QIV={...AN_QIV},QPC=q=>[...new Set((QIV[q]||QIV.maj).map(x=>x%12))].sort((a,b)=>a-b);
/* flat spellings for keys that use flats (F, B♭, E♭, A♭, D♭, G♭ major and their relative minors) */
const flatKey=(r,mode)=>[5,10,3,8,1,6].includes(mode==='min'?(r+3)%12:r);
function loadJS(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Could not load the note finder ('+src+')'));document.head.appendChild(s)})}
let BPL=null,INSTL=null;
/* which engine runs the neural networks (tfjs 4.22): a real graphics card, else WebAssembly, else plain JavaScript */
/* Keystage backend policy for KSBP.tf (tfjs 4.22 bundle with the wasm backend).
 *   hardware WebGL -> 'webgl';  no WebGL or a software rasteriser (SwiftShader, llvmpipe, WARP) -> 'wasm';  else 'cpu'.
 * ksPickBackend(tf, {noGL, bench, force}) -> Promise<'webgl'|'wasm'|'cpu'>, and the backend is set and ready.
 *   noGL:  true = never WebGL (use after a WebGL failure in mid-run)
 *   bench: true = always decide webgl vs wasm by a timed convolution (about 0.1 s; about 1 s on a software rasteriser) instead of the renderer name
 *          (by default the timing is used only when the renderer name cannot be read)
 * ksGLKind() -> {kind:'hardware'|'software'|'none'|'unknown', renderer}                                              */
function ksGLKind() {
  try {
    const mk = a => { const c = document.createElement('canvas'); return c.getContext('webgl2', a) || c.getContext('webgl', a); };
    const gl = mk({});
    if (!gl) return { kind: 'none', renderer: '' };
    const e = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String((e && gl.getParameter(e.UNMASKED_RENDERER_WEBGL)) || '');
    const lose = g => { const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    let kind = 'unknown';
    if (/swiftshader|llvmpipe|softpipe|software|basic render|warp|mesa offscreen/i.test(renderer)) kind = 'software';
    else {
      // Chromium refuses this attribute on software/blocklisted GPUs
      const strict = mk({ failIfMajorPerformanceCaveat: true });
      if (!strict) kind = 'software'; else { lose(strict); if (renderer) kind = 'hardware'; }
    }
    lose(gl);
    return { kind, renderer };
  } catch (e) { return { kind: 'none', renderer: '' }; }
}
async function ksBenchBackend(tf, name) { // ms for one 3x3 convolution, 24->24 channels on 192x192 (0.19 G multiply-adds), after a warm-up; Infinity if unusable
  try {
    if (!(await tf.setBackend(name))) return Infinity;
    await tf.ready();
    const x = tf.ones([1, 192, 192, 24]), w = tf.fill([3, 3, 24, 24], 0.01);
    const run = async () => { const y = tf.conv2d(x, w, 1, 'same'); await y.data(); y.dispose(); };
    await run(); const t = performance.now(); await run(); await run(); const ms = (performance.now() - t) / 2;
    x.dispose(); w.dispose(); return ms;
  } catch (e) { return Infinity; }
}
async function ksPickBackend(tf, opts) {
  opts = opts || {};
  const use = async n => { try { return (await tf.setBackend(n)) && (await tf.ready(), tf.getBackend() === n); } catch (e) { return false; } };
  const wasmOK = async () => !!(window.KSBP && KSBP.wasmReady && await KSBP.wasmReady());
  const gl = opts.noGL ? { kind: 'none', renderer: '' } : ksGLKind();
  ksPickBackend.gl = gl;
  if (gl.kind !== 'none' && (opts.bench || gl.kind === 'unknown')) {
    if (!(await wasmOK())) { if (await use('webgl')) return 'webgl'; }
    else {
      const tg = await ksBenchBackend(tf, 'webgl'), tw = await ksBenchBackend(tf, 'wasm');
      ksPickBackend.bench = { webgl: tg, wasm: tw };
      if (tg <= tw && tg < Infinity && await use('webgl')) return 'webgl';
    }
  } else if (gl.kind === 'hardware') { if (await use('webgl')) return 'webgl'; }
  if (await wasmOK() && await use('wasm')) return 'wasm';
  // wasm refused (CSP without 'wasm-unsafe-eval', or no WebAssembly): software WebGL is still faster than plain JS for big models
  if (gl.kind === 'software' && opts.softwareGL !== false && await use('webgl')) return 'webgl';
  await tf.setBackend('cpu'); await tf.ready(); return 'cpu';
}
let BPNOGL=false;
/* run the note finder; if the graphics card's WebGL fails part-way, start again on the processor */
async function bpRun(x,fr,on,pg){let b=await bpLoad();const cb=(f,o)=>{fr.push(...f);on.push(...o)};
 try{await b.bp.evaluateModel(x,cb,pg);return b}catch(e){if(!b.gpu||(typeof SGCANCEL!=='undefined'&&e===SGCANCEL))throw e;console.warn('WebGL failed, using the processor',e);
  BPNOGL=true;BPL=null;fr.length=0;on.length=0;b=await bpLoad();await b.bp.evaluateModel(x,cb,pg);return b}}
async function bpLoad(){if(BPL)return BPL;if(!window.KSBP)await loadJS('vendor/basicpitch.js');if(!window.KSBP_MODEL)await loadJS('vendor/bpmodel.js');
 const L=window.KSBP,M=window.KSBP_MODEL,tf=L.tf,be=await ksPickBackend(tf,{noGL:BPNOGL});
 const w=unb64(M.weights),model=tf.loadGraphModel(tf.io.fromMemory({modelTopology:M.topology,weightSpecs:M.specs,weightData:w.buffer}));
 return BPL={L,bp:new L.BasicPitch(model),gpu:be==='webgl',be}}
async function learnSongOpen(){if(SG.busy)return;if(KS){let r;try{r=await KS.openAudio()}catch(e){toast(errMsg(e));return}if(r)learnSong(r.data,r.name)}else $('#sfile').click()}
$('#sfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)learnSong(await f.arrayBuffer(),f.name)};
function songStep(p,t){$('#sgbar').style.width=Math.round(clamp(p,0,1)*100)+'%';if(t)$('#sgst').textContent=t}
function songUI(st,msg){const d=$('#dsong');d.dataset.st=st;$('#sgwork').hidden=st!=='work';$('#sgres').hidden=st!=='done';$('#sgerr').hidden=st!=='error';if(st==='error')$('#sgerr').textContent=msg;$('#sgcancel').hidden=st!=='work'}
async function learnSong(buf,name){if(SG.busy)return;if(!(buf instanceof ArrayBuffer)||!buf.byteLength)return toast('That file is empty');if(!await confirmDiscard())return;if(LS.on)lessonExit();
 SG.busy=true;SG.cancel=false;document.querySelectorAll('dialog[open]').forEach(d=>d.close());songUI('work');$('#sgname').textContent=baseName(String(name||'Song')).replace(SONGX,'');songStep(0,'Opening the file');$('#dsong').showModal();
 try{const ctx=audio();if(T.on)stop();panic();bandHalt();blobGC();
  if(buf.byteLength>(/\.(mp3|m4a|aac|ogg|oga|opus|webm|wma)$/i.test(String(name))?60:300)*1048576)throw Object.assign(new Error('This file is too long. Keystage learns songs of up to about 15 minutes; cut a part out in an audio editor first.'),{user:1});
  let ab;try{ab=await ctx.decodeAudioData(buf)}catch{throw Object.assign(new Error('This file could not be read as audio. Try an MP3, M4A, WAV, FLAC or OGG file.'),{user:1})}
  buf=null;const MAXS=15*60,sr=ab.sampleRate,full=ab.length,len=Math.min(full,Math.floor(MAXS*sr));if(len<sr*3)throw Object.assign(new Error('This recording is too short to learn from.'),{user:1});
  let mono=new Float32Array(len);for(let c=0;c<ab.numberOfChannels;c++){const d=ab.getChannelData(c);for(let i=0;i<len;i++)mono[i]+=d[i]/ab.numberOfChannels}ab=null;
  songStep(.03,'Preparing the audio');const oc=new OfflineAudioContext(1,Math.ceil(len/sr*AN_SR),AN_SR),src=oc.createBufferSource(),b1=oc.createBuffer(1,len,sr);b1.copyToChannel(mono,0);src.buffer=b1;src.connect(oc.destination);src.start();
  const x=(await oc.startRendering()).getChannelData(0);if(SG.cancel)throw SGCANCEL;
  const an=await analyzeSong(x,(p,t)=>songStep(.05+p*.25,t),()=>SG.cancel);if(!an)throw SGCANCEL;
  songStep(.31,'Loading the note finder');const fr=[],on=[];
  const {L}=await bpRun(x,fr,on,p=>{if(SG.cancel)throw SGCANCEL;songStep(.33+p*.62,'Writing down the notes'+(BPL&&BPL.be==='cpu'?' (this PC has no graphics acceleration here, so it takes longer)':''))});
  if(SG.cancel)throw SGCANCEL;songStep(.93,'Listening for the instruments');await anYield();
  /* which instruments play: YAMNet hears the sound, a small classifier on top names the instrument families */
  let inst=null;try{if(!INSTL)INSTL=(async()=>{for(const f of['yamnet_model','yamnet_weights','inst_head','inst'])await loadJS('vendor/inst/'+f+'.js')})().catch(e=>{INSTL=null;throw e});await INSTL;
   inst=await window.KSInst.detectInstruments(x,AN_SR,{})}catch(e){console.error(e)}
  if(SG.cancel)throw SGCANCEL;songStep(.95,'Listening for drums');await anYield();
  /* the drums: a small trained listener marks kick, snare, hi-hats, cymbals and toms */
  let drums=null;try{if(typeof transcribeDrums!=='function')await loadJS('vendor/drums.js');const bt=an.beats.slice();if(bt[0]===0&&an.ph<0)bt[0]=an.ph;drums=transcribeDrums(x,AN_SR,bt)}catch(e){console.error(e)}
  if(SG.cancel)throw SGCANCEL;try{if(typeof gtStrum!=='function')await loadJS('vendor/guitar.js')}catch(e){console.error(e)}songStep(.96,'Building practice tracks');await anYield();
  const notes=L.noteFramesToTime(L.outputToNotesPoly(fr,on,.5,.3,11)).map(n=>({t:n.startTimeSeconds,d:n.durationSeconds,n:n.pitchMidi,v:n.amplitude}));fr.length=on.length=0;
  await anYield();if(SG.cancel)throw SGCANCEL;
  /* a free tempo: stretch the recording so its beats land on the steady grid the tracks use */
  if(an.tempoSteady===false){songStep(.97,'Lining the recording up with the beat');await anYield();const spb=60/(Math.round(6000/an.P)/100),b0=beatPos(0,an.beats);mono=warpAudio(mono,sr,an.beats,an.beats.map((_,i)=>(i-b0)*spb));await anYield();if(SG.cancel)throw SGCANCEL}
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);addBlob(id,sr,mono);idbPut(id,sr,mono);
  SG.last={an,raw:notes,drums,inst,id,dur:mono.length/sr,name:$('#sgname').textContent,cut:len<full};songBuild(songArr());songUI('done')}
 catch(e){if(e===SGCANCEL||SG.cancel){$('#dsong').close();toast('Stopped')}else{if(!e.user)console.error(e);songUI('error',errMsg(e))}}finally{SG.busy=false}}
$('#sgku').onclick=()=>transposeSong(1);$('#sgkd').onclick=()=>transposeSong(-1);
$('#sgcancel').onclick=()=>{SG.cancel=true;$('#sgst').textContent='Stopping…'};
$('#dsong').addEventListener('cancel',e=>{if(SG.busy){e.preventDefault();SG.cancel=true}});
$('#dsong').addEventListener('close',()=>{if(SG.busy)SG.cancel=true});
const ARRK='keystage-arr',ARRS=['song','piano','band'],songArr=()=>{try{const v=localStorage.getItem(ARRK);return ARRS.includes(v)?v:'song'}catch{return'song'}};
/* band arrangement: the parts go to instruments like the ones heard in the recording */
/* the listener often hears a grand piano as an electric one, so a keyboard lead stays on the grand */
const FAMS={'piano':['Concert Grand','Concert Grand'],'electric piano':['Concert Grand','Tine Piano'],'organ':['Tonewheel Organ','Tonewheel Organ'],'acoustic guitar':['Acoustic Guitar','Acoustic Guitar'],
 'electric guitar':['Clean Electric Guitar','Clean Electric Guitar'],'distorted guitar':['Overdrive Guitar','Overdrive Guitar'],'strings':['Violin','String Ensemble'],'brass':['Trumpet','Brass Section'],'sax':['Alto Sax','Tenor Sax'],
 'flute/winds':['Flute','Clarinet'],'synth lead':['Saw Lead','Supersaw'],'synth pad':['Polysynth Pad','Polysynth Pad'],'vocals':['Voice Oohs',null],'choir':['Choir Aahs','Choir Aahs']};
const heardList=L=>{const f=(L?.inst?.overall||[]).filter(x=>x.score>=.25).slice(0,5).map(x=>x.family);if(L?.drums?.present&&!f.includes('drums'))f.push('drums');return f.filter((x,i,a)=>a.indexOf(x)===i).join(', ')};
const DRUMK={kick:36,snare:38,hhc:42,hho:46,crash:47,ride:42,tomH:45,tomM:43,tomL:41};
function bandArrange(L,notes,chords,lh,B,q,marks=[],bpm=120){const fam=(L.inst?.overall||[]).filter(x=>x.score>=.2).map(x=>x.family),has=f=>fam.includes(f),
  electro=(has('synth lead')||has('synth pad'))&&!has('acoustic guitar')&&!has('distorted guitar')&&!has('strings');
 /* lead: the singer's line if there is one, else the first melodic instrument heard; chords: the first harmonic instrument that is not the lead */
 const melodic=['vocals','sax','brass','flute/winds','synth lead','distorted guitar','electric guitar','strings','piano','electric piano','organ','acoustic guitar'],harmonic=['piano','electric piano','acoustic guitar','electric guitar','distorted guitar','organ','strings','synth pad','synth lead','choir','brass'];
 const lf=fam.find(f=>melodic.includes(f))||'piano',cf=fam.find(f=>harmonic.includes(f)&&f!==lf&&FAMS[f][1])||(lf==='piano'?'electric piano':'piano');
 const lead=FAMS[lf][0],comp=FAMS[cf][1];
 const mel=[];for(const n of notes){if(n.n<55)continue;const l=mel[mel.length-1];if(l&&Math.abs(l.t-n.t)<1e-6)continue;if(l&&l.t+l.d>n.t+1e-6){if(n.n<l.n)continue;l.d=Math.max(.25,n.t-l.t)}mel.push({...n})}
 /* chords played twice a bar, strummed on a guitar */
 const strum=/Guitar/.test(comp),ch=[];
 /* a guitar part: real strumming patterns from the chord names when the guitar helper is loaded */
 if(strum&&typeof gtStrum==='function'&&marks.length){try{const end=notes.length?Math.max(...notes.map(n=>n.t+n.d)):marks[marks.length-1].t+8,st=/Overdrive|Distortion/.test(comp)?'rock':bpm<80?'ballad':'pop';
  ch.push(...gtStrum(marks,{style:st,bpm,sig:4,length:end}).map(n=>({t:n.t,n:n.n,v:clamp(n.v,.05,1),d:Math.max(1/32,n.d)})))}catch(e){console.error(e)}}
 if(!ch.length)for(const c of chords){const e=c.t+c.d;for(let s=c.t;s<e-.2;s+=2){const ord=chords.filter(x=>Math.abs(x.t-c.t)<1e-6).sort((a,b)=>a.n-b.n),j=ord.indexOf(c);const off=strum?j*.03:0;ch.push({t:s+off,n:c.n,v:clamp(c.v*(s===c.t?1:.85),.2,1),d:Math.max(.2,Math.min(2,e-s)-.05-off)})}}
 /* bass: the lowest note heard at each moment; if the note finder heard too little down there, the chord roots */
 const bass=[];for(const n of notes){if(n.n>52||n.n<28)continue;const l=bass[bass.length-1];if(l&&Math.abs(l.t-n.t)<1e-6){if(n.n<l.n)Object.assign(l,n);continue}if(l&&l.t+l.d>n.t)l.d=Math.max(.25,n.t-l.t);bass.push({...n})}
 const span=Math.max(1,(notes.length?notes[notes.length-1].t:0)/4);let bl=bass;
 if(bass.length<span*.5)bl=lh.flatMap(r=>{let n=r.n;while(n>43)n-=12;const o=[{t:r.t,n,v:.8,d:Math.min(r.d,1.9)}];if(r.d>2.5)o.push({t:r.t+2,n,v:.72,d:Math.min(r.d-2,1.9)});return o});
 const bs=electro?'Analog Bass':has('acoustic guitar')&&!has('electric guitar')&&!has('distorted guitar')?'Upright Bass':'Finger Bass';
 const tr=[[lead,'Lead',mel,.72],[comp,'Chords',ch,.5],[bs,'Bass',bl,.8]];
 const D=L.drums;if(D?.present&&D.hits?.length){const seen=new Set(),dn=[];for(const h of D.hits){const t=q(B(h.t)),n=DRUMK[h.k];if(t<0||n==null)continue;const key=t+':'+n;if(seen.has(key))continue;seen.add(key);dn.push({t,n,v:clamp(.35+.65*(h.v??.8),.2,1),d:.25})}
  dn.sort((a,b)=>a.t-b.t);if(dn.length)tr.push([electro?'House Kit':'Studio Kit','Drums',dn,.8])}
 tr.push(['Concert Grand','All notes',notes,.5,1]);return{tr,nmel:mel.length}}
/* split piano notes between the hands: each group of notes that start together is cut where it best fits each hand's recent position and reach */
function splitHands(ns){const r=[],l=[],by=new Map(),avg=g=>g.reduce((a,n)=>a+n.n,0)/g.length;let cr=67,cl=48;
 for(const n of ns){const g=by.get(n.t);if(g)g.push(n);else by.set(n.t,[n])}
 for(const g of by.values()){g.sort((x,y)=>x.n-y.n);let best=null;
  for(let k=0;k<=g.length;k++){const L=g.slice(0,k),H=g.slice(k);let c=0;
   if(L.length)c+=Math.abs(avg(L)-cl)*.6+Math.max(0,L[L.length-1].n-L[0].n-14)*3+Math.max(0,L[L.length-1].n-64)*.8+Math.max(0,L.length-5)*4;
   if(H.length)c+=Math.abs(avg(H)-cr)*.6+Math.max(0,H[H.length-1].n-H[0].n-14)*3+Math.max(0,52-H[0].n)*.8+Math.max(0,H.length-5)*4;
   if(!best||c<best.c)best={c,k}}
  const L=g.slice(0,best.k),H=g.slice(best.k);l.push(...L);r.push(...H);
  if(L.length)cl=clamp(cl*.7+avg(L)*.3,28,66);if(H.length)cr=clamp(cr*.7+avg(H)*.3,52,96);if(cr-cl<7){const m=(cr+cl)/2;cr=m+3.5;cl=m-3.5}}
 return{r,l}}
/* tidy what the note finder heard. Three kinds of ghost are dropped: an overtone that starts with a louder lower note (octave, twelfth, two octaves up);
   a quiet overtone that appears just after a lower note begins; and a ringing note heard again, more quietly, the moment it was lost */
function tidyHeard(raw){const ns=[...raw].sort((a,b)=>a.t-b.t),out=[],drop=new Set(),OV=[12,19,24,28,31];
 for(let i=0;i<ns.length;i++){const g=ns[i];for(let j=i-1;j>=0&&g.t-ns[j].t<.06;j--){const f=ns[j],iv=g.n-f.n;if((iv===12||iv===19||iv===24)&&g.v<f.v*.5){drop.add(i);break}}
  if(drop.has(i))continue;for(let j=i+1;j<ns.length&&ns[j].t-g.t<.06;j++){const f=ns[j],iv=g.n-f.n;if((iv===12||iv===19||iv===24)&&g.v<f.v*.5){drop.add(i);break}}
  if(drop.has(i)||g.v>=.45)continue;for(let j=i+1;j<ns.length&&ns[j].t<=g.t+.03;j++){const f=ns[j];if(OV.includes(g.n-f.n)&&g.v<f.v*.7){drop.add(i);break}}
  if(drop.has(i))continue;for(let j=i-1;j>=0&&g.t-ns[j].t<.2;j--){const f=ns[j];if(f.t+f.d>g.t-.05&&OV.includes(g.n-f.n)&&g.v<f.v*.7){drop.add(i);break}}}
 const last=new Map();ns.forEach((g,i)=>{if(drop.has(i))return;const p=last.get(g.n),gap=p?g.t-(p.t+p.d):9;if(p&&(gap<.035&&g.v<p.v*.8||gap<.1&&g.v<p.v*.85)){p.d=Math.max(p.d,g.t+g.d-p.t);return}const c={...g};last.set(g.n,c);out.push(c)});return out}
/* the analyser's sections, on bar lines, as section markers */
function songSecs(an,B,sig){const out=[];for(const x of an.sections||[]){const t=Math.max(0,Math.round(B(x.t0)/sig)*sig);if(out.length&&t<=out[out.length-1].t)continue;out.push({t,n:String(x.name||x.label||'Section').slice(0,30)})}return out}
/* build the project from what learnSong found: a song (tune, chords, bass notes) or a piano piece (both hands, every note) */
function songBuild(arr){const L=SG.last;if(!L)return;const an=L.an;if(T.on)stop();if(LS.on)lessonExit();
 const back=snap(),bpm=Math.round(6000/an.P)/100,spb=60/bpm,sig=4,tD=an.beats[an.down]??an.beats[0]??0,steady=an.tempoSteady!==false,lead=steady?tD/spb:an.down-beatPos(0,an.beats),pre=tD>.05?Math.ceil(lead/sig-1e-6):0,
  B=steady?t=>pre*sig+(t-tD)/spb:t=>pre*sig+beatPos(t,an.beats)-an.down,fl=flatKey(an.key.root,an.key.mode),NM=fl?FLATS:NAMES;
 /* a recording with no drums (solo piano or guitar, a singer with one instrument) is heard clearly enough to play back every note */
 const clear=!L.drums?.present,q=b=>Math.round(b*4)/4,notes=[];for(const n of(arr==='piano'||arr==='song'&&clear?tidyHeard(L.raw):L.raw)){const t=q(B(n.t)),e=q(B(n.t+n.d));if(t<0||n.n<21||n.n>108)continue;notes.push({t,n:n.n,v:clamp(.45+.55*n.v,.2,1),d:Math.max(.25,e-t)})}
 notes.sort((a,b)=>a.t-b.t||b.n-a.n);
 const chords=[],lh=[],marks=[];let prev=null;
 an.chords.forEach(c=>{if(c.r<0)return;const a=Math.round(B(c.t0)),b=Math.round(B(c.t1));if(b<=a||b<=0)return;const a0=Math.max(0,a);const bs=c.bass!=null&&c.bass!==c.r?c.bass:null;marks.push({t:a0,n:NM[c.r]+(QN[c.q]??'')+(bs!=null?'/'+NM[bs]:'')});
  for(let s=a0;s<b;){const e=Math.min(b,(Math.floor(s/sig)+1)*sig),v=gVoice(QPC(c.q),c.r,prev,60);prev=v;v.forEach(n=>chords.push({t:s,n,v:.62,d:Math.max(.25,e-s-.05)}));
   const rb=bs??c.r,r=rb<5?48+rb:36+rb;lh.push({t:s,n:r,v:.7,d:Math.max(.25,e-s-.05)});s=e}});
 const mk=(p,nm,ns,vol,col)=>{const t=mkTrack(fpatch(p),nm);t.notes=ns.slice(0,MAXN);t.vol=vol;t.color=col;return t};let tr,nmel;
 if(arr==='piano'){const h=splitHands(notes);nmel=h.r.length;tr=[mk('Concert Grand','Right hand',h.r,.8,COLORS[0]),mk('Concert Grand','Left hand',h.l,.72,COLORS[1]),mk('Electric Piano','Chords',chords,.45,COLORS[2])];tr[2].mute=true}
 else if(arr==='band'){const bd=bandArrange(L,notes,chords,lh,B,q,marks,bpm);nmel=bd.nmel;tr=bd.tr.map(([p,nm,ns,vol],i)=>mk(p,nm,ns,vol,COLORS[i%COLORS.length]));tr.forEach((t,i)=>{if(bd.tr[i][4])t.mute=true})}
 else{/* the tune: the highest note at each moment, above G3; a lower note that starts under a held higher one is accompaniment */
  const mel=[],rest=[];for(const n of notes){const l=mel[mel.length-1];if(n.n<55||l&&Math.abs(l.t-n.t)<1e-6){rest.push(n);continue}if(l&&l.t+l.d>n.t+1e-6){if(n.n<l.n){rest.push(n);continue}l.d=Math.max(.25,n.t-l.t)}mel.push({...n})}nmel=mel.length;
  /* clear recording: everything heard under the tune plays as the accompaniment, and the worked-out chords and bass notes wait, muted, for practice; a busy mix keeps the plain chords, with every note heard on a muted track */
  if(clear&&rest.length){tr=[mk('Concert Grand','Melody',mel,.75,COLORS[0]),mk('Soft Piano','Accompaniment',rest,.6,COLORS[3]),mk('Electric Piano','Chords',chords,.45,COLORS[1]),mk('Concert Grand','Left hand',lh,.5,COLORS[2])];tr[2].mute=tr[3].mute=true}
  else{tr=[mk('Concert Grand','Melody',mel,.7,COLORS[0]),mk('Electric Piano','Chords',chords,.45,COLORS[1]),mk('Concert Grand','Left hand',lh,.5,COLORS[2]),mk('Soft Piano','All notes',notes,.5,COLORS[3])];tr[3].mute=true}}
 const o=mkVox('Original');o.color='#a3a6b0';o.vol=.85;Object.assign(o.patch,{gain:0,lowcut:20,air:0,comp:0,rev:0,dly:0,pump:0});o.clips=[{t:Math.max(0,B(0)),b:L.id,o:Math.max(0,-B(0))*spb,l:L.dur}];
 S.tracks=tr;S.vox=[o];S.sel=0;S.vsel=-1;S.bpm=bpm;S.sig=sig;S.loop={on:false,a:0,b:sig*4};S.head=0;S.chords=marks;S.lyr=[];S.secs=songSecs(an,B,sig);S.name=L.name.slice(0,80)||'Song';
 S.perf.root=NAMES[an.key.root];S.perf.scale=an.key.mode==='maj'?'Major':'Natural minor';projPath=null;if(KS)KS.newDoc().catch(()=>{});afterReplace(back);afterLoad();R.x0=0;drawRoll();renderModes();
 SG.res={bpm,key:NM[an.key.root]+(an.key.mode==='maj'?' major':' minor'),dur:L.dur,mel:nmel,chords:marks.length,cut:L.cut,steady,arr,heard:heardList(L),acc:tr.some(t=>t.name==='Accompaniment')};songResults()}
/* change the song's key: notes, chord names, the key, and recordings (pitch-shifted at the same speed: resampled, then stretched back) */
const chordShift=(nm,k,fl)=>nm.replace(/(^|\/)([A-G])([♯♭#b]?)/g,(m,pre,l,acc)=>{const pc=(NAMES.indexOf(l)+(acc==='♯'||acc==='#'?1:acc==='♭'||acc==='b'?-1:0)+k+120)%12;return pre+(fl?FLATS:NAMES)[pc]});
function pitchShift(x,sr,k){const r=2**(k/12),n=Math.floor(x.length/r),y=new Float32Array(n);for(let i=0;i<n;i++){const p=i*r,j=p|0,f=p-j;y[i]=x[j]*(1-f)+(x[j+1]||0)*f}
 const d=x.length/sr;return warpAudio(y,sr,[0,n/sr],[0,d]).subarray(0,x.length)}
const KEYSH={busy:false,timer:0};
function transposeSong(k){if(!k||LS.on||SG.busy)return;if(T.on)stop();panic();pushUndo();
 const ri=NAMES.indexOf(S.perf.root),minor=/minor|Dorian|Phrygian|Aeolian/i.test(S.perf.scale),nr=ri<0?-1:(ri+k+120)%12,fl=nr>=0&&flatKey(nr,minor?'min':'maj');
 for(const t of S.tracks){if(t.patch.engine==='drums')continue;for(const n of t.notes)n.n=clamp(n.n+k,0,127)}
 S.chords.forEach(c=>c.n=chordShift(c.n,k,fl));if(nr>=0)S.perf.root=NAMES[nr];
 let clips=0;S.vox.forEach(v=>v.clips.forEach(c=>{c.b0=c.b0||c.b;c.ps=((c.ps||0)+k+18)%12-6;clips++}));
 renderAll();drawRoll();save();renderModes();keyLabels(false);if(SG.res){SG.res.key=chordShift(SG.res.key,k,fl);songResults()}
 toast('Moved the song '+(k>0?'up':'down')+' '+Math.abs(k)+' semitone'+(Math.abs(k)>1?'s':'')+(nr>=0?' · key of '+(fl?FLATS:NAMES)[nr]:''));
 if(clips){clearTimeout(KEYSH.timer);KEYSH.timer=setTimeout(keyAudio,500)}}
/* recordings follow once the clicking stops; each is shifted from its original take, so shifts never pile up */
async function keyAudio(){if(KEYSH.busy){KEYSH.again=1;return}KEYSH.busy=true;try{do{KEYSH.again=0;const done=new Map();
 for(const v of S.vox)for(const c of v.clips){if(!c.b0)continue;if(!c.ps){c.b=c.b0;delete c.b0;delete c.ps;continue}const key=c.b0+':'+c.ps;
  if(!done.has(key)){const src=BLOBS.get(c.b0);if(!src)continue;toast('Changing the key of the recording…');await anYield();const id=c.b0.slice(0,14)+'k'+(c.ps+6).toString(36)+Math.random().toString(36).slice(2,6);
   const d=pitchShift(src.d,src.sr,c.ps);addBlob(id,src.sr,d);idbPut(id,src.sr,d);done.set(key,id)}c.b=done.get(key)}
 }while(KEYSH.again);origFree?.();drawRoll();save();if(!KEYSH.quiet)toast('The recording is in the new key')}catch(e){console.error(e);toast('Could not change the key of the recording')}finally{KEYSH.busy=false}}
/* result dialog: summary, chord sheet, practice */
function songResults(){const r=SG.res;if(!r)return;const m=Math.floor(r.dur/60),s=Math.round(r.dur%60);
 $('#sgarr').value=r.arr;$('#sgpr').innerHTML=(r.arr==='piano'?[['Right hand','Right hand'],['Left hand','Left hand'],['both','Both hands']]:r.arr==='band'?[['Lead','The tune'],['Chords','The chords'],['Bass','The bass line']]:r.acc?[['Melody','The tune'],['Accompaniment','The accompaniment'],['Chords','The chords'],['Left hand','The bass notes']]:[['Melody','The tune'],['Chords','The chords'],['Left hand','The left hand']]).map(([k,l],i)=>`<button class="tb${i?'':' pri'}" data-pr="${k}">${l}</button>`).join('');
 $('#sgtracks').textContent=r.arr==='piano'?'The tracks are Right hand, Left hand, Chords (muted) and Original, the recording itself.':r.arr==='band'?'The tracks are the instruments heard, All notes (muted) and Original, the recording itself.':r.acc?'The tracks are Melody, Accompaniment (every other note heard), Chords and Left hand (simple chords and bass notes to practise, muted) and Original, the recording itself.':'The tracks are Melody, Chords, Left hand, All notes (muted) and Original, the recording itself.';
 $('#sgsum').textContent=`${r.bpm} BPM · ${r.key} · ${m}:${String(s).padStart(2,'0')} · ${r.chords} chord changes · ${r.mel} ${r.arr==='piano'?'right-hand':'melody'} notes`+(r.steady?'':' · the tempo follows the player (the recording is lined up with the beat)')+(r.heard?' · heard: '+r.heard:'')+(r.cut?' · only the first 15 minutes':'');
 const bars=Math.ceil(songEnd()/S.sig),rows=[];for(let b=0;b<bars;b++){const a=b*S.sig,e=a+S.sig,here=S.chords.filter(c=>c.t>=a&&c.t<e),last=[...S.chords].reverse().find(c=>c.t<a);
  const names=here.length?here.map(c=>c.n):last?['%']:['–'];const sc=S.secs.find(x=>Math.abs(x.t-a)<1e-6);rows.push(`<button class="cs${sc?' csh':''}" data-b="${a}" title="Bar ${b+1}${sc?' · '+esc(sc.n):''}"><small>${b+1}${sc?' · <b>'+esc(sc.n)+'</b>':''}</small>${names.map(esc).join(' ')}</button>`)}
 $('#sgsheet').innerHTML=rows.join('');sectionOpts($('#sgsec'),{notes:S.tracks.flatMap(t=>t.notes)})}
$('#sgsheet').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;$('#dsong').close();seek(+b.dataset.b);R.x0=Math.max(0,+b.dataset.b-1);drawRoll();if(!T.on)play(false)};
$('#sgsheet2').onclick=()=>openSheet();$('#sgstem').onclick=()=>{$('#dsong').close();stemsCmd()};$('#sggt').onclick=()=>openGuitar('chords');$('#lpsheet').onclick=()=>openSheet();$('#sgplay').onclick=()=>{$('#dsong').close();seek(0);R.x0=0;play(false)};
$('#sgpr').onclick=e=>{const b=e.target.closest('[data-pr]');if(!b)return;const k=b.dataset.pr,f=n=>S.tracks.find(t=>t.name===n),trs=k==='both'?[f('Right hand'),f('Left hand')].filter(Boolean):[f(k)].filter(Boolean);
 if(!trs.some(t=>t.notes.length))return toast('That part has no notes');const[a,z]=$('#sgsec').value.split(':').map(Number);practise(trs,a,z)};
$('#sgarr').onchange=e=>{const v=ARRS.includes(e.target.value)?e.target.value:'song';try{localStorage.setItem(ARRK,v)}catch{}if(SG.last){const sec=$('#sgsec').value;songBuild(v);$('#sgsec').value=sec;if($('#sgsec').selectedIndex<0)$('#sgsec').selectedIndex=0}};
/* sections of a track for practice: eight bars at a time, the loop, or the whole thing */
function sectionOpts(sel,tr){const prevV=sel.value,o=[],sig=S.sig,end=Math.max(songEnd(),sig);
 if(S.secs.length)S.secs.forEach((x,i)=>{const[a,b]=secRange(i);if(tr&&tr.notes&&!tr.notes.some(n=>n.t>=a-1e-6&&n.t<b-1e-6))return;/* skip sections this part does not play in */o.push([`${a}:${b}`,`${x.n} (bars ${a/sig+1}–${Math.ceil(b/sig)})`])});
 else if(tr&&tr.notes.length){for(let a=0;a<end;a+=sig*8){const b=Math.min(end,a+sig*8);if(tr.notes.some(n=>n.t>=a&&n.t<b))o.push([`${a}:${b}`,`Bars ${a/sig+1}–${Math.ceil(b/sig)}`])}}
 if(S.loop.on)o.unshift([`${S.loop.a}:${S.loop.b}`,`The loop (bars ${S.loop.a/sig+1}–${Math.ceil(S.loop.b/sig)})`]);o.push(['0:Infinity','The whole track']);
 sel.innerHTML=o.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');if(o.some(x=>x[0]===prevV))sel.value=prevV}
const PARTNER={'Right hand':'Left hand','Left hand':'Right hand','Melody':'Left hand','Lead':'Bass','Bass':'Lead'};
function partnerOf(trs){if(trs.length!==1)return[];const ac=S.tracks.find(t=>t.name==='Accompaniment'&&t.notes.length),ml=S.tracks.find(t=>t.name==='Melody'&&t.notes.length);
 if(ac&&trs[0]!==ac&&trs[0].name==='Melody')return[ac];if(ml&&trs[0]===ac)return[ml];const w=PARTNER[trs[0].name],p=w&&S.tracks.find(t=>t.name===w&&t!==trs[0]&&t.notes.length);if(p)return[p];
 if(trs[0].name==='Left hand'){const m=S.tracks.find(t=>t.name==='Melody'&&t.notes.length);if(m)return[m]}return[]}
function practise(tr,a=0,b=Infinity,acc){const trs=(Array.isArray(tr)?tr:[tr]).filter(Boolean);if(!trs.length)return;acc=acc||partnerOf(trs);
 const ns=trs.flatMap(t=>t.notes).filter(n=>n.t>=a-1e-6&&n.t<b-1e-6).sort((x,y)=>x.t-y.t||x.n-y.n),steps=[];if(!ns.length)return toast('There are no notes there');
 for(const n of ns){const l=steps[steps.length-1];if(l&&Math.abs(n.t-l.t)<.06){if(!l.n.includes(n.n)&&l.n.length<6)l.n.push(n.n);l.d=Math.max(l.d,n.d)}else steps.push({n:[n.n],t:n.t,d:n.d})}
 const t0=isFinite(b)?a:Math.floor(steps[0].t/S.sig)*S.sig,st=steps.slice(0,1500);st.forEach(s=>s.t-=t0);const end=st.reduce((m,s)=>Math.max(m,s.t+s.d),0)+t0;
 const ac=acc.flatMap(t=>t.notes.filter(n=>n.t>=t0-1e-6&&n.t<end-1e-6).map(n=>({t:n.t-t0,n:n.n,v:n.v,d:n.d,k:t.id}))).sort((x,y)=>x.t-y.t);
 S.sel=S.tracks.indexOf(trs[0]);S.vsel=-1;renderAll();const sec=isFinite(b)?` · bars ${a/S.sig+1}–${Math.ceil(b/S.sig)}`:'',nm=trs.length===2&&trs.every(t=>/hand/.test(t.name))?'Both hands':trs.map(t=>t.name).join(' + ');
 lessonStart({t:'Practise: '+nm+sec,x:'The notes light up on the keyboard; play them with the computer keys, the mouse or a MIDI keyboard.'+(acc.length?' The '+acc[0].name.toLowerCase()+' plays along (Other hand button).':'')+(st.length<steps.length?' (The first 1500 steps.)':''),steps:st,bpm:S.bpm,src:{a:t0,b:end},acc:ac},true)}
/* the other hand: played by Keystage while you practise one */
function accOn(){return!!(LS.on&&LS.les?.acc?.length&&LS.withAcc!==false)}
function accStop(){clearInterval(LS.accTick);LS.accTick=null;const now=A.ctx?A.ctx.currentTime:0;(LS.accV||[]).forEach(v=>{try{v.kill(now)}catch{}});LS.accV=[]}
function accNote(e,when,spb){const tr=S.tracks.find(t=>t.id===e.k);if(!tr)return;const v=startVoice(tr,e.n,e.v*.9,when);try{v.stop(when+Math.max(.08,e.d*spb*.95))}catch{}(LS.accV||(LS.accV=[])).push(v)}
function accStart(t0){accStop();if(!accOn())return;const ctx=audio(),ac=LS.les.acc,spb=60/LS.bpm;let i=0;
 const tick=()=>{const lim=ctx.currentTime+.35;while(i<ac.length&&t0+ac[i].t*spb<lim){const w=t0+ac[i].t*spb;if(w>=ctx.currentTime-.02)accNote(ac[i],w,spb);i++}if(i>=ac.length){clearInterval(LS.accTick);LS.accTick=null}
  if(LS.accV.length>200)LS.accV=LS.accV.filter(v=>v.end>ctx.currentTime)};LS.accV=[];tick();LS.accTick=setInterval(tick,60)}
/* in step-by-step mode, the other hand's notes for a step play when you finish it */
function accBurst(a,b){if(!accOn())return;const ctx=audio(),spb=60/LS.bpm,now=ctx.currentTime+.01;LS.les.acc.forEach(e=>{if(e.t>=a-1e-6&&e.t<b-1e-6)accNote(e,now+(e.t-a)*spb,spb)})}
/* the original recording during a lesson: rendered for the section, played slower or faster with its pitch kept */
const ORIG={el:null,tm:[],tok:null,ck:'',cu:null};
const hasVoxIn=(a,b)=>S.vox.some(v=>audible(v)&&v.clips.some(c=>c.t<b&&c.t+c.l/spb()>a));
function origStop(){ORIG.tok=null;ORIG.tm.forEach(clearTimeout);ORIG.tm=[];if(ORIG.el){ORIG.el.pause();ORIG.el.removeAttribute('src');ORIG.el=null}}
/* the rendered section is kept while the lesson lasts, so Restart and Listen start at once */
function origFree(){origStop();if(ORIG.cu)URL.revokeObjectURL(ORIG.cu);ORIG.cu=null;ORIG.ck=''}
async function origPlay(from,to,ctxStart){origStop();const tok={};ORIG.tok=tok;from=Math.max(0,from);const ctx=audio(),rate=clamp(LS.bpm/S.bpm,.25,4),key=[from,to,S.bpm,JSON.stringify(S.vox)].join('|');
 if(ORIG.ck!==key){if(ORIG.cu)URL.revokeObjectURL(ORIG.cu);ORIG.cu=null;ORIG.ck='';let buf;try{buf=await render({sr:44100,a:from,b:to,tail:.3,voxOnly:true})}catch(e){console.error(e);return}
  if(ORIG.tok!==tok||!LS.on)return;ORIG.cu=URL.createObjectURL(new Blob([wavEnc(buf,16)],{type:'audio/wav'}));ORIG.ck=key}
 const el=new Audio(ORIG.cu);ORIG.el=el;el.preservesPitch=true;el.playbackRate=rate;if(AUD.sink&&el.setSinkId)el.setSinkId(AUD.sink).catch(()=>{});
 const sync=()=>{if(ORIG.el!==el||el.paused)return;const want=(ctx.currentTime-ctxStart)*rate;if(Math.abs(el.currentTime-want)>.04)el.currentTime=want+.01};
 const go=()=>{if(ORIG.el!==el)return;el.currentTime=Math.max(0,(ctx.currentTime-ctxStart)*rate);el.play().catch(()=>{});ORIG.tm.push(setTimeout(sync,500),setInterval(sync,3000))};
 const wait=(ctxStart-ctx.currentTime)*1000;if(wait>5)ORIG.tm.push(setTimeout(go,wait));else go()}

/* sheet.js - note lists -> ABC notation (grand staff) + abcjs render/highlight helpers.
 * Engraving by abcjs (MIT). Plain functions; works as a <script> or via require().
 *
 *   toABC({rh, lh, bpm, sig, key, title, chords, barsPerLine}) -> ABC string
 *   renderSheet(el, abc, {width})                              -> abcjs visual objects
 *   sheetHighlight(el, bar)                                    -> highlight 0-based bar (-1 clears)
 */

var SHEET_UNIT = 4;            // sixteenths per beat (L:1/16)
var SHEET_HL_CLASS = 'sheet-hl';

/* ---------- key / spelling ---------- */

// Major tonic pitch class -> position on the line of fifths (C=0, G=1, F=-1 ...)
var SHEET_FIFTHS = [0, -5, 2, -3, 4, -1, 6, 1, -4, 3, -2, 5];
var SHEET_LETTERS = 'FCGDAEB';
var SHEET_NAT_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function sheetFifthName(p) {            // line-of-fifths position -> {letter, acc}
  var idx = p + 1;
  return { letter: SHEET_LETTERS[((idx % 7) + 7) % 7], acc: Math.floor(idx / 7) };
}

function sheetKeyInfo(key) {
  var minor = !!(key && key.mode === 'min');
  var root = key && typeof key.root === 'number' ? ((Math.round(key.root) % 12) + 12) % 12 : 0;
  var k;
  if (minor) {
    var rel = (root + 3) % 12;
    k = rel === 6 ? -6 : SHEET_FIFTHS[rel];      // E-flat minor rather than D-sharp minor
  } else {
    k = SHEET_FIFTHS[root];
  }
  var tn = sheetFifthName(minor ? k + 3 : k);
  var name = tn.letter + (tn.acc > 0 ? '#' : tn.acc < 0 ? 'b' : '') + (minor ? 'm' : '');
  // default accidental of each letter under the key signature
  var sigAcc = {};
  for (var q = -1; q <= 5; q++) {
    var L = SHEET_LETTERS[q + 1];
    sigAcc[L] = 0;
    for (var a = -1; a <= 1; a++) if (q + 7 * a >= k - 1 && q + 7 * a <= k + 5) sigAcc[L] = a;
  }
  // spelling of each pitch class
  var centre = minor ? k + 3.5 : (k >= 1 ? k + 2.5 : k + 0.5);
  var spell = [];
  for (var pc = 0; pc < 12; pc++) {
    var p0 = (pc * 7) % 12, best = null, bestD = 1e9, inScale = null;
    for (var j = -1; j <= 1; j++) {
      var p = p0 + 12 * j;
      if (p >= k - 1 && p <= k + 5) inScale = p;
      if (p >= -6 && p <= 10) {
        var d = Math.abs(p - centre);
        if (d < bestD) { bestD = d; best = p; }
      }
    }
    spell[pc] = sheetFifthName(inScale !== null ? inScale : best);
  }
  return { name: name, sigAcc: sigAcc, spell: spell, fifths: k };
}

/* ---------- rhythm ---------- */

// Largest printable value (in sixteenths) for a note at bar position p with r sixteenths left.
function sheetNoteLen(p, r, bar, mid) {
  var off = p % 4;
  if (off === 3) return 1;
  if (off === 1) return r >= 3 ? 3 : r >= 2 ? 2 : 1;
  if (off === 2) {
    // eighth - quarter - eighth syncopation inside one half bar
    if (r === 4 && p + 4 <= bar && !(mid && p < mid && p + 4 > mid) && (mid ? p % 8 === 2 : true)) return 4;
    return r >= 2 ? 2 : 1;
  }
  var cand = [24, 16, 12, 8, 6, 4, 3, 2, 1];
  for (var i = 0; i < cand.length; i++) {
    var L = cand[i];
    if (L > r) continue;
    if (mid && p < mid && p + L > mid) {
      // crossing the middle of the bar: only from the downbeat, or a syncopated half note in 4/4
      if (!(p === 0 || (bar === 16 && p === 4 && (L === 8 || L === 12)))) continue;
    }
    return L;
  }
  return 1;
}

function sheetRestLen(p, r, bar) {
  if (p === 0 && r === bar && (bar === 12 || bar === 16 || bar === 24)) return bar;   // whole-bar rest
  var cand = [16, 8, 4, 2, 1];
  for (var i = 0; i < cand.length; i++) if (cand[i] <= r && p % cand[i] === 0) return cand[i];
  return 1;
}

// Notes of one hand -> events [{s, e, pitches}] in sixteenths (single voice: chords, cut at next onset)
function sheetEvents(notes) {
  var byStart = {}, starts = [];
  for (var i = 0; i < notes.length; i++) {
    var nt = notes[i];
    if (!nt || !isFinite(nt.t) || !isFinite(nt.n)) continue;
    var n = Math.round(nt.n);
    if (n < 0 || n > 127) continue;
    var s = Math.max(0, Math.round(nt.t * SHEET_UNIT));
    var e = Math.max(s + 1, Math.round((nt.t + (isFinite(nt.d) ? nt.d : 0)) * SHEET_UNIT));
    var ev = byStart[s];
    if (!ev) { ev = byStart[s] = { s: s, e: e, pitches: [] }; starts.push(s); }
    if (e > ev.e) ev.e = e;
    if (ev.pitches.indexOf(n) < 0) ev.pitches.push(n);
  }
  starts.sort(function (a, b) { return a - b; });
  var out = [];
  for (var k = 0; k < starts.length; k++) {
    var x = byStart[starts[k]];
    if (k + 1 < starts.length && x.e > starts[k + 1]) x.e = starts[k + 1];
    x.pitches.sort(function (a, b) { return a - b; });
    out.push(x);
  }
  return out;
}

// events -> bars: array (length nBars) of token arrays {p, len, pitches|null, tie, tiedIn}
function sheetBars(events, nBars, bar, mid, splits) {
  var bars = [];
  for (var b = 0; b < nBars; b++) bars.push([]);
  function emit(s, e, pitches) {
    // split [s,e) at bar lines and forced split points, then into printable values
    var segs = [], cur = s;
    while (cur < e) {
      var b = Math.floor(cur / bar), lim = Math.min(e, (b + 1) * bar);
      var sp = splits[b];
      if (sp) for (var i = 0; i < sp.length; i++) { var a = b * bar + sp[i]; if (a > cur && a < lim) { lim = a; break; } }
      segs.push([cur, lim]); cur = lim;
    }
    var toks = [];
    for (var j = 0; j < segs.length; j++) {
      var pos = segs[j][0], end = segs[j][1], bi = Math.floor(pos / bar);
      if (bi >= nBars) break;
      while (pos < end) {
        var p = pos - bi * bar, r = end - pos;
        var L = pitches ? sheetNoteLen(p, r, bar, mid) : sheetRestLen(p, r, bar);
        var t = { p: p, len: L, pitches: pitches, tie: false, tiedIn: false, bar: bi };
        bars[bi].push(t); toks.push(t);
        pos += L;
      }
    }
    if (pitches) for (var q = 0; q < toks.length; q++) {
      if (q + 1 < toks.length) toks[q].tie = true;
      if (q > 0) toks[q].tiedIn = true;
    }
  }
  var at = 0, total = nBars * bar;
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    if (ev.s >= total) break;
    if (ev.s > at) emit(at, ev.s, null);
    emit(ev.s, Math.min(ev.e, total), ev.pitches);
    at = Math.min(ev.e, total);
  }
  if (at < total) emit(at, total, null);
  return bars;
}

/* ---------- formatting ---------- */

function sheetPitchName(midi, ki, shift) {
  var sp = ki.spell[((midi % 12) + 12) % 12];
  var nat = midi - sp.acc + shift;               // MIDI number of the natural letter as written
  var oct = Math.floor(nat / 12) - 1;
  var s;
  if (oct >= 5) { s = sp.letter.toLowerCase(); for (var i = 5; i < oct; i++) s += "'"; }
  else { s = sp.letter; for (var j = oct; j < 4; j++) s += ','; }
  return { name: s, letter: sp.letter, acc: sp.acc, id: sp.letter + oct };
}

function sheetFormatBar(tokens, ki, shift, labels) {
  var state = {};          // letter+octave -> accidental currently in force in this bar (or 'x' = restate)
  var letterAlt = {};      // letter -> last explicit accidental in any octave
  var out = '', prev = null;
  var ACC = { '-1': '_', '0': '=', '1': '^' };
  for (var i = 0; i < tokens.length; i++) {
    var t = tokens[i], s = '';
    if (labels) for (var c = 0; c < labels.length; c++) {
      var lb = labels[c];
      if (!lb.done && lb.p < t.p + t.len) { s += '"' + lb.n + '"'; lb.done = true; }
    }
    if (!t.pitches) s += 'z' + t.len;
    else {
      var parts = [];
      for (var k = 0; k < t.pitches.length; k++) {
        var pn = sheetPitchName(t.pitches[k], ki, shift), a = '';
        if (t.tiedIn) {
          // tied continuation: never restate the accidental. Over a bar line the accidental
          // holds for the tied note only, so the next fresh attack must restate it.
          if (t.p === 0 && pn.acc !== ki.sigAcc[pn.letter]) state[pn.id] = 'x';
        } else {
          var cur = state.hasOwnProperty(pn.id) ? state[pn.id] : ki.sigAcc[pn.letter];
          // restate when another octave of this letter was altered differently (safe under both
          // "octave" and "pitch" accidental propagation, and clearer to read)
          if (cur !== pn.acc || (letterAlt.hasOwnProperty(pn.letter) && letterAlt[pn.letter] !== pn.acc)) {
            a = ACC[pn.acc]; letterAlt[pn.letter] = pn.acc;
          }
          state[pn.id] = pn.acc;
        }
        parts.push(a + pn.name);
      }
      s += (parts.length > 1 ? '[' + parts.join('') + ']' : parts[0]) + t.len + (t.tie ? '-' : '');
    }
    // beam by beat: notes inside the same beat are written without a space; rests break beams
    if (prev && !(prev.pitches && t.pitches && Math.floor(prev.p / 4) === Math.floor(t.p / 4) && prev.len < 4 && t.len < 4)) out += ' ';
    out += s; prev = t;
  }
  return out;
}

function sheetClef(events, isRight) {
  if (!events.length) return { clef: isRight ? 'treble' : 'bass', shift: 0 };
  var ps = [];
  for (var i = 0; i < events.length; i++) for (var j = 0; j < events[i].pitches.length; j++) ps.push(events[i].pitches[j]);
  ps.sort(function (a, b) { return a - b; });
  var med = ps[ps.length >> 1];
  if (med >= 89) return { clef: 'treble+8', shift: -12 };     // mostly above F6: 8va treble
  if (med <= 31) return { clef: 'bass-8', shift: 12 };        // mostly below G1: 8vb bass
  // hysteresis so each hand keeps its usual clef unless it clearly sits in the other register
  if (isRight) return med < 53 ? { clef: 'bass', shift: 0 } : { clef: 'treble', shift: 0 };
  return med > 66 ? { clef: 'treble', shift: 0 } : { clef: 'bass', shift: 0 };
}

function sheetChordText(n) {
  return String(n == null ? '' : n)
    .replace(/[\u266d\ud834\udd2b]/g, 'b').replace(/\u266f/g, '#').replace(/\u266e/g, '')
    .replace(/\u0394/g, 'maj').replace(/\u00f8/g, 'm7b5').replace(/[\u00b0\u00ba]/g, 'dim')
    .replace(/["\\%\r\n\[\]|]/g, '').replace(/[^\x20-\x7e]/g, '').trim();
}

function sheetTitleText(s) {
  return String(s == null ? '' : s)
    .replace(/[\r\n\t]+/g, ' ').replace(/\\/g, '/').replace(/%/g, '\uff05').replace(/"/g, "'")
    .replace(/\s+/g, ' ').trim().slice(0, 120);
}

function toABC(o) {
  o = o || {};
  var sig = Math.round(o.sig) || 4;
  if (sig < 1 || sig > 12) sig = 4;
  var bar = sig * SHEET_UNIT;
  var mid = sig === 4 ? 8 : sig === 6 ? 12 : 0;
  var ki = sheetKeyInfo(o.key);
  var evR = sheetEvents(o.rh || []), evL = sheetEvents(o.lh || []);
  var end = 0;
  if (evR.length) end = Math.max(end, evR[evR.length - 1].e);
  if (evL.length) end = Math.max(end, evL[evL.length - 1].e);
  var nBars = Math.max(1, Math.ceil(end / bar));

  var voices = [];
  if (evR.length || !evL.length) voices.push({ ev: evR, right: true });
  if (evL.length) voices.push({ ev: evL, right: false });

  // chord symbols: per bar [{p, n}], forced split points when a chord falls on a beat
  var labels = {}, splits = {};
  var ch = (o.chords || []).slice().sort(function (a, b) { return a.t - b.t; });
  for (var i = 0; i < ch.length; i++) {
    if (!ch[i] || !isFinite(ch[i].t)) continue;
    var txt = sheetChordText(ch[i].n), at = Math.max(0, Math.round(ch[i].t * SHEET_UNIT));
    var b = Math.floor(at / bar), p = at - b * bar;
    if (!txt || b >= nBars) continue;
    (labels[b] = labels[b] || []).push({ p: p, n: txt, done: false });
    if (p % 4 === 0 && p > 0) (splits[b] = splits[b] || []).push(p);
  }

  var maxTok = [];
  for (var v = 0; v < voices.length; v++) {
    var vc = voices[v];
    vc.clef = sheetClef(vc.ev, vc.right);
    vc.bars = sheetBars(vc.ev, nBars, bar, mid, v === 0 ? splits : {});
    for (var bi = 0; bi < nBars; bi++) maxTok[bi] = Math.max(maxTok[bi] || 0, vc.bars[bi].length);
  }

  // bars per line: 4 unless the music is dense
  var bpl = Math.round(o.barsPerLine) || 0;
  if (!(bpl >= 1 && bpl <= 16)) {
    var sorted = maxTok.slice().sort(function (a, b) { return a - b; });
    var p90 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.9))];
    var perBeat = p90 / sig;
    bpl = perBeat > 3 ? 2 : perBeat > 2 ? 3 : 4;
  }

  var bpm = Math.round(o.bpm);
  if (!(bpm >= 1)) bpm = 120;
  if (bpm > 999) bpm = 999;
  var title = sheetTitleText(o.title);
  var head = ['X:1'];
  if (title) head.push('T:' + title);
  head.push('M:' + sig + '/4', 'L:1/16', 'Q:1/4=' + bpm, '%%barnumbers 1');
  if (nBars % bpl === 0 || nBars % bpl >= bpl / 2) head.push('%%stretchlast 1');
  if (voices.length === 2) head.push('%%score {1 2}');
  head.push('K:' + ki.name);
  for (v = 0; v < voices.length; v++) head.push('V:' + (v + 1) + ' clef=' + voices[v].clef.clef);

  var lines = [];
  for (var start = 0; start < nBars; start += bpl) {
    var stop = Math.min(nBars, start + bpl);
    for (v = 0; v < voices.length; v++) {
      var s = '[V:' + (v + 1) + '] ';
      for (bi = start; bi < stop; bi++) {
        s += sheetFormatBar(voices[v].bars[bi], ki, voices[v].clef.shift, v === 0 ? labels[bi] : null);
        s += bi === nBars - 1 ? ' |]' : ' | ';
      }
      lines.push(s.replace(/\s+$/, ''));
    }
  }
  return head.join('\n') + '\n' + lines.join('\n') + '\n';
}

/* ---------- browser helpers ---------- */

function renderSheet(el, abc, opts) {
  opts = opts || {};
  if (typeof el === 'string') el = document.getElementById(el);
  var A = (typeof ABCJS !== 'undefined') ? ABCJS : window.ABCJS;
  var width = Math.round(opts.width || el.clientWidth || 900);
  var pad = 15;
  var vis = A.renderAbc(el, abc, {
    add_classes: true,
    responsive: 'resize',
    staffwidth: Math.max(200, width - 2 * pad),
    paddingleft: pad, paddingright: pad, paddingtop: 10, paddingbottom: 20,
    scale: opts.scale || 1
  });
  el._sheet = null;                 // highlight index is rebuilt lazily
  return vis;
}

// Build bar index: abcjs tags every element of a measure with abcjs-l{line} abcjs-m{measure in line}
// (and abcjs-mm{measure in tune}). Bar b lives at the (line, measure) pair found by accumulating
// the measure counts of the preceding lines.
function sheetIndex(el) {
  if (el._sheet && el._sheet.svg && el._sheet.svg.isConnected) return el._sheet;
  var svg = el.querySelector('svg');
  if (!svg) return null;
  var nodes = svg.querySelectorAll('.abcjs-note,.abcjs-rest,.abcjs-bar,.abcjs-beam-elem,.abcjs-tie,.abcjs-chord');
  var perLine = [], tmp = [];
  for (var i = 0; i < nodes.length; i++) {
    var c = nodes[i].getAttribute('class') || '';
    var l = /(?:^|\s)abcjs-l(\d+)/.exec(c), m = /(?:^|\s)abcjs-m(\d+)/.exec(c);
    if (!l || !m) continue;
    l = +l[1]; m = +m[1];
    if (!(perLine[l] > m)) perLine[l] = m + 1;
    tmp.push([l, m, nodes[i], /(?:^|\s)abcjs-bar(?:\s|$)/.test(c)]);
  }
  var first = [], total = 0;
  for (l = 0; l < perLine.length; l++) { first[l] = total; total += perLine[l] || 0; }
  var bars = [];
  for (i = 0; i < total; i++) bars.push({ els: [], lines: [], line: 0 });
  for (i = 0; i < tmp.length; i++) {
    var b = bars[first[tmp[i][0]] + tmp[i][1]];
    b.line = tmp[i][0];
    if (tmp[i][3]) b.lines.push(tmp[i][2]);   // bar lines: geometry only (they carry the next bar's number)
    else b.els.push(tmp[i][2]);
  }
  el._sheet = { svg: svg, bars: bars, first: first, perLine: perLine, cur: -1, rect: null };
  return el._sheet;
}

function sheetBarBox(ix, bar) {      // bar extent in SVG user units
  var B = ix.bars[bar], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, i, bb;
  var all = B.els.concat(B.lines);
  for (i = 0; i < all.length; i++) {
    if (all[i].classList.contains('abcjs-tie')) continue;       // ties reach into the next bar
    try { bb = all[i].getBBox(); } catch (e) { continue; }
    if (!bb.width && !bb.height) continue;
    if (bb.x < x0) x0 = bb.x;
    if (bb.x + bb.width > x1) x1 = bb.x + bb.width;
  }
  for (i = 0; i < B.lines.length; i++) {      // bar lines span each staff: use them for the vertical extent
    try { bb = B.lines[i].getBBox(); } catch (e) { continue; }
    if (bb.y < y0) y0 = bb.y;
    if (bb.y + bb.height > y1) y1 = bb.y + bb.height;
  }
  var prev = bar > 0 ? ix.bars[bar - 1] : null;
  if (prev && prev.line === B.line && prev.lines.length) {
    try { bb = prev.lines[0].getBBox(); x0 = bb.x + bb.width; } catch (e) {}
  } else x0 -= 6;
  if (x1 < x0 || y1 < y0) return null;
  return { x: x0, y: y0 - 8, width: x1 - x0, height: y1 - y0 + 16 };
}

function sheetScrollParent(node) {
  for (var p = node.parentElement; p; p = p.parentElement) {
    var oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p;
  }
  return null;
}

function sheetHighlight(el, bar) {
  if (typeof el === 'string') el = document.getElementById(el);
  var ix = sheetIndex(el);
  if (!ix) return false;
  if (bar === ix.cur) return true;
  var i, old = ix.bars[ix.cur];
  if (old) for (i = 0; i < old.els.length; i++) old.els[i].classList.remove(SHEET_HL_CLASS);
  ix.cur = -1;
  var B = (bar >= 0 && bar === Math.floor(bar)) ? ix.bars[bar] : null;
  if (!B) {
    if (ix.rect) ix.rect.style.display = 'none';
    return bar < 0;
  }
  for (i = 0; i < B.els.length; i++) B.els[i].classList.add(SHEET_HL_CLASS);
  ix.cur = bar;
  var box = sheetBarBox(ix, bar);
  if (box) {
    if (!ix.rect) {
      ix.rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      ix.rect.setAttribute('class', 'sheet-hl-rect');
      ix.rect.setAttribute('rx', 4);
      ix.rect.setAttribute('stroke', 'none');
      ix.rect.setAttribute('fill', 'rgba(255, 200, 0, 0.25)');   // fallback; override via .sheet-hl-rect
      ix.rect.style.pointerEvents = 'none';
      ix.svg.insertBefore(ix.rect, ix.svg.firstChild);
    }
    ix.rect.setAttribute('x', box.x); ix.rect.setAttribute('y', box.y);
    ix.rect.setAttribute('width', box.width); ix.rect.setAttribute('height', box.height);
    ix.rect.style.display = '';
    // keep the system in view inside the nearest scrollable ancestor
    var sc = sheetScrollParent(ix.svg);
    var r = ix.rect.getBoundingClientRect();
    if (sc) {
      var cr = sc.getBoundingClientRect(), margin = Math.min(60, sc.clientHeight / 6);
      if (r.top < cr.top + margin || r.bottom > cr.bottom - margin) {
        var top = sc.scrollTop + (r.top - cr.top) - Math.max(margin, (sc.clientHeight - r.height) / 3);
        top = Math.max(0, top);
        // smooth for line-to-line moves, instant for long jumps (seek)
        sc.scrollTo({ top: top, behavior: Math.abs(top - sc.scrollTop) > 2 * sc.clientHeight ? 'auto' : 'smooth' });
      }
    } else if (r.top < 0 || r.bottom > window.innerHeight) {
      window.scrollTo({ top: window.pageYOffset + r.top - window.innerHeight / 3, behavior: 'smooth' });
    }
  }
  return true;
}
/* falling notes: each note drops onto its key; in a lesson the steps fall, with the other hand in grey */
function fallToggle(on=!FN.on){FN.on=on;$('#fall').hidden=!on;document.body.classList.toggle('fall',on);$('#fallb').classList.toggle('on',on);$('#fallb').setAttribute('aria-pressed',on);
 try{localStorage.setItem('keystage-fall',on?'1':'')}catch{}requestAnimationFrame(()=>{fitRoll();drawRoll();if(on){FN.vis=fallPos().b;fallDraw()}})}
function fallPos(){if(LS.on&&LS.les&&LS.mode!=='free'){if(LS.ft0!=null&&A.ctx)return{b:(A.ctx.currentTime-LS.ft0)*LS.bpm/60,les:1,run:1};const st=LS.steps[Math.min(LS.i,LS.steps.length-1)];return{b:st?st.t:0,les:1}}return{b:T.on?FN.b:S.head}}
function fallDraw(){if(!FN.on)return;requestAnimationFrame(fallDraw);const cv=$('#fall'),k=$('#keys'),W=k.offsetWidth,H=cv.clientHeight,dpr=devicePixelRatio||1;if(!W||!H)return;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+'px'}
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);const P=fallPos();FN.vis=P.les&&!P.run?FN.vis+(P.b-FN.vis)*.2:P.b;
 const b=FN.vis,sig=S.sig||4,win=sig*2.5,px=H/win,key=n=>KEYEL[n],y=t=>H-(t-b)*px;
 g.fillStyle='rgba(255,255,255,.045)';for(let n=24;n<=108;n+=12){const e=key(n);if(e)g.fillRect(e.offsetLeft,0,1,H)}
 g.fillStyle='rgba(255,255,255,.12)';const bs=P.les?0:Math.ceil(b/sig)*sig;for(let x=P.les?Math.ceil(b):bs;x<b+win;x+=P.les?1:sig){const yy=y(x);if(yy>=0)g.fillRect(0,Math.round(yy),W,1)}
 const box=(n,t,d,col,lit)=>{const e=key(n);if(!e)return;const y1=y(t),y0=y(t+d);if(y1<0||y0>H)return;const x=e.offsetLeft+1,w=Math.max(4,e.offsetWidth-2),top=Math.max(0,y0),h=Math.max(3,Math.min(H,y1)-top-1);
  g.fillStyle=col;g.globalAlpha=lit?1:.82;g.beginPath();g.roundRect?g.roundRect(x,top,w,h,4):g.rect(x,top,w,h);g.fill();if(lit){g.globalAlpha=.35;g.fillStyle='#fff';g.fillRect(x,top,w,h)}g.globalAlpha=1};
 if(P.les){(LS.withAcc!==false?LS.les.acc||[]:[]).forEach(e=>box(e.n,e.t,e.d,'#6b7280',e.t<=b&&b<e.t+e.d));LS.steps.forEach((s,i)=>{const done=LS.mode==='wait'?i<LS.i:LS.run?.res?.[i]===1;s.n.forEach(n=>box(n,s.t,s.d,done?'#5fd3c6':'#ff7a45',s.t<=b&&b<s.t+s.d))})}
 else S.tracks.forEach(tr=>{if(tr.patch.engine==='drums'||!audible(tr))return;for(const n of tr.notes)if(n.t<b+win&&n.t+n.d>b)box(n.n,n.t,n.d,tr.color,n.t<=b&&b<n.t+n.d)})}
$('#fallb').onclick=e=>{e.currentTarget.blur();fallToggle()};
/* ---------- falling-notes video: the song played in real time, drawn on a canvas and recorded with its sound (WebM) ---------- */
const VID={on:false,cv:null,rec:null,raf:0,a:0,b:0,keys:null,W:1280,H:720,t0:0,end:0,cancel:false,lead:1.2,tail:2};
const VIDSZ={'720':[1280,720],'1080':[1920,1080],'phone':[1080,1920]};
function vidKeys(W,lo,hi){const white=[];for(let n=lo;n<=hi;n++)if(RDW.includes(n%12))white.push(n);const kw=W/white.length,bw=kw*.62,k={};white.forEach((n,i)=>k[n]={x:i*kw,w:kw,black:false});
 for(let n=lo;n<=hi;n++)if(!RDW.includes(n%12)&&k[n-1])k[n]={x:k[n-1].x+kw-bw/2,w:bw,black:true};return k}
function vidRange(){let lo=127,hi=0;S.tracks.forEach(t=>{if(t.patch.engine==='drums'||!audible(t))return;t.notes.forEach(n=>{if(n.t<VID.b&&n.t+n.d>VID.a){lo=Math.min(lo,n.n);hi=Math.max(hi,n.n)}})});
 if(lo>hi){lo=48;hi=84}lo=Math.max(21,Math.floor(lo/12)*12);hi=Math.min(108,Math.ceil((hi+1)/12)*12);if(hi-lo<24){lo=Math.max(21,lo-12);hi=Math.min(108,lo+36)}return[lo,hi]}
function vidDraw(beat,phase){const cv=VID.cv,g=cv.getContext('2d'),W=VID.W,H=VID.H,sc=Math.min(W,H)/720,top=Math.round(78*sc),kh=Math.round(H*(W>H?.2:.13)),ky=H-kh,sig=S.sig||4,win=sig*(W>H?2.5:3.5),px=(ky-top)/win,y=t=>ky-(t-beat)*px;
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0f1117');bg.addColorStop(1,'#1a1d26');g.fillStyle=bg;g.fillRect(0,0,W,H);const K=VID.keys;
 g.fillStyle='rgba(255,255,255,.05)';for(const n in K)if(+n%12===0)g.fillRect(Math.round(K[n].x),top,1,ky-top);
 g.fillStyle='rgba(255,255,255,.1)';for(let x=Math.ceil(beat/sig)*sig;x<beat+win;x+=sig){const yy=Math.round(y(x));if(yy>top)g.fillRect(0,yy,W,1)}
 const lit=new Map();
 for(const tr of S.tracks){if(tr.patch.engine==='drums'||!audible(tr))continue;for(const n of tr.notes){if(n.t>=beat+win||n.t+n.d<=beat||n.t>=VID.b||!K[n.n])continue;const k=K[n.n],on=n.t<=beat&&beat<n.t+n.d,y1=Math.min(ky,y(n.t)),y0=Math.max(top,y(Math.min(n.t+n.d,VID.b)));if(y1-y0<1)continue;
  if(on)lit.set(n.n,tr.color);g.fillStyle=tr.color;g.globalAlpha=on?1:.85;g.beginPath();const r=Math.min(6*sc,(k.w-2)/2);g.roundRect?g.roundRect(k.x+1,y0,k.w-2,Math.max(2,y1-y0-1),r):g.rect(k.x+1,y0,k.w-2,Math.max(2,y1-y0-1));g.fill();
  if(on){g.globalAlpha=.3;g.fillStyle='#fff';g.fill();g.globalAlpha=1;g.shadowColor=tr.color;g.shadowBlur=24*sc;g.fillStyle=tr.color;g.fillRect(k.x+1,ky-3,k.w-2,3);g.shadowBlur=0}g.globalAlpha=1}}
 for(const n in K){const k=K[n];if(k.black)continue;g.fillStyle=lit.has(+n)?lit.get(+n):'#f4f1ea';g.fillRect(k.x+.5,ky,k.w-1,kh);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(k.x+k.w-1,ky,1,kh)}
 for(const n in K){const k=K[n];if(!k.black)continue;g.fillStyle=lit.has(+n)?lit.get(+n):'#15161a';g.fillRect(k.x,ky,k.w,kh*.62)}
 g.fillStyle='#c0392b';g.fillRect(0,ky-2,W,2);
 /* header: title, chord, words, progress */
 const f=(sz,w=600)=>`${w} ${Math.round(sz*sc)}px Archivo,system-ui,sans-serif`;g.textBaseline='middle';g.fillStyle='#f2f2f2';g.font=f(26,700);g.textAlign='left';g.fillText(S.name,24*sc,38*sc);
 const ch=S.chords.filter(c=>c.t<=beat+1e-6).pop();if(ch){g.textAlign='right';g.fillStyle='#f2c14e';g.font=f(34,800);g.fillText(ch.n,W-24*sc,38*sc)}
 const ly=S.lyr.filter(l=>l.t!=null&&l.t<=beat+1e-6).sort((a,b)=>a.t-b.t).pop();if(ly&&beat-ly.t<sig*3){g.textAlign='center';g.fillStyle='rgba(255,255,255,.92)';g.font=f(W>H?30:38,600);g.fillText(ly.x,W/2,top+40*sc)}
 const p=clamp((beat-VID.a)/(VID.b-VID.a),0,1);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,top-4*sc,W,3*sc);g.fillStyle='#ff6a3d';g.fillRect(0,top-4*sc,W*p,3*sc);
 if(phase==='intro'){g.fillStyle='rgba(15,17,23,.82)';g.fillRect(0,0,W,ky);g.textAlign='center';g.fillStyle='#fff';g.font=f(54,800);g.fillText(S.name,W/2,ky/2-20*sc);g.font=f(22,500);g.fillStyle='rgba(255,255,255,.7)';
  g.fillText([Math.round(S.bpm)+' BPM',S.perf.scale!=='Off'?S.perf.root+' '+S.perf.scale.toLowerCase():''].filter(Boolean).join(' · '),W/2,ky/2+30*sc)}
 g.textAlign='right';g.font=f(14,500);g.fillStyle='rgba(255,255,255,.35)';g.fillText('Keystage',W-14*sc,H-12*sc)}
function openVid(){if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return toast('This version cannot record video');if(!S.tracks.some(t=>t.notes.length))return toast('There are no notes to show yet');
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#vidrng').value=S.loop.on?'loop':'song';$('#vidst').textContent='';$('#vidgo').disabled=false;$('#vidgo').textContent='Record video';vidPrev();$('#dvid').showModal()}
function vidPrev(){const[W,H]=VIDSZ[$('#vidsz').value]||VIDSZ['720'];VID.W=W;VID.H=H;const[a,b]=$('#vidrng').value==='loop'&&S.loop.b>S.loop.a?[S.loop.a,S.loop.b]:[0,Math.max(S.sig,songEnd())];VID.a=a;VID.b=b;
 const pc=$('#vidcv');pc.width=W;pc.height=H;VID.cv=pc;const[lo,hi]=vidRange();VID.keys=vidKeys(W,lo,hi);vidDraw(a+Math.min(S.sig,(b-a)/3),'play');const secs=(b-a)*tspb();$('#vidinfo').textContent=`${barsTxt(a,b).replace(/^./,c=>c.toUpperCase())}, ${Math.floor(secs/60)}:${String(Math.round(secs%60)).padStart(2,'0')} long. It records in real time, with the sound.`}
['#vidsz','#vidrng'].forEach(s=>$(s).onchange=vidPrev);
async function vidRecord(){if(VID.on){VID.cancel=true;stop();return}if(T.rec)return toast('Stop recording first');if(T.on)stop();panic();vidPrev();const ctx=audio();await ctx.resume?.();
 const vs=VID.cv.captureStream(30),dest=ctx.createMediaStreamDestination(),out=A.mix?.out;if(!out)return toast('The audio is not ready yet: play a note and try again');out.connect(dest);
 const types=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'],mime=types.find(t=>MediaRecorder.isTypeSupported(t))||'';
 const ms=new MediaStream([...vs.getVideoTracks(),...dest.stream.getAudioTracks()]),rec=new MediaRecorder(ms,{mimeType:mime,videoBitsPerSecond:VID.H>=1080?8e6:5e6,audioBitsPerSecond:192e3}),chunks=[];
 rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};VID.rec=rec;VID.on=true;VID.cancel=false;$('#vidgo').textContent='Stop';$('#vidst').textContent='Recording…';
 const was={loop:S.loop.on,head:S.head},done=new Promise(r=>rec.onstop=r);rec.start(1000);const t0=performance.now();
 const intro=()=>{if(!VID.on)return;vidDraw(VID.a,'intro');if(performance.now()-t0<VID.lead*1000)VID.raf=requestAnimationFrame(intro);else{S.loop.on=false;S.head=VID.a;play(false);frame()}};
 let endAt=0;const frame=()=>{if(!VID.on)return;const b=T.on?beatAt(recNow()):VID.b;vidDraw(Math.min(b,VID.b),'play');$('#vidst').textContent=`Recording… ${Math.round(100*clamp((b-VID.a)/(VID.b-VID.a),0,1))}%`;
  if(T.on&&b>=VID.b)stop(true);if(!T.on&&!endAt)endAt=performance.now();if(VID.cancel||endAt&&performance.now()-endAt>VID.tail*1000){finish();return}VID.raf=requestAnimationFrame(frame)};
 const finish=()=>{cancelAnimationFrame(VID.raf);if(rec.state!=='inactive')rec.stop()};intro();await done;
 VID.on=false;try{out.disconnect(dest)}catch{}vs.getTracks().forEach(t=>t.stop());S.loop.on=was.loop;S.head=was.head;updPos(S.head);drawRoll();$('#vidgo').textContent='Record video';
 if(VID.cancel){$('#vidst').textContent='Stopped. Nothing was saved.';return}const blob=new Blob(chunks,{type:'video/webm'});$('#vidst').textContent=`Done: ${(blob.size/1048576).toFixed(1)} MB. Choose where to save it.`;
 if(await saveFile(safe(S.name)+'.webm',blob))$('#vidst').textContent='Saved. WebM plays in browsers and VLC, and YouTube and most sites accept it.'}
$('#chdc').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('#chdf').requestSubmit()}});
$('#vidgo').onclick=()=>vidRecord().catch(e=>{console.error(e);VID.on=false;$('#vidgo').textContent='Record video';$('#vidst').textContent='Could not record: '+errMsg(e)});
$('#dvid').addEventListener('close',()=>{if(VID.on){VID.cancel=true;stop()}});

/* the sheet music window: two tracks on a grand staff, following the playhead */
async function openSheet(){if(!window.ABCJS){try{await loadJS('vendor/abcjs.js')}catch(e){return toast(errMsg(e))}}
 const ts=S.tracks.filter(t=>t.patch.engine!=='drums'&&t.notes.length);if(!ts.length)return toast('There are no notes to write out yet');
 const f=n=>ts.find(t=>t.name===n),top=f('Right hand')||f('Melody')||(ts.includes(cur())?cur():ts[0]),bot=f('Left hand')&&f('Left hand')!==top?f('Left hand'):null;
 const opt=sel=>'<option value="">Nothing</option>'+ts.map(t=>`<option value="${t.id}"${t===sel?' selected':''}>${esc(t.name)}</option>`).join('');
 $('#shtop').innerHTML=opt(top);$('#shbot').innerHTML=opt(bot);document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dsheet').showModal();SH.on=true;drawSheet()}
function drawSheet(){const tr=id=>S.tracks.find(t=>String(t.id)===id),a=tr($('#shtop').value),b=tr($('#shbot').value),ri=NAMES.indexOf(S.perf.root);
 const key=ri>=0&&S.perf.scale==='Major'?{root:ri,mode:'maj'}:ri>=0&&/minor/.test(S.perf.scale)?{root:ri,mode:'min'}:null;
 try{const abc=toABC({rh:legato(a?.notes||[]),lh:legato(b?.notes||[]),bpm:S.bpm,sig:S.sig,key,title:S.name,chords:S.chords});renderSheet($('#sheet'),abc,{});SH.bar=-2;sheetAt(S.head)}catch(e){console.error(e);toast('The sheet music could not be drawn: '+errMsg(e))}}
/* for reading: a note is held to the next one when the gap is under half a beat, so the page is not full of tiny rests */
function legato(ns){const s=[...ns].sort((x,y)=>x.t-y.t),on=[...new Set(s.map(n=>n.t))];let j=0;return s.map(n=>{while(j<on.length&&on[j]<=n.t+1e-6)j++;const nx=on[j],e=n.t+n.d;return nx!=null&&nx>e+1e-6&&nx-e<=.5?{...n,d:nx-n.t}:n})}
function sheetAt(b){const bar=Math.floor(Math.max(0,b)/S.sig);if(bar!==SH.bar){SH.bar=bar;try{sheetHighlight($('#sheet'),bar)}catch{}}}
$('#shtop').onchange=$('#shbot').onchange=()=>drawSheet();
$('#shplay').onclick=e=>{e.currentTarget.blur();T.on?stop():play(false)};
$('#shprint').onclick=()=>{document.documentElement.classList.add('psheet');setTimeout(()=>{window.print();document.documentElement.classList.remove('psheet')},50)};
$('#dsheet').addEventListener('close',()=>{SH.on=false});
/* ---------- phone as an instrument (desktop app): each phone plays its own sound ---------- */
const PH=new Map();
function phoneTr(c){let o=PH.get(c);if(!o){o={id:'PH'+c,pseudo:true,name:'Phone '+c,patch:fpatch('Grand Piano'),vol:.85,sus:false,hold:[],recTrack(){return partTrack('Phone · '+this.patch.name,this.patch)}};PH.set(c,o)}return pseudo(o)}
function phoneSusOff(o){if(!A.ctx)return;const now=A.ctx.currentTime;o.hold.forEach(x=>{x.voice.stop(now);recEnd(x)});o.hold=[]}
function phoneOff(c,id){const h=held.get(id),o=PH.get(c);if(!h)return;if(o&&o.sus){held.delete(id);h.list.forEach(x=>{if(x.lt!=null)light(x.lt,-1);o.hold.push(x)})}else release(id)}
function phoneRelease(c){[...held.keys()].filter(id=>id.startsWith('f'+c+':')).forEach(id=>release(id));const o=PH.get(c);if(o)phoneSusOff(o)}
function phoneMsg(m){if(!isObj(m))return;const c=Math.round(nf(m.c,0,0,1e6));if(!c)return;
 if(m.t==='hello'){phoneTr(c);phoneUI();toast('A phone connected. It plays its own sound; pick one on the phone.');return}
 if(m.t==='bye'){phoneRelease(c);PH.delete(c);phoneUI();toast('A phone disconnected');return}
 if(m.t==='sound'){const p=FACTORY.find(f=>f.name===m.s);if(!p)return;phoneRelease(c);const o=phoneTr(c);if(o.patch.name!==p.name){o.patch=fpatch(p.name);o.mix=null;pseudo(o)}phoneUI();return}
 if(m.t==='pedal'){const o=phoneTr(c);o.sus=m.on===true;if(!o.sus)phoneSusOff(o);return}
 const n=Math.round(nf(m.n,NaN,0,127));if(!isFinite(n))return;const id='f'+c+':'+n;
 if(m.t==='on'){audio();const o=phoneTr(c),hi=o.hold.findIndex(x=>x.n===n);if(hi>=0){const x=o.hold.splice(hi,1)[0];x.voice.stop(A.ctx.currentTime);recEnd(x)}
  if(held.has(id))release(id);held.set(id,{list:[liveOn(o,n,nf(m.v,.8,.01,1),n)]});return}
 if(m.t==='off')phoneOff(c,id)}
let PHON=false;
function phoneUI(){const b=$('#phb');if(!b)return;b.hidden=!KS?.phoneStart;b.textContent=PH.size?`Phone · ${PH.size}`:'Phone';b.classList.toggle('on',PHON);
 const st=$('#phst');if(st)st.textContent=!PHON?'Sharing is off. Phones cannot connect.':PH.size?[...PH.values()].map(o=>o.name+': '+o.patch.name).join(' · '):'Sharing is on. Waiting for a phone…';
 const g=$('#phgo');if(g)g.textContent=PHON?'Stop sharing':'Start sharing'}
function drawQR(qr){const cv=$('#phqr'),x=cv.getContext('2d'),W=cv.width;x.fillStyle='#fff';x.fillRect(0,0,W,W);if(!qr){cv.hidden=true;return}cv.hidden=false;
 const n=qr.size,s=Math.floor(W/(n+8)),o=Math.floor((W-s*n)/2);x.fillStyle='#000';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.cells[r*n+c]==='1')x.fillRect(o+c*s,o+r*s,s,s)}
function phoneInfo(i){PHON=!!i?.on;const u=$('#phurl');u.innerHTML='';
 if(PHON){const urls=Array.isArray(i.urls)?i.urls.filter(x=>typeof x==='string'&&/^http:\/\/[\d.]+:\d+\/p\/[0-9a-f]{32}\/$/.test(x)):[];
  if(!urls.length)u.textContent='This computer does not seem to be on a network. Connect it to Wi-Fi or a cable, then stop and start sharing again.';
  urls.forEach((x,j)=>{const d=document.createElement('div');d.textContent=x;if(j)d.className='alt';u.appendChild(d)});drawQR(urls.length?i.qr:null)}else drawQR(null);phoneUI()}
async function openPhone(){if(!KS?.phoneStart){toast('Connecting a phone works in the desktop app');return}
 document.querySelectorAll('dialog[open]').forEach(d=>{if(d.id!=='dph')d.close()});if(!$('#dph').open)$('#dph').showModal();
 try{phoneInfo(await KS.phoneInfo())}catch(e){toast('Could not check sharing: '+errMsg(e))}}
if(KS?.phoneStart){KS.onPhone(phoneMsg);$('#phb').onclick=e=>{e.currentTarget.blur();openPhone()};
 $('#phgo').onclick=async()=>{audio();try{if(PHON){phoneInfo(await KS.phoneStop());PH.forEach((o,c)=>phoneRelease(c));PH.clear();phoneUI()}
  else phoneInfo(await KS.phoneStart(FACTORY.map(p=>({name:p.name,cat:PCATS[PCAT[p.name]]||'Other'}))))}catch(e){toast('Could not start sharing: '+errMsg(e))}}}
/* ---------- desktop: remembered export settings ---------- */
const XIDS=['xrange','xfmt','xsr','xbits','xkbps','xtail','xnorm','sdry','smulti','shold','svel','snote'];
try{const x=JSON.parse(localStorage.getItem('keystage-export')||'{}');XIDS.forEach(id=>{const el=$('#'+id);if(!(id in x))return;if(el.type==='checkbox')el.checked=!!x[id];else el.value=x[id]})}catch{}
XIDS.forEach(id=>$('#'+id).addEventListener('change',()=>{const x={};XIDS.forEach(i=>{const el=$('#'+i);x[i]=el.type==='checkbox'?el.checked:el.value});try{localStorage.setItem('keystage-export',JSON.stringify(x))}catch{}}));
/* ---------- mixer: a channel strip per track (level, EQ, pan, sends, mute and solo) with live meters ---------- */
const MXK=[['eqh','High',-15,15,0,{u:'dB',st:.5}],['eqm','Mid',-15,15,0,{u:'dB',st:.5}],['eql','Low',-15,15,0,{u:'dB',st:.5}]],MXP=[['pan','Pan',-1,1,0,{}],['rev','Reverb',0,1,.2,{u:'%'}],['dly','Delay',0,1,0,{u:'%'}]];
const MX={raf:0};$('#mixb').onclick=e=>{e.currentTarget.blur();openMixer()};
function openMixer(){audio();renderMixer();pracUI();const d=$('#dmix');if(!d.open)d.showModal();cancelAnimationFrame(MX.raf);MX.raf=requestAnimationFrame(mixMeter)}
function renderMixer(){const box=$('#mxs');box.innerHTML='';const tr=[...S.tracks.map((t,i)=>({t,i,v:false})),...S.vox.map((t,i)=>({t,i,v:true}))];
 for(const {t,i,v} of tr){const el=document.createElement('div');el.className='mxs'+(t.mute?' muted':'');el.innerHTML=`<div class="mxn" style="border-color:${t.color}"><b></b><small></small></div><div class="mxk"></div><div class="mxf"><canvas width="10" height="150"></canvas><input type="range" min="0" max="1.25" step="0.01" aria-label="Level"></div><div class="mxv"></div><div class="mxb"><button class="sb m${t.mute?' on':''}">M</button><button class="sb s${t.solo?' on':''}">S</button></div>`;
  el.querySelector('b').textContent=t.name;el.querySelector('small').textContent=v?'vocal':t.patch.name;
  const kn=el.querySelector('.mxk');if(!v){MXK.forEach(it=>kn.appendChild(knob(it,t,()=>{applyBus(t);save()},true)));MXP.forEach(it=>kn.appendChild(knob(it,t.patch,()=>{applyBus(t);save()},true)))}
  const f=el.querySelector('input');f.value=t.vol;const vv=el.querySelector('.mxv'),db=x=>x>0?(20*Math.log10(x)).toFixed(1)+' dB':'−∞';vv.textContent=db(t.vol);
  f.oninput=()=>{undoSoon('mxv'+t.id);t.vol=+f.value;vv.textContent=db(t.vol);applyAll();renderTracks();save()};f.ondblclick=()=>{f.value=.85;f.oninput()};
  el.querySelector('.m').onclick=e=>{pushUndo();t.mute=!t.mute;applyAll();renderTracks();renderMixer();pracUI();save()};el.querySelector('.s').onclick=()=>{pushUndo();t.solo=!t.solo;applyAll();renderTracks();renderMixer();pracUI();save()};
  el._bus=()=>A.mix?.buses.get(t.id);box.appendChild(el)}
 const ms=document.createElement('div');ms.className='mxs mxm';ms.innerHTML='<div class="mxn"><b>Master</b><small>all tracks</small></div><div class="mxk"></div><div class="mxf"><canvas width="10" height="150"></canvas><input type="range" min="0" max="1.5" step="0.01" aria-label="Master level"></div><div class="mxv"></div>';
 const mf=ms.querySelector('input'),mv=ms.querySelector('.mxv');mf.value=S.fx.mvol??1;const mdb=()=>mv.textContent=(S.fx.mvol>0?(20*Math.log10(S.fx.mvol)).toFixed(1)+' dB':'−∞');mdb();
 mf.oninput=()=>{S.fx.mvol=+mf.value;mdb();A.mix&&A.mix.update(S.fx);mvolUI?.();save()};ms._bus=()=>null;box.appendChild(ms)}
function mixMeter(){const d=$('#dmix');if(!d.open)return;const buf=new Float32Array(512);
 d.querySelectorAll('.mxs').forEach(el=>{const c=el.querySelector('canvas'),g=c.getContext('2d'),b=el._bus?.(),an=b?b.an:A.mix?.an?.[0];let pk=0;if(an){an.getFloatTimeDomainData(buf);for(const x of buf)pk=Math.max(pk,Math.abs(x))}
  const lv=pk>0?clamp((20*Math.log10(pk)+48)/48,0,1):0;el._pk=Math.max(lv,(el._pk||0)-.015);g.clearRect(0,0,10,150);g.fillStyle='#2b2e35';g.fillRect(0,0,10,150);
  const h=el._pk*150;g.fillStyle=el._pk>.94?'#ff5a36':el._pk>.8?'#e8c25a':'#5ccf8a';g.fillRect(0,150-h,10,h)});MX.raf=requestAnimationFrame(mixMeter)}
/* ---------- desktop: menu commands ---------- */
const typingNow=()=>{const a=document.activeElement;return a&&(a.tagName==='INPUT'&&(a.type==='text'||a.type==='search')||a.classList?.contains('tn'))};
const openX=()=>{if(!$('#dx').open)$('#expb').click()};
const CMD={new:newProject,open:openProject,save:()=>saveProject(),saveas:()=>saveProject(true),importmidi:importMidi,importxml:importScore,examples:openExamples,exportxml:exportScore,
 export:openX,exportmix:()=>{openX();$('#xmix').click()},exportstems:()=>{openX();$('#xstems').click()},exportmidi:()=>{openX();$('#xmidi').click()},exportsample:()=>{openX();$('#snote').focus()},
 undo:()=>typingNow()?document.execCommand('undo'):undo(),redo:()=>typingNow()?document.execCommand('redo'):redo(),
 selectall:()=>{R.sel=new Set(cur().notes);drawRoll()},
 cut:()=>typingNow()?document.execCommand('cut'):cutSel(),copy:()=>typingNow()?document.execCommand('copy'):copySel(),paste:()=>typingNow()?document.execCommand('paste'):pasteSel(),
 humanize:()=>$('#hum').click(),compose:openCompose,duptrack:()=>{openTMenu(S.sel,0,0);tmenu.querySelector('[data-a="dup"]').click()},
 transup:()=>tsel(1),transdown:()=>tsel(-1),duplicate:dupSel,delete:delSel,quantize:()=>$('#qz').click(),addtrack:()=>$('#addt').click(),
 'tab-sound':()=>{S.tab='sound';renderRack()},'tab-fx':()=>{S.tab='fx';renderRack()},'tab-play':()=>{S.tab='play';renderRack()},
 play:()=>T.on?stop():play(false),record:toggleRec,home:()=>$('#home').click(),metro:()=>$('#metro').click(),countin:()=>$('#cin').click(),step:()=>stepToggle(),'spd-down':()=>spdStep(-1),'spd-up':()=>spdStep(1),'spd-1':()=>setSpeed(1),'prac-all':()=>practice('all'),namechords:nameChords,bounce:()=>bounceTrack(S.sel),'prac-vocals':()=>practice('vocals'),'prac-drums':()=>practice('drums'),'prac-bass':()=>practice('bass'),'prac-other':()=>practice('other'),'prac-only':()=>practice('only'),punch:()=>$('#punch').click(),loop:()=>$('#loop').click(),panic,
 audio:openAudio,learn:openLearn,learnsong:()=>learnSongOpen(),insertbar:insertBar,dupbars:dupBars,delbars:delBars,capture:()=>capture(),beat:()=>openBeat(),midiout:()=>openMO(S.sel),finder:()=>openFind(),sing:()=>singToggle(),stems:()=>stemsCmd(),songsheet:()=>openLead(),start:openStart,metrosettings:openMetro,guitar:()=>openGuitar('tab'),tuner:()=>openGuitar('tuner'),lyrics:openLyrics,ear:openEar,sheet:()=>openSheet(),mixer:()=>openMixer(),fall:()=>fallToggle(),addvocal:addVox,importaudio:()=>importAudioOpen(),keyup:()=>transposeSong(1),keydown:()=>transposeSong(-1),band:()=>bandToggle(),fill:bandFill,stage:toggleStage,phone:()=>openPhone(),help:()=>{if(!$('#dh').open)$('#dh').showModal()},
 'save-close':async()=>{if(await saveProject())KS.closeNow()}};
/* ---------- command palette: Ctrl+K finds any command by name; the list matches the menus (a test checks main.js against it) ---------- */
const CMDL=[
 ['File','New song','new','Ctrl+N','empty start'],['File','Example songs…','examples','','demo ballad pop folk electronic'],['File','New song from a template…','templates','','blues rock pop ballad lo-fi house funk form chords backing'],['File','Open…','open','Ctrl+O','load project'],['File','Save','save','Ctrl+S'],['File','Save as…','saveas','Ctrl+Shift+S'],
 ['File','Import MIDI file…','importmidi','Ctrl+I','mid'],['File','Import MusicXML score…','importxml','','sheet music notation musescore'],['File','Learn a song from audio…','learnsong','Ctrl+Shift+O','mp3 transcribe chords'],
 ['File','Export window…','export','Ctrl+E','render wav mp3'],['File','Export mix…','exportmix','','wav mp3 bounce render'],['File','Export stems…','exportstems','','tracks separate files'],['File','Export MIDI…','exportmidi','','mid'],['File','Export MusicXML score…','exportxml','','sheet music notation'],['File','Export one-shot sample…','exportsample','','sound wav'],['File','Export a falling-notes video…','video','','webm movie youtube share synthesia'],
 ['Edit','Undo','undo','Ctrl+Z'],['Edit','Redo','redo','Ctrl+Shift+Z'],['Edit','Cut','cut','Ctrl+X'],['Edit','Copy','copy','Ctrl+C'],['Edit','Paste at playhead','paste','Ctrl+V'],['Edit','Select all notes in track','selectall','Ctrl+A'],['Edit','Duplicate selected notes','duplicate','Ctrl+D'],
 ['Edit','Step input','step','','enter notes one at a time'],['Edit','Quantize','quantize','','snap timing grid'],['Edit','Humanize','humanize','','random timing velocity'],['Edit','Move selection up a semitone','transup','Ctrl+Up'],['Edit','Move selection down a semitone','transdown','Ctrl+Down'],['Edit','Delete selected notes','delete','Delete'],
 ['Edit','Insert an empty bar at the playhead','insertbar','','add measure'],['Edit','Repeat the looped bars (or the bar at the playhead)','dupbars','','duplicate copy measures'],['Edit','Delete the looped bars (or the bar at the playhead)','delbars','','remove measures'],
 ['Edit','Section: repeat the section at the playhead','secdup','','duplicate copy chorus verse arrange'],['Edit','Section: move it earlier','secup','','arrange reorder'],['Edit','Section: move it later','secdown','','arrange reorder'],['Edit','Section: delete it with its music','secdel','','arrange remove'],
 ['Track','Compose…','compose','Ctrl+G','generate write song for me'],['Track','Add chords and a band to my tune…','harmonize','Ctrl+Shift+H','harmonize accompaniment backing melody'],['Track','Make a band from the chords…','bandchords','','accompaniment backing play chord chart'],['Track','Add track','addtrack'],['Track','Add vocal track','addvocal','','microphone record voice'],['Track','Duplicate track','duptrack'],['Track','Bounce track to audio','bounce','','freeze render'],
 ['Track','Import audio onto a track…','importaudio','','wav mp3'],['Track','Lyrics…','lyrics','','words'],['Track','Set the chord at the playhead…','chordset','','type chord name symbol'],['Track','Type a chord chart…','chordchart','','chords progression bars'],['Track','Name the chords from the notes','namechords','','detect analyse'],['Track','Split the recording into vocals, drums, bass and other…','stems','','separate karaoke isolate'],
 ['Track','Beat maker…','beat','Ctrl+Shift+B','drums pattern'],['Track','Sing along','sing','Ctrl+Shift+V','pitch karaoke voice'],
 ['Track','Practice mix: everything','prac-all'],['Track','Practice mix: sing it yourself (no vocals)','prac-vocals','','karaoke mute'],['Track','Practice mix: no drums','prac-drums'],['Track','Practice mix: no bass','prac-bass'],['Track','Practice mix: no other instruments','prac-other'],['Track','Practice mix: vocals only','prac-only'],
 ['Track','Move song up a semitone','keyup','','transpose key'],['Track','Move song down a semitone','keydown','','transpose key'],['Track','Sound panel','tab-sound','','instrument synth'],['Track','Effects panel','tab-fx','','reverb delay'],['Track','Play options panel','tab-play','','chord arpeggiator scale split'],
 ['Transport','Play / stop','play','Enter','start'],['Transport','Record','record','Shift+Enter'],['Transport','Back to start','home','Home','rewind'],['Transport','Metronome','metro','','click'],['Transport','Metronome settings…','metrosettings','','click gap trainer'],['Transport','Count-in','countin'],['Transport','Punch in/out','punch','','record region'],
 ['Transport','Capture what I just played','capture','Ctrl+Shift+R','retro record'],['Transport','Loop','loop','','repeat cycle'],['Transport','Practice speed: slower','spd-down','Alt+Down','tempo slow down'],['Transport','Practice speed: faster','spd-up','Alt+Up','tempo'],['Transport','Practice speed: normal','spd-1','','tempo'],
 ['Transport','Speed trainer…','spdtrain','','practice tempo up each loop'],['Transport','Start / stop backing band','band','`','accompaniment'],['Transport','Drum fill','fill','Shift+`'],['Transport','All sound off','panic','Esc','stop notes'],
 ['Audio','Audio and MIDI settings…','audio','Ctrl+,','latency device keyboard'],['Audio','MIDI output and clock…','midiout','','sync'],['Audio','Connect a phone…','phone','','wifi second instrument'],
 ['View','Stage view','stage','Ctrl+L','perform full screen'],['View','Sheet music','sheet','Ctrl+Shift+M','notation score print'],['View','Song sheet (chords and lyrics)','songsheet','','lead sheet print'],['View','Mixer','mixer','Ctrl+M','volume levels'],['View','Falling notes','fall','','piano roll synthesia'],
 ['View','Guitar tab and chords','guitar','Ctrl+Shift+G','tablature'],['View','Tuner','tuner','','guitar tune'],['View','Find a command…','palette','Ctrl+K','search command palette'],
 ['Help','Start screen…','start','','welcome'],['Help','Learn to play…','learn','','lessons piano course'],['Help','Ear training…','ear','','intervals chords'],['Help','Read music trainer…','readmusic','','sight reading notes staff clef'],['Help','Chord and scale finder…','finder','','dictionary'],['Help','Keyboard shortcuts','help','F1']];
const PALK='keystage-palette',PAL={rec:[],items:[],i:0};try{const v=JSON.parse(localStorage.getItem(PALK)||'[]');if(Array.isArray(v))PAL.rec=v.filter(x=>typeof x==='string').slice(0,8)}catch{}
const palKey=k=>(k||'').replace('Ctrl',/Mac/.test(navigator.platform)?'⌘':'Ctrl');
function palScore(c,ws){const lab=c[1].toLowerCase(),all=(c[0]+' '+c[1]+' '+(c[4]||'')).toLowerCase();let s=0;
 for(const w of ws){const i=lab.indexOf(w);if(i===0)s+=6;else if(i>0&&/[\s(:/-]/.test(lab[i-1]))s+=4;else if(i>0)s+=2;else if(new RegExp('(^|\\s)'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(all))s+=1.5;else if(all.includes(w))s+=.5;else return -1}
 return s-lab.length/200}
function palFill(){const q=$('#palq').value.trim().toLowerCase(),ws=q.split(/\s+/).filter(Boolean),ok=c=>Object.hasOwn(CMD,c[2])&&c[2]!=='palette';
 if(!ws.length){const r=PAL.rec.map(id=>CMDL.find(c=>c[2]===id)).filter(Boolean).filter(ok);PAL.items=[...r,...CMDL.filter(c=>ok(c)&&!r.includes(c))]}
 else PAL.items=CMDL.filter(ok).map(c=>[c,palScore(c,ws)]).filter(x=>x[1]>=0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 PAL.i=0;const nr=ws.length?0:PAL.rec.filter(id=>PAL.items.some(c=>c[2]===id)).length;
 $('#pall').innerHTML=PAL.items.length?PAL.items.map((c,i)=>(i===0&&nr?'<li class="palh">Recent</li>':i===nr&&nr?'<li class="palh">All commands</li>':'')+`<li role="option" id="palo${i}" data-i="${i}"><span class="palg">${esc(c[0])}</span><span class="pallb">${esc(c[1])}</span>${c[3]?`<kbd>${esc(palKey(c[3]))}</kbd>`:''}</li>`).join(''):'<li class="palh">No command matches. Try another word.</li>';palSel(0)}
function palSel(i){const n=PAL.items.length;if(!n)return;PAL.i=(i+n)%n;$('#pall').querySelectorAll('[aria-selected]').forEach(e=>e.removeAttribute('aria-selected'));const e=$('#palo'+PAL.i);if(e){e.setAttribute('aria-selected','true');e.scrollIntoView({block:'nearest'});$('#palq').setAttribute('aria-activedescendant',e.id)}}
function palRun(i){const c=PAL.items[i];if(!c)return;$('#dpal').close();PAL.rec=[c[2],...PAL.rec.filter(x=>x!==c[2])].slice(0,8);try{localStorage.setItem(PALK,JSON.stringify(PAL.rec))}catch{}if(SG.busy&&c[2]!=='help')return toast('Wait until the song has been learned, or press Stop');CMD[c[2]]()}
function openPalette(){if($('#dpal').open)return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#palq').value='';palFill();$('#dpal').showModal();$('#palq').focus()}
$('#palq').addEventListener('input',palFill);
$('#palq').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();$('#dpal').close()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();palSel(PAL.i+(e.key==='ArrowDown'?1:-1))}else if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();palSel(clamp(PAL.i+(e.key==='PageDown'?8:-8),0,PAL.items.length-1))}else if(e.key==='Enter'){e.preventDefault();palRun(PAL.i)}});
$('#pall').addEventListener('click',e=>{const li=e.target.closest('[data-i]');if(li)palRun(+li.dataset.i)});
$('#pall').addEventListener('mousemove',e=>{const li=e.target.closest('[data-i]');if(li&&+li.dataset.i!==PAL.i)palSel(+li.dataset.i)});
CMD.palette=openPalette;$('#xvid').onclick=()=>openVid();CMD.video=openVid;CMD.templates=()=>openExamples().then(()=>$('#tpgrid').scrollIntoView({block:'nearest'}));CMD.chordset=()=>openChord(S.head);CMD.chordchart=()=>openChord(Math.floor(S.head/S.sig)*S.sig,'chart');CMD.spdtrain=openSpt;CMD.harmonize=()=>openHarm();CMD.bandchords=()=>openHarm('marks');CMD.readmusic=openRead;Object.assign(CMD,{secdup:()=>secDup(),secup:()=>secMove(-1),secdown:()=>secMove(1),secdel:()=>secDel()});$('#palb').onclick=e=>{e.currentTarget.blur();openPalette()};
window.addEventListener('unhandledrejection',e=>{console.error(e.reason);toast('Something went wrong: '+errMsg(e.reason))});
if(KS){KS.onMenu(c=>{if(SG.busy&&c!=='save-close'&&c!=='help')return;if(Object.hasOwn(CMD,c))CMD[c]()});KS.onOpenFile(async o=>{if(SG.busy)return toast('Wait until the song has been learned, or press Stop');if(isObj(o)&&typeof o.text==='string'&&await confirmDiscard())openText(o)});
 KS.onImportMidi(o=>{if(isObj(o)&&o.data instanceof ArrayBuffer){const n=String(o.name||'MIDI file');if(MXLX.test(n))importScoreBytes(o.data,n);else importMidiBytes(new Uint8Array(o.data),n)}});
 KS.onNotice?.(m=>toast(m.slice(0,200)));
 KS.version().then(v=>{$('#ver').textContent='Keystage '+v+' · Help → Check for updates'}).catch(()=>{})}
const FIRSTRUN=!localStorage.getItem('keystage-project');
start({});
try{const d=JSON.parse(localStorage.getItem('keystage-doc')||'null');if(isObj(d)&&typeof d.sig==='string')savedSig=d.sig}catch{}
if(savedSig===null){savedSig=projSig();try{localStorage.setItem('keystage-doc',JSON.stringify({sig:savedSig}))}catch{}}checkDirty();
if(KS)KS.docPath().then(p=>{projPath=typeof p==='string'?p:null}).catch(()=>{});
$('#xnote').textContent='Files are rendered offline at full quality, with the same effects you hear. Stems and multisamples go into a new folder inside the folder you choose.';

/* ---------- example songs: four original songs (examples.js), arranged here for a band in each song's style ---------- */
const EXQ={'':'maj',m:'min','7':'7',maj7:'maj7',m7:'m7',sus2:'sus2',sus4:'sus4',dim:'dim',aug:'aug','6':'6',m6:'m6',add9:'add9','9':'9','7sus4':'7sus4'};
const exPc=(l,a)=>([0,2,4,5,7,9,11]['CDEFGAB'.indexOf(l)]+(a==='#'||a==='♯'?1:a==='b'||a==='♭'?-1:0)+12)%12;
function exChord(nm){const m=/^([A-G])([#b♯♭]?)([^/]*)(?:\/([A-G])([#b♯♭]?))?$/.exec(nm);if(!m)throw Error('bad chord '+nm);const r=exPc(m[1],m[2]),q=EXQ[m[3]]||'maj';return{r,q,pcs:QPC(q),bass:m[4]?exPc(m[4],m[5]):r}}
/* the song laid out in time: chords, tune, words and sections, all in beats */
function exLayout(sg){const out={ch:[],mel:[],lyr:[],secs:[],end:0};let t=0;
 for(const [name,pk,e,words] of sg.form){const p=sg.parts[pk],bars=p.c.split('|').map(b=>b.trim().split(/\s+/)),s0=t,last=sg.form[sg.form.length-1][0]===name&&pk===sg.form[sg.form.length-1][1];
  out.secs.push({t:s0,n:name,e});
  bars.forEach((cs,b)=>{const d=4/cs.length;cs.forEach((nm,j)=>out.ch.push({t:s0+b*4+j*d,d,nm,e,sec:out.secs.length-1,bar:b,nb:bars.length,...exChord(nm)}))});
  if(p.m){let x=s0;for(const bar of p.m.split('|'))for(const tok of bar.trim().split(/\s+/)){const [nt,ds]=tok.split('/'),d=+ds;if(nt!=='r')out.mel.push({t:x,n:noteNum(nt),d});x+=d}}
  (words||[]).forEach((w,i)=>out.lyr.push({t:s0+i*8,x:w}));/* each line starts on its bar, so the chords line up with the words */
  t+=bars.length*4}
 out.end=t;return out}
const EXSND={ballad:{tune:'Voice Oohs',tv:.8},pop:{tune:'Synth Lead',tv:.62},folk:{tune:'Voice Oohs',tv:.82},dark:{tune:'Synth Voice',tv:.75}};
function exArrange(sg){const L=exLayout(sg),trs=[],st=sg.style,rng=mulberry(sg.title.length*7919+sg.bpm),jit=(v,a=.06)=>clamp(v+(rng()-.5)*a,.05,1);
 const mk=(pn,name,vol)=>{const t=mkTrack(fpatch(pn),name);t.vol=vol;trs.push(t);return t},put=(tr,t,n,v,d)=>{if(n>=0&&n<=127&&d>0)tr.notes.push({t:Math.max(0,t),n,v:jit(v),d})};
 const lowN=(pc,lo)=>lo+((pc-lo)%12+12)%12;/* the pitch class at or just above lo */
 const tune=mk(EXSND[st].tune,'Tune (the singer)',EXSND[st].tv);L.mel.forEach(n=>put(tune,n.t,n.n,.82,Math.max(.12,n.d-.04)));
 const isLast=c=>c.t+c.d>=L.end-1e-9,secStart=c=>c.bar===0&&Math.abs(c.t-L.secs[c.sec].t)<1e-9,secEndBar=c=>c.bar===c.nb-1,nextE=c=>(L.secs[c.sec+1]||{e:0}).e;
 const fill=(dr,c,v)=>[[3,45],[3.25,45],[3.5,43],[3.75,41]].forEach(([x,n],j)=>put(dr,c.t-c.t%4+x,n,v+j*.05,.25));
 if(st==='ballad'){const pn=mk('Concert Grand','Piano',.8),str=mk('String Ensemble','Strings',.42),bs=mk('Finger Bass','Bass',.7),dr=mk('Studio Kit','Drums',.62);let pv=null,sv=null;
  for(const c of L.ch){const v=gVoice(c.pcs,c.r,pv,65),lh=lowN(c.bass,36),e=c.e,end=isLast(c);pv=v;
   if(end){put(pn,c.t,lh,.6,4);put(pn,c.t,lh+12,.5,4);v.forEach((n,j)=>put(pn,c.t+j*.12,n,.55,4-j*.12));put(str,c.t,lowN(c.r,48),.4,4);continue}
   if(e<2){put(pn,c.t,lh,.62,c.d);const seq=[lh+7,v[0],v[1],v[2],v[1],v[0],lh+12,v[1]];for(let x=.5;x<c.d-1e-9;x+=.5)put(pn,c.t+x,seq[(x*2-1)%seq.length],e<1?.45:.5,Math.min(1.5,c.d-x))}
   else{put(pn,c.t,lh,.7,c.d);if(e>=3)put(pn,c.t,lh+12,.62,c.d);const hits=c.d>=4?[[0,1.5,.68],[1.5,1,.58],[2.5,1.5,.62]]:[[0,1,.66],[1,1,.56]];hits.forEach(([x,d,vv])=>v.forEach(n=>put(pn,c.t+x,n,vv*(e>=4?1.08:1),d-.05)))}
   if(e>=2){const w=gVoice(c.pcs,c.r,sv,57);sv=w;w.forEach(n=>put(str,c.t,n,e>=3?.55:.45,c.d-.02));if(e>=3)put(str,c.t,lowN(c.r,72)+(c.pcs.includes(4)?4:c.pcs.includes(3)?3:7),.45,c.d-.02)}
   if(e>=1.5){const b=lowN(c.bass,31);put(bs,c.t,b,.82,c.d>=4?1.9:c.d-.1);if(c.d>=4)put(bs,c.t+2,e>=3?b+7>43?b-5:b+7:b,.72,1.9)}
   if(e>=1.5&&c.t%4===0){const ws=e>=3?[[0,36,.85],[1,38,.8],[2.5,36,.7],[3,38,.82]]:[[0,36,.72],[1,37,.55],[2.5,36,.55],[3,37,.55]];ws.forEach(([x,n,vv])=>put(dr,c.t+x,n,vv,.25));
    for(let x=0;x<4;x+=e>=3?.5:1)put(dr,c.t+x,42,x%1?.38:.5,.25);if(secStart(c)&&e>=3)put(dr,c.t,47,.75,1);if(secEndBar(c)&&nextE(c)>=3&&e<nextE(c))fill(dr,c,.6)}}}
 else if(st==='pop'){const pl=mk('Pluck Synth','Pluck',.52),saw=mk('Supersaw','Chords',.5),pad=mk('Warm Pad','Pad',.4),bs=mk('Synth Bass','Bass',.78),dr=mk('Big Room Kit','Drums',.72);let pv=null,sv=null,qv=null;
  for(const c of L.ch){const e=c.e,v=gVoice(c.pcs,c.r,pv,67),b=lowN(c.r,31),end=isLast(c),bar=c.t%4===0;pv=v;
   if(end){v.forEach(n=>put(saw,c.t,n,.7,4));put(bs,c.t,b,.85,4);put(dr,c.t,36,.95,.25);put(dr,c.t,47,.8,2);continue}
   if(e<3||e===0){const arp=[v[0],v[1],v[2],v[1]+12>79?v[0]:v[1]+12];for(let x=0;x<c.d-1e-9;x+=.5)put(pl,c.t+x,arp[(x*2)%4],x%1?.55:.68,.4)}
   if(e>=3){const w=gVoice(c.pcs,c.r,sv,64);sv=w;for(const x of [0,.75,1.5,2.5,3.25])if(x<c.d)w.forEach(n=>put(saw,c.t+x,n,x?.68:.78,.3))}
   if(e===2||e>=3||e===0){const w=gVoice(c.pcs,c.r,qv,57);qv=w;w.forEach(n=>put(pad,c.t,n,e>=3?.4:.55,c.d-.02))}
   if(e>=1)for(let x=0;x<c.d-1e-9;x+=.5)put(bs,c.t+x,x===0||e<3?b:(x*2)%4===3?b+12:b,x%1?.68:.85,.42);
   if(e>=1&&bar){const pre=L.secs[c.sec].n.startsWith('Pre');for(let x=0;x<4;x++)put(dr,c.t+x,36,x?.85:.95,.25);
    if(!(pre&&secEndBar(c)))for(const x of [1,3])put(dr,c.t+x,39,.85,.25);
    for(let x=.5;x<4;x+=1)put(dr,c.t+x,e>=3?46:42,e>=3?.5:.45,.25);if(e<3)for(let x=0;x<4;x+=1)put(dr,c.t+x,42,.32,.25);
    if(pre&&secEndBar(c))for(let k=0;k<16;k++)put(dr,c.t+k*.25,38,.35+k*.035,.2);
    if(secStart(c)&&e>=3)put(dr,c.t,47,.85,1);if(secEndBar(c)&&!pre&&nextE(c)>e)fill(dr,c,.62)}}}
 else if(st==='folk'){const gt=mk('Steel Guitar','Guitar',.72),pn=mk('Concert Grand','Piano',.5),bs=mk('Upright Bass','Bass',.72),dr=mk('Studio Kit','Drums',.6);let pv=null,kv=null;
  for(const c of L.ch){const e=c.e,b=lowN(c.bass,40),v=gVoice(c.pcs,c.r,pv,57);pv=v;const sh=[b,...v.filter(n=>n>b)].slice(0,5),end=isLast(c);
   const strum=(x,up,vel,d)=>{const s=up?sh.slice(1).reverse().slice(0,3):sh;s.forEach((n,j)=>put(gt,c.t+x+j*.022,n,vel*(up?.8:1),Math.max(.15,d-j*.022)))};
   if(end){strum(0,false,.75,4);put(bs,c.t,lowN(c.r,28),.8,4);kv&&v.forEach(n=>put(pn,c.t,n+12,.5,4));continue}
   const pat=e<1?[[0,0,c.d]]:[[0,0,1],[1,0,.5],[1.5,1,1],[2.5,1,.5],[3,0,.5],[3.5,1,.5]];
   for(const [x,up,d] of pat)if(x<c.d-1e-9)strum(x,!!up,(x===0?.72:.6)*(e>=3?1.1:1),Math.min(d,c.d-x));
   if(e>=1.5){const r=lowN(c.bass,28);put(bs,c.t,r,.82,1.8);if(c.d>=4)put(bs,c.t+2,r+7>40?r-5:r+7,.72,1.8)}
   if(e>=3){const w=gVoice(c.pcs,c.r,kv,72);kv=w;[0,2].forEach(x=>{if(x<c.d)w.forEach(n=>put(pn,c.t+x,n,.5,1.9))})}
   if(c.t%4===0&&e>=2){const ws=e>=3?[[0,36,.82],[1,38,.75],[2.5,36,.65],[3,38,.78]]:[[0,36,.68],[1,37,.5],[2,36,.55],[3,37,.5]];ws.forEach(([x,n,vv])=>put(dr,c.t+x,n,vv,.25));
    for(let x=0;x<4;x+=.5)put(dr,c.t+x,e>=3?42:44,x%1?.35:.48,.25);if(secStart(c)&&e>=3)put(dr,c.t,47,.7,1);if(secEndBar(c)&&nextE(c)>e)fill(dr,c,.55)}
   if(c.t%4===0&&e>=1.5&&e<2){put(dr,c.t,36,.55,.25);put(dr,c.t+2,36,.5,.25);for(let x=0;x<4;x++)put(dr,c.t+x,44,.38,.25)}}}
 else{const pad=mk('Dark Pad','Pad',.5),ar=mk('Pluck Synth','Arpeggio',.45),bs=mk('808 Bass','808',.8),dr=mk('808 Kit','Drums',.72);let pv=null,av=null;
  for(const c of L.ch){const e=c.e,v=gVoice(c.pcs,c.r,pv,55),b=lowN(c.r,33),end=isLast(c),bridge=L.secs[c.sec].n==='Bridge';pv=v;
   if(end){v.forEach(n=>put(pad,c.t,n,.6,4));put(bs,c.t,b,.85,3.5);put(dr,c.t,36,.9,.25);continue}
   v.forEach(n=>put(pad,c.t,n,e>=3?.55:.5,c.d-.02));
   const w=gVoice(c.pcs,c.r,av,69);av=w;const arp=[w[0],w[1],w[2],w[0]+12,w[2],w[1]],step=e>=3?.25:e>=1?.5:1;
   if(!(e===0&&c.t<16))for(let x=0,k=0;x<c.d-1e-9;x+=step,k++)put(ar,c.t+x,arp[k%arp.length],k%2?.45:.6,step*.9);
   if(e>=1&&!(bridge&&c.bar<4))for(const [x,d,iv] of [[0,1.4,0],[1.75,.5,0],[2.5,1.2,0],[3.5,.4,12]])if(x<c.d)put(bs,c.t+x,b+iv,x?.75:.88,d);
   if(c.t%4===0&&e>=1){if(bridge){if(c.bar>=6)for(let k=0;k<(c.bar===7?16:8);k++)put(dr,c.t+k*(c.bar===7?.25:.5),39,.3+k*.03,.2);for(let x=0;x<4;x+=1)put(dr,c.t+x,42,.35,.25)}
    else{[[0,36,.95],[1.75,36,.8],[2,39,.88]].forEach(([x,n,vv])=>put(dr,c.t+x,n,vv,.25));if(c.bar%2)put(dr,c.t+3.5,36,.7,.25);
     for(let x=0;x<4;x+=.5)if(!(e>=3&&c.bar%2&&x>=3))put(dr,c.t+x,42,x%1?.38:.55,.25);if(e>=3&&c.bar%2)for(let k=0;k<6;k++)put(dr,c.t+3+k/6,42,.3+k*.06,.12);
     if(secStart(c)&&e>=3)put(dr,c.t,47,.75,1.5)}}}}
 trs.forEach((t,i)=>{t.color=COLORS[i%COLORS.length];t.notes.sort((a,b)=>a.t-b.t)});return{trs,L}}
async function exLoad(){if(!window.KS_EXAMPLES)await loadJS('examples.js');return window.KS_EXAMPLES}
const exLen=s=>{const n=Math.round(s.form.reduce((a,f)=>a+s.parts[f[1]].c.split('|').length,0)*240/s.bpm);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
async function openExamples(){let ex;try{ex=await exLoad()}catch(e){return toast('Could not load the example songs')}
 $('#exgrid').innerHTML=ex.map((s,i)=>`<button class="stc exc" data-ex="${i}"><span class="exk">${esc(s.kind)}</span><b>${esc(s.title)}</b><small>${esc(s.blurb)}</small><span class="exm">${esc(s.root)} ${s.scale==='Major'?'major':'minor'} · ${s.bpm} BPM · ${exLen(s)}</span></button>`).join('');
 $('#tpgrid').innerHTML=(window.KS_TEMPLATES||[]).map((t,i)=>{const bars=t.form.reduce((a,f)=>a+f[1].split('|').length,0),n=Math.round(bars*240/t.bpm);return`<button class="stc exc tpc" data-tp="${i}"><span class="exk">${esc(t.style)}</span><b>${esc(t.title)}</b><small>${esc(t.blurb)}</small><span class="exm">${esc(t.root)} ${esc(t.scale.toLowerCase())} · ${t.bpm} BPM · ${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}</span></button>`}).join('');
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#dex').showModal()}
async function loadExample(i,playNow){const ex=await exLoad(),sg=ex[i];if(!sg)return;if(SG.busy||LS.on)return;if(!await confirmDiscard())return;if(T.on)stop();panic();const back=snap();
 const{trs,L}=exArrange(sg);micClose();
 Object.assign(S,{tracks:trs,sel:0,vox:[],vsel:-1,chords:L.ch.map(c=>({t:c.t,n:c.nm.replace(/(^|\/)([A-G])#/g,'$1$2♯').replace(/(^|\/)([A-G])b/g,'$1$2♭')})),lyr:L.lyr,secs:L.secs.map(s=>({t:s.t,n:s.n})),bpm:sg.bpm,sig:4,loop:{on:false,a:0,b:16},head:0,name:sg.title});
 S.perf.root=sg.root;S.perf.scale=sg.scale;projPath=null;if(KS){try{await KS.newDoc()}catch{}}
 $('#dex').close();afterReplace(back);afterLoad();markSaved();renderModes();
 toast(`${sg.title}: ${trs.length} tracks with chords, words and sections. The tune is on the first track; mute it to play or sing it yourself.`+(KS?'':' Undo brings back what you had.'),!KS);if(playNow)play(false)}
/* a template: sections, typed chords and a band in its style, with an empty track for your own tune */
async function loadTemplate(i,playNow){if(!window.KS_TEMPLATES)try{await loadJS('examples.js')}catch{return toast('Could not load the templates')}const tp=(window.KS_TEMPLATES||[])[i];if(!tp||SG.busy||LS.on)return;if(!await confirmDiscard())return;if(T.on)stop();panic();const back=snap();
 const secs=[],chords=[];let t=0;for(const [name,chart] of tp.form){const r=chdChart(chart);if(r.bad.length)throw Error('template chord '+r.bad[0]);secs.push({t,n:name});r.bars.forEach((bar,i)=>bar.forEach((c,j)=>chords.push({t:t+i*4+j*4/bar.length,c})));t+=r.bars.length*4}
 const B=t/4,ev=chords.map((x,i)=>({t:x.t,d:(chords[i+1]?.t??t)-x.t,r:x.c.r,q:x.c.q,bass:x.c.bass}));S.sig=4;
 const own=mkTrack(fpatch('Concert Grand'),'My tune');own.color=COLORS[0];const band=hmBand(ev,tp.style,B,{chords:true,bass:true,drums:true});micClose();
 Object.assign(S,{tracks:[own,...band],sel:0,vox:[],vsel:-1,chords:chords.map(x=>({t:x.t,n:x.c.name})),lyr:[],secs,bpm:tp.bpm,sig:4,loop:{on:false,a:0,b:16},head:0,name:tp.title});
 S.perf.root=tp.root;S.perf.scale=SCALES[tp.scale]!==undefined?tp.scale:'Major';projPath=null;if(KS){try{await KS.newDoc()}catch{}}
 $('#dex').close();afterReplace(back);afterLoad();markSaved();renderModes();
 toast(`${tp.title}: ${B} bars with a ${tp.style.toLowerCase()} band. Record your tune on the My tune track (it is selected); the chords are on the ruler.`+(KS?'':' Undo brings back what you had.'),!KS);if(playNow)play(false)}
$('#dex').addEventListener('click',e=>{const tb=e.target.closest('[data-tp]');if(tb)return loadTemplate(+tb.dataset.tp,$('#explay').checked);const b=e.target.closest('[data-ex]');if(b)return loadExample(+b.dataset.ex,$('#explay').checked);const o=e.target.closest('[data-exo]');if(!o)return;$('#dex').close();({song:()=>learnSongOpen(),midi:importMidi,score:importScore})[o.dataset.exo]()});
document.addEventListener('pointerdown',()=>{if(A.ctx&&A.ctx.state==='suspended')A.ctx.resume()},{capture:true});
/* ---------- start screen: the main things Keystage does, one click each ---------- */
const STK='keystage-start';
function openStart(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());let o={};try{o=JSON.parse(localStorage.getItem(STK)||'{}')||{}}catch{}$('#stshow').checked=o.show===true;$('#dstart').showModal()}
$('#stshow').onchange=e=>{try{localStorage.setItem(STK,JSON.stringify({seen:1,show:e.target.checked}))}catch{}};
$('#dstart').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;$('#dstart').close();
 ({play:()=>{},learn:openLearn,song:()=>learnSongOpen(),compose:openCompose,guitar:()=>openGuitar(),ear:openEar,open:openProject,new:newProject,examples:openExamples})[b.dataset.st]()});
{let o=null;try{o=JSON.parse(localStorage.getItem(STK)||'null')}catch{}
 if(o?.show||(!o&&FIRSTRUN)){try{localStorage.setItem(STK,JSON.stringify({seen:1,show:!!o?.show}))}catch{}setTimeout(()=>{if(!document.querySelector('dialog[open]'))openStart()},400)}}

}
