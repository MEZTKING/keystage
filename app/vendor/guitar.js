/* guitar.js — Keystage guitar support: tunings, tab fingering, chord shapes, strumming, tab/chord SVG, tuner.
   Plain JS, no dependencies. Strings are indexed low→high (0 = lowest string). Frets are relative to the capo. */
const GT_NN=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],GT_PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const gtTunings={
 standard:{name:'Standard',strings:[40,45,50,55,59,64]},dropD:{name:'Drop D',strings:[38,45,50,55,59,64]},
 dadgad:{name:'DADGAD',strings:[38,45,50,55,57,62]},openG:{name:'Open G',strings:[38,43,50,55,59,62]},
 openD:{name:'Open D',strings:[38,45,50,54,57,62]},halfDown:{name:'Half-step down',strings:[39,44,49,54,58,63]},
 bass:{name:'Bass (4-string)',strings:[28,33,38,43]},bass5:{name:'Bass (5-string)',strings:[23,28,33,38,43]}};
function gtTuningOf(x){return !x?gtTunings.standard:typeof x==='string'?gtTunings[x]||gtTunings.standard:Array.isArray(x)?{name:'Custom',strings:x}:x}
function gtNoteName(n,oct){const m=Math.round(n);return GT_NN[(m%12+12)%12]+(oct===false?'':Math.floor(m/12)-1)}
const gtNotesOf=t=>Array.isArray(t)?t:t.notes,gtEsc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),gtR=x=>Math.round(x*1e4)/1e4;

/* ---------- chord symbols ---------- */
// required tones | optional tones (semitones above root)
const GT_Q={'':'0 4 7',m:'0 3 7','7':'0 4 10|7',maj7:'0 4 11|7',m7:'0 3 10|7','6':'0 4 9|7',m6:'0 3 9|7','9':'0 4 10 2|7',add9:'0 4 2|7',
 sus2:'0 2 7',sus4:'0 5 7','7sus4':'0 5 10|7',dim:'0 3 6',dim7:'0 3 6 9',m7b5:'0 3 6 10',aug:'0 4 8','5':'0 7',
 m9:'0 3 10 2|7',maj9:'0 4 11 2|7','13':'0 4 10 9|7 2','7b9':'0 4 10 1|7','7#9':'0 4 10 3|7',mmaj7:'0 3 11|7',madd9:'0 3 2|7','69':'0 4 9 2|7','11':'0 10 5|7 2',m11:'0 3 10 5|7 2'};
const GT_AL={M:'',maj:'',major:'',min:'m',mi:'m',minor:'m','-':'m',M7:'maj7',Maj7:'maj7',ma7:'maj7','Δ':'maj7','Δ7':'maj7',min7:'m7',mi7:'m7','-7':'m7',
 sus:'sus4','7sus':'7sus4','2':'sus2','4':'sus4',o:'dim','°':'dim',o7:'dim7','°7':'dim7','ø':'m7b5','ø7':'m7b5','m7-5':'m7b5',min7b5:'m7b5','+':'aug',
 add2:'add9',mM7:'mmaj7',M9:'maj9',min9:'m9','6/9':'69',dom7:'7'};
function gtChord(name){
 const m=/^\s*([A-G])([#♯b♭]?)([^/]*?)(?:\/([A-G])([#♯b♭]?))?\s*$/.exec(String(name||'').replace('6/9','69'));if(!m)return null;
 const ac=a=>a==='#'||a==='♯'?1:a?-1:0,root=(GT_PC[m[1]]+ac(m[2])+12)%12;
 let q=m[3].replace(/♯/g,'#').replace(/♭/g,'b').replace(/[\s()]/g,'');
 for(;;){if(q in GT_AL)q=GT_AL[q];if(q in GT_Q)break;q=q.slice(0,-1)}
 const p=GT_Q[q].split('|'),f=s=>s?s.split(' ').map(x=>(+x+root)%12):[],req=f(p[0]);
 return{name,root,q,req,pcs:req.concat(f(p[1])),bass:m[4]?(GT_PC[m[4]]+ac(m[5])+12)%12:root}}

/* ---------- chord shapes ---------- */
const GT_OPEN={};
(o=>{for(const k in o){const c=gtChord(k);GT_OPEN[c.root+'|'+c.q+'|'+(c.bass-c.root+12)%12]=o[k]}})({C:'x32010',A:'x02220',G:'320003',E:'022100',D:'xx0232',F:'133211',Am:'x02210',Em:'022000',Dm:'xx0231',
 C7:'x32310',A7:'x02020',G7:'320001',E7:'020100',D7:'xx0212',B7:'x21202',Am7:'x02010',Em7:'022030',Dm7:'xx0211',Cmaj7:'x32000',Amaj7:'x02120',Gmaj7:'320002',
 Emaj7:'021100',Dmaj7:'xx0222',Fmaj7:'xx3210',Asus2:'x02200',Asus4:'x02230',Dsus2:'xx0230',Dsus4:'xx0233',Esus4:'022200',Cadd9:'x32030',A6:'x02222',E6:'022120',
 D6:'xx0202',C6:'x32210',G6:'320000',Am6:'x02212',Em6:'022020',Dm6:'xx0201',E5:'022xxx',A5:'x022xx',D5:'xx023x',
 'C/G':'332010','C/E':'032010','D/F♯':'200232','D/A':'x00232','G/B':'x20003','G/D':'xx0003','Am/G':'302210','Am/E':'002210','F/C':'x33211','A/E':'002220','A/C♯':'x42220','Em/B':'x22000','E/B':'x22100'});
// validate one fingering (frets relative to capo; open = open-string MIDI incl. capo) → shape or null
function gtCheck(fr,ch,open){
 const ns=fr.length;let cnt=0,mn=99,mx=0,low=-1,hi=-1,nS=0,no=0,lp=999,ls=-1;
 for(let s=0;s<ns;s++){const f=fr[s];if(f<0)continue;nS++;if(low<0)low=s;hi=s;if(open[s]+f<lp){lp=open[s]+f;ls=s}
  if(f>0){cnt++;if(f<mn)mn=f;if(f>mx)mx=f}else no++}
 if(nS<Math.min(3,ns)||lp%12!==ch.bass)return null;
 let im=0;const have={};
 for(let s=low;s<=hi;s++){if(fr[s]<0){im++;continue}const pc=(open[s]+fr[s])%12;if(ch.pcs.indexOf(pc)<0&&s!==ls)return null;if(s!==ls||ch.pcs.indexOf(pc)>=0)have[pc]=1}
 if(im>1||ch.req.some(p=>!have[p]))return null;
 if(!cnt)mn=0;const span=mx-mn;if(span>3)return null;
 let k=0,a=-1,b=-1;for(let s=0;s<ns;s++)if(fr[s]===mn&&cnt){k++;if(a<0)a=s;b=s}
 let bar=k>1&&(cnt>4||(cnt>3&&k<cnt));if(bar)for(let s=a;s<=b;s++)if(fr[s]<mn)bar=false;
 const nf=bar?cnt-k+1:cnt;if(nf>4)return null;
 let io=0,gp=0,ps=-1;if(k>1)for(let s=a;s<=b;s++)if(!fr[s])io++;
 const fg=fr.map(()=>0),rem=[];let prev=0;
 for(let s=0;s<ns;s++)if(fr[s]>0){if(bar&&fr[s]===mn){fg[s]=1;prev=1}else rem.push(s)}
 rem.sort((x,y)=>fr[x]-fr[y]||x-y).forEach((s,i)=>{if(ps>=0&&fr[ps]===fr[s])gp+=s-ps-1;ps=s;prev=fg[s]=Math.max(prev+1,Math.min(fr[s]-mn+1,4-(rem.length-1-i)))});
 return{frets:fr.slice(),fingers:fg,barre:bar?{fret:mn,from:a,to:b}:null,baseFret:mx>4?mn:1,
  score:-2*nS+0.8*nf+0.7*mn+0.3*span+(bar?.5:0)+3*im+(mx>3?no:0)+(mx>4?1.5*no:0)+1.2*io+.4*gp}}
const gtShapeCache={};
function gtChordShapes(name,opts){
 opts=opts||{};const tu=gtTuningOf(opts.tuning).strings,ns=tu.length,capo=opts.capo||0,maxF=(opts.maxFret||20)-capo,max=opts.max||8,ch=gtChord(name);if(!ch)return[];
 const key=[name,tu,capo,maxF,max].join('|');if(gtShapeCache[key])return gtShapeCache[key];
 const open=tu.map(s=>s+capo),out=[],all=[],ok=pc=>ch.pcs.indexOf(pc)>=0||pc===ch.bass;
 if(tu.join()===gtTunings.standard.strings.join()){const c=GT_OPEN[(ch.root-capo%12+12)%12+'|'+ch.q+'|'+(ch.bass-ch.root+12)%12],s=c&&gtCheck(c.split('').map(x=>x==='x'?-1:+x),ch,open);if(s)out.push(s)}
 const fs=open.map(o=>{const r=[];for(let f=1;f<=maxF;f++)if(ok((o+f)%12))r.push(f);return r}),fr=[];
 for(let p=1;p<=Math.max(1,maxF-3);p++){
  const op=fs.map((r,s)=>[-1].concat(ok(open[s]%12)?[0]:[],r.filter(f=>f>=p&&f<=p+3)));
  const rec=(s,m)=>{if(s===ns){if(m===p||(m===99&&p===1)){const x=gtCheck(fr,ch,open);if(x)all.push(x)}return}
   for(const f of op[s]){fr[s]=f;rec(s+1,f>0&&f<m?f:m)}};
  rec(0,99)}
 all.sort((a,b)=>a.score-b.score);
 for(const s of all){if(out.length>=max)break;if(!out.some(o=>o.frets.reduce((d,f,i)=>d+(f!==s.frets[i]),0)<2))out.push(s)}
 return gtShapeCache[key]=out}
function gtShapeNotes(shape,opts){opts=opts||{};const tu=gtTuningOf(opts.tuning).strings,c=opts.capo||0;return shape.frets.map((f,s)=>f<0?null:tu[s]+c+f)}

/* ---------- tab fingering (Viterbi over fingerings × hand positions) ---------- */
function gtTab(notes,opts){
 opts=opts||{};const tu=gtTuningOf(opts.tuning).strings,ns=tu.length,capo=opts.capo||0,maxF=(opts.maxFret||20)-capo,bpm=opts.bpm||100,eps=opts.eps||0.05,hold=opts.hold||0.25;
 const open=tu.map(s=>s+capo),lo=Math.min.apply(0,open),hi=Math.max.apply(0,open)+maxF;
 let tr=opts.transpose||0;
 if(tr==='auto'){let best=-1;tr=0;for(const k of[0,-12,12,-24]){const c=notes.filter(x=>x.n+k>=lo&&x.n+k<=open[ns-1]+12).length;if(c>best){best=c;tr=k}}}
 const out=notes.map(x=>{let n=x.n+tr,sh=0;while(n<lo){n+=12;sh+=12}while(n>hi){n-=12;sh-=12}const o={t:x.t,d:x.d,n,v:x.v,string:-1,fret:-1};if(sh)o.shifted=sh;return o}).sort((a,b)=>a.t-b.t||a.n-b.n);
 const G=[];for(const o of out){const g=G[G.length-1];if(g&&o.t-g.t<eps)g.ns.push(o);else G.push({t:o.t,ns:[o]})}
 const cands=(ps,relax)=>{const res=[],used=[],as=[];
  const leaf=()=>{let mn=99,mx=0,cnt=0,k=0,no=0,sa=0,a=9,b=-1;const m={};
   for(let i=0;i<ps.length;i++){const s=as[i],f=ps[i]-open[s];m[ps[i]]=s;sa+=s;if(f>0){cnt++;if(f<mn){mn=f;k=1;a=b=s}else if(f===mn){k++;if(s<a)a=s;if(s>b)b=s}if(f>mx)mx=f}else no++}
   if(!relax&&cnt&&mx-mn>4)return;
   let nf=cnt;if(k>1&&cnt>4){let ok=1;for(let i=0;i<ps.length;i++)if(as[i]>a&&as[i]<b&&ps[i]===open[as[i]])ok=0;if(ok)nf=cnt-k+1}
   if(!relax&&nf>4)return;
   const ph=cnt?mn:Math.min(15,Math.max(1,maxF-3)),pl=Math.min(ph,cnt?Math.max(1,mx-4):1);
   for(let p=pl;p<=ph;p++){let c=0.12*(p-1)+(cnt>1?0.25*(mx-mn):0)+(p>4?0.6*no:0)+(relax?20:0);
    for(let i=0;i<ps.length;i++){const f=ps[i]-open[as[i]],e=f-p;if(f>0)c+=0.02*f+(f>12?0.1*(f-12):0)+(e>3?1.5+10*(e-4):0)}
    res.push({p,m,c,sa:sa/ps.length})}};
  const rec=i=>{if(i===ps.length)return leaf();for(let s=0;s<ns;s++){const f=ps[i]-open[s];if(f<0||f>maxF||used[s])continue;used[s]=1;as[i]=s;rec(i+1);used[s]=0}};
  rec(0);return res.sort((x,y)=>x.c-y.c).slice(0,opts.beam||64)};
 let ring=[],prev=null,pt=0;const bad=[];
 for(const g of G){
  const nw=Array.from(new Set(g.ns.map(o=>o.n))).sort((a,b)=>a-b),drop=[];let relax=false,cs,cur=nw.slice(),
   held=ring.filter(r=>r.end>g.t+hold&&nw.indexOf(r.n)<0).sort((a,b)=>a.end-b.end);
  for(;;){cs=cands(held.map(r=>r.n).concat(cur).sort((a,b)=>a-b),relax);if(cs.length)break;
   if(held.length){held.shift();continue}
   if(relax){drop.push(cur.splice(cur.length>2?1:0,1)[0]);continue}
   // string conflict: revoice one pitch by an octave (inner voices first, bass last)
   for(const q of cur.slice(1,-1).concat(cur.length>1?[cur[cur.length-1]]:[],[cur[0]])){for(const k of[12,-12]){const n2=q+k;if(n2<lo||n2>hi||cur.indexOf(n2)>=0)continue;
     const c2=cur.map(x=>x===q?n2:x),r=cands(c2.slice().sort((a,b)=>a-b),false);if(r.length){cs=r;cur=c2;g.ns.forEach(o=>{if(o.n===q){o.n=n2;o.shifted=(o.shifted||0)+k}});break}}
    if(cs.length)break}
   if(cs.length)break;relax=true}
  if(relax){bad.push(g.t);g.bad=1}
  g.drop=drop;ring=held.slice();
  for(const o of g.ns){if(drop.indexOf(o.n)>=0)continue;const r=ring.find(r=>r.n===o.n);if(r)r.end=Math.max(r.end,o.t+o.d);else ring.push({n:o.n,end:o.t+o.d})}
  const dt=Math.max((g.t-pt)*60/bpm,0.01),sf=Math.min(3,Math.max(0.6,0.6/dt));
  for(const b of cs){if(!prev){b.tot=b.c;b.bp=null;continue}let best=1e18,bp=null;
   for(const a of prev){const sh=Math.abs(a.p-b.p);let c=a.tot+(sh?(1+0.7*sh)*sf:0)+0.08*Math.abs(a.sa-b.sa);
    for(const h of held)if(a.m[h.n]!==undefined&&a.m[h.n]!==b.m[h.n])c+=40;
    if(c<best){best=c;bp=a}}
   b.tot=best+b.c;b.bp=bp}
  prev=cs;pt=g.t}
 const pos=[];let changes=0,mnF=99,mxF=0;
 if(prev){let st=prev.reduce((a,b)=>b.tot<a.tot?b:a);
  for(let i=G.length-1;i>=0;i--){const g=G[i];g.p=st.p;
   for(const o of g.ns){let s=st.m[o.n];if(s===undefined){s=0;for(let j=0;j<ns;j++){const f=o.n-open[j];if(f>=0&&f<=maxF)s=j}o.unplayable=true}
    else if(g.bad)o.unplayable=true;
    o.string=s;o.fret=o.n-open[s];if(o.fret>mxF)mxF=o.fret;if(o.fret<mnF)mnF=o.fret}
   if(g.drop.length&&!g.bad)bad.push(g.t);st=st.bp}}
 G.forEach((g,i)=>{if(!i||g.p!==G[i-1].p){pos.push({t:g.t,p:g.p});if(i)changes++}});
 out.summary={groups:G.length,positionChanges:changes,positions:pos,unplayable:bad.sort((a,b)=>a-b),shifted:out.filter(o=>o.shifted).length,transpose:tr,minFret:mnF===99?0:mnF,maxFret:mxF};
 return out}

/* ---------- strumming ---------- */
const GT_PAT={pop:['D0:1 D1:.8 U1.5:.6 U2.5:.6 D3:.85 U3.5:.6','D0:1 D1:.8 U1.5:.6 D2:.8 U2.5:.6'],
 rock:['D0:1 D.5:.65 D1:.85 D1.5:.65 D2:.95 D2.5:.65 D3:.85 D3.5:.65','D0:1 D.5:.65 D1:.85 D1.5:.65 D2:.85 D2.5:.65'],
 ballad:['D0:.9 d1:.55 U1.5:.45 D2:.75 d3:.55 U3.5:.45','D0:.9 d1:.55 U1.5:.45 d2:.55 U2.5:.45'],
 reggae:['X1:.9 X3:.9','X1:.9 X2:.8'],waltz:['B0:1 d1:.65 A2:.9 d3:.65','B0:1 d1:.65 d2:.65'],
 travis:['P0:.9 A1:.75 i1.5:.6 B2:.8 m2.5:.6 A3:.75 i3.5:.6','P0:.9 i.5:.6 A1:.75 m1.5:.6 A2:.75 i2.5:.6'],
 arpeggio:['p0:.9 i.5:.65 m1:.65 a1.5:.7 m2:.65 i2.5:.65 m3:.65 i3.5:.6','p0:.9 i.5:.65 m1:.65 a1.5:.7 m2:.65 i2.5:.65']};
function gtPattern(style,sig){const P=GT_PAT[style]||GT_PAT.pop,L=sig%3===0?3:4,base=P[L===3?1:0].split(' ').map(x=>{const p=x.slice(1).split(':');return[+p[0],x[0],+p[1]]}),r=[];
 for(let k=0;k*L<sig;k++)for(const e of base)if(e[0]+k*L<sig)r.push([e[0]+k*L,e[1],e[2]]);return r}
function gtStrum(chords,opts){
 opts=opts||{};const bpm=opts.bpm||100,sig=opts.sig||4,style=opts.style||(sig%3?'pop':'waltz'),vel=opts.vel||0.75,dl=(opts.delay===undefined?0.012:opts.delay)*bpm/60,
  cs=(chords||[]).filter(c=>c&&c.n).sort((a,b)=>a.t-b.t);if(!cs.length)return[];
 const end=opts.length||(Math.floor(cs[cs.length-1].t/sig+1e-6)+1)*sig,pat=gtPattern(style,sig),ev=[],pick=/travis|arp/.test(style);
 for(let b0=Math.floor(cs[0].t/sig+1e-6)*sig;b0<end;b0+=sig)for(const e of pat){const t=b0+e[0];if(t>=cs[0].t-1e-6&&t<end-1e-6)ev.push({t,k:e[1],a:e[2]})}
 if(pat.some(e=>!e[0]))for(const c of cs)if(c.t<end&&!ev.some(e=>Math.abs(e.t-c.t)<0.02))ev.push({t:c.t,k:pick?'P':'D',a:.9});
 ev.sort((a,b)=>a.t-b.t);
 const out=[],sc={};let ci=0;
 for(const e of ev){while(ci+1<cs.length&&cs[ci+1].t<=e.t+1e-6)ci++;
  const c=cs[ci],ce=ci+1<cs.length?cs[ci+1].t:end,shp=c.n in sc?sc[c.n]:(sc[c.n]=(opts.shapes&&opts.shapes[c.n])||gtChordShapes(c.n,opts)[0]||null);if(!shp)continue;
  const pn=gtShapeNotes(shp,opts),S=[];pn.forEach((n,s)=>{if(n!=null)S.push(s)});const m=S.length,k=e.k;
  const ss=k==='D'?S:k==='d'?S.slice(-Math.max(1,Math.min(4,m-1))):k==='U'?S.slice(-Math.min(4,m)).reverse():k==='X'?S.slice(-Math.min(4,m)):k==='B'||k==='p'?[S[0]]:
   k==='A'?[S[m>5?2:1]]:k==='i'?[S[Math.max(0,m-3)]]:k==='m'?[S[m-2]]:k==='a'?[S[m-1]]:[S[0],S[m-1]];
  ss.forEach((s,j)=>out.push({t:gtR(e.t+(k==='P'?0:j*dl)),d:k==='X'?0.2:0,n:pn[s],v:gtR(Math.min(1,vel*e.a*(k==='U'?.85:1)*(1-.03*j))),string:s,fret:shp.frets[s],ce,chord:c.n}))}
 out.sort((a,b)=>a.t-b.t);const nx={};
 for(let i=out.length-1;i>=0;i--){const o=out[i];if(!o.d)o.d=gtR(Math.max(0.05,Math.min(nx[o.string]===undefined?1e9:nx[o.string],o.ce,o.t+sig)-o.t));nx[o.string]=o.t;delete o.ce}
 return out}

/* ---------- ASCII tab ---------- */
function gtTabText(tab,opts){
 opts=opts||{};const N=gtNotesOf(tab),tu=gtTuningOf(opts.tuning).strings,nS=tu.length,sig=opts.sig||4,per=opts.barsPerLine||4,ch=opts.chords||[];
 let res=opts.res;if(!res){res=4;for(const r of[2,3,4,6,8,12])if(N.every(x=>Math.abs(x.t*r-Math.round(x.t*r))<0.06)){res=r;break}}
 const cw=N.some(x=>x.fret>9)?3:2,cols=Math.round(sig*res),bw=cols*cw+1,last=Math.max(0,...N.map(x=>x.t),...ch.map(c=>c.t)),
  bars=opts.bars||Math.floor(Math.round(last*res)/cols)+1,lab=tu.map((s,i)=>{const n=gtNoteName(s,false);return(i===nS-1&&nS>4?n.toLowerCase():n).padEnd(2)}),
  rows=tu.map(()=>Array.from({length:bars},()=>Array(bw).fill('-'))),loc=t=>{const g=Math.round(t*res);return[Math.floor(g/cols),1+(g%cols)*cw]};
 for(const x of N){if(x.string<0||x.string>=nS)continue;const l=loc(x.t);if(l[0]>=bars)continue;const r=rows[x.string][l[0]],s=String(x.fret);for(let i=0;i<s.length&&l[1]+i<bw;i++)r[l[1]+i]=s[i]}
 const lines=[];
 for(let b=0;b<bars;b+=per){const nb=Math.min(per,bars-b);let cl='',any=0;
  for(const c of ch.slice().sort((a,b)=>a.t-b.t)){const l=loc(c.t);if(l[0]<b||l[0]>=b+nb)continue;const x=3+(l[0]-b)*(bw+1)+l[1];cl=cl.padEnd(Math.max(x,cl.length+(cl?1:0)))+c.n;any=1}
  if(any)lines.push(cl);
  for(let s=nS-1;s>=0;s--)lines.push(lab[s]+'|'+rows[s].slice(b,b+nb).map(r=>r.join('')).join('|')+'|');
  lines.push('')}
 return lines.join('\n').trimEnd()+'\n'}

/* ---------- SVG tab ---------- */
function gtTabSVG(tab,opts){
 opts=opts||{};const N=gtNotesOf(tab).slice().sort((a,b)=>a.t-b.t),tu=gtTuningOf(opts.tuning).strings,nS=tu.length,sig=opts.sig||4,per=opts.barsPerLine||4,W=opts.width||800,
  ink=opts.ink||'#eeede8',acc=opts.accent||'#ff5a36',bg=opts.bg||'#1d1f24',ch=opts.chords||[],sp=opts.spacing||12,fs=opts.fontSize||sp*0.95;
 const L=30,R=6,bw=(W-L-R)/per,top=28,sh=(nS-1)*sp,rowH=top+sh+40,last=Math.max(0,...N.map(x=>x.t),...ch.map(c=>c.t)),
  bars=opts.bars||Math.floor(last/sig+1e-6)+1,rows=Math.ceil(bars/per),H=rows*rowH+4,
  bar=t=>Math.min(bars-1,Math.floor(t/sig+1e-6)),X=t=>{const b=bar(t);return L+(b%per)*bw+15+(t-b*sig)/sig*(bw-20)},Y=t=>Math.floor(bar(t)/per)*rowH+top,f=x=>Math.round(x*10)/10;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" class="gt-tab" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${opts.font||'system-ui,-apple-system,Segoe UI,sans-serif'}">`+
  `<style>.gt-n.on text{fill:${acc}}.gt-n.on rect{stroke:${acc}}</style>`;
 if(opts.paper)s+=`<rect width="${W}" height="${H}" fill="${bg}"/>`;
 for(let r=0;r<rows;r++){const y0=r*rowH+top,nb=Math.min(per,bars-r*per),x1=L+nb*bw;
  s+=`<g stroke="${ink}" fill="none">`;
  for(let i=0;i<nS;i++)s+=`<path d="M${L} ${y0+i*sp}H${f(x1)}" stroke-opacity=".4"/>`;
  for(let i=0;i<=nb;i++)s+=`<path d="M${f(L+i*bw)} ${y0}V${y0+sh}" stroke-opacity="${i===nb&&r*per+nb===bars?1:.7}" stroke-width="${i===nb&&r*per+nb===bars?2:1}"/>`;
  s+=`</g><g fill="${ink}" font-size="${f(fs*.8)}" text-anchor="end" fill-opacity=".6">`;
  for(let i=0;i<nS;i++)s+=`<text x="${L-7}" y="${f(y0+(nS-1-i)*sp+fs*.28)}">${gtNoteName(tu[i],false)}</text>`;
  s+=`<text x="${L-7}" y="${y0-12}">${r*per+1}</text></g>`}
 s+=`<g fill="${acc}" font-size="${f(fs*1.15)}" font-weight="600">`;
 for(const c of ch)if(c.t>=0&&Math.floor(c.t/sig+1e-6)<bars)s+=`<text class="gt-c" data-t="${gtR(c.t)}" x="${f(X(c.t)-4)}" y="${Y(c.t)-11}">${gtEsc(c.n)}</text>`;
 s+=`</g><g fill="${ink}" font-size="${f(fs)}" text-anchor="middle" font-weight="500">`;
 const G=[];
 N.forEach((x,i)=>{if(x.string<0||x.string>=nS||bar(x.t)!==Math.floor(x.t/sig+1e-6))return;const g=G[G.length-1];if(g&&x.t-g.t<0.05)g.d=Math.max(g.d,x.d);else G.push({t:x.t,d:x.d});
  const t=G[G.length-1].t,x0=X(t),y=Y(t)+(nS-1-x.string)*sp,tx=String(x.fret),w=tx.length*fs*.58+4;
  s+=`<g class="gt-n${x.shifted?' gt-sh':''}${x.unplayable?' gt-bad':''}" data-t="${gtR(x.t)}" data-d="${gtR(x.d)}" data-i="${i}"><rect x="${f(x0-w/2)}" y="${f(y-sp/2+.5)}" width="${f(w)}" height="${sp-1}" rx="2" fill="${bg}"/><text x="${f(x0)}" y="${f(y+fs*.35)}"${x.unplayable?` fill="${acc}"`:''}>${tx}</text></g>`});
 s+=`</g><g stroke="${ink}" stroke-opacity=".75" fill="none" stroke-linecap="round">`;
 // rhythm stems: value = distance to next onset (or bar end); 8ths/16ths beamed per beat
 G.forEach((g,i)=>{const b=bar(g.t),nx=G[i+1]&&bar(G[i+1].t)===b?G[i+1].t:(b+1)*sig,v=nx-g.t;g.b=b;g.x=X(g.t);g.y=Y(g.t)+sh+9;
  g.lv=v>=3.9?-2:v>=1.9?-1:v>=.95?0:v>=.45?1:2;const base=[4,2,1,.5,.25][g.lv+2];g.dot=Math.abs(v/base-1.5)<.12});
 for(let i=0;i<G.length;i++){const g=G[i];if(g.lv===-2)continue;const y2=g.y+20;
  s+=`<path d="M${f(g.x)} ${g.lv===-1?g.y+12:g.y}V${y2}"/>`;if(g.dot)s+=`<circle cx="${f(g.x+5)}" cy="${y2-8}" r="1.3" fill="${ink}"/>`;
  if(g.lv<1)continue;
  let j=i;while(G[j+1]&&G[j+1].lv>0&&G[j+1].b===g.b&&Math.floor(G[j+1].t+1e-3)===Math.floor(g.t+1e-3))j++;
  if(j===i){for(let k=0;k<g.lv;k++)s+=`<path d="M${f(g.x)} ${y2-k*5}l6 -7" stroke-width="2"/>`;continue}
  s+=`<path d="M${f(g.x)} ${y2}H${f(G[j].x)}" stroke-width="3" stroke-linecap="butt"/>`;
  for(let k=i;k<=j;k++){const a=G[k];if(k>i)s+=`<path d="M${f(a.x)} ${a.y}V${y2}"/>`+(a.dot?`<circle cx="${f(a.x+5)}" cy="${y2-8}" r="1.3" fill="${ink}"/>`:'');
   if(a.lv<2)continue;const x2=k<j&&G[k+1].lv>1?G[k+1].x:k>i&&G[k-1].lv>1?null:k<j?a.x+6:a.x-6;if(x2!==null)s+=`<path d="M${f(a.x)} ${y2-5}H${f(x2)}" stroke-width="3" stroke-linecap="butt"/>`}
  i=j}
 return s+'</g></svg>'}

/* ---------- chord diagram ---------- */
function gtChordSVG(shape,name,opts){
 opts=opts||{};const fr=shape.frets,n=fr.length,ink=opts.ink||'#eeede8',bg=opts.bg||'#1d1f24',acc=opts.accent||'#ff5a36',W=opts.width||110,b=shape.baseFret||1,
  rows=Math.max(4,Math.max.apply(0,fr)-b+1),L=22,R=14,T=name?42:22,gw=(W-L-R)/(n-1),gh=gw*1.3,H=Math.round(T+rows*gh+8),r=gw*.38,f=x=>Math.round(x*10)/10;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" class="gt-chord" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${opts.font||'system-ui,-apple-system,Segoe UI,sans-serif'}" text-anchor="middle">`;
 if(opts.paper)s+=`<rect width="${W}" height="${H}" fill="${bg}"/>`;
 if(name)s+=`<text x="${f(L+(W-L-R)/2)}" y="17" font-size="16" font-weight="600" fill="${acc}">${gtEsc(name)}</text>`;
 s+=`<g stroke="${ink}" fill="none">`;
 for(let i=0;i<n;i++)s+=`<path d="M${f(L+i*gw)} ${T}v${f(rows*gh)}" stroke-opacity=".7"/>`;
 for(let j=0;j<=rows;j++)s+=`<path d="M${L} ${f(T+j*gh)}H${W-R}" stroke-opacity=".7"/>`;
 s+='</g>'+(b===1?`<rect x="${L-.5}" y="${T-3.5}" width="${W-L-R+1}" height="4" fill="${ink}"/>`:`<text x="${L-r-3}" y="${f(T+gh/2+3.5)}" font-size="10" text-anchor="end" fill="${ink}">${b}fr</text>`);
 for(let i=0;i<n;i++){const x=f(L+i*gw);
  if(fr[i]<0)s+=`<path d="M${x-3} ${T-13}l6 6m0 -6l-6 6" stroke="${ink}" stroke-opacity=".8" stroke-width="1.3"/>`;
  else if(!fr[i])s+=`<circle cx="${x}" cy="${T-10}" r="3.2" fill="none" stroke="${ink}" stroke-width="1.3"/>`}
 const B=shape.barre,cy=q=>f(T+(q-b+.5)*gh);
 if(B)s+=`<rect x="${f(L+B.from*gw-r)}" y="${f(cy(B.fret)-r)}" width="${f((B.to-B.from)*gw+2*r)}" height="${f(2*r)}" rx="${f(r)}" fill="${ink}"/>`;
 for(let i=0;i<n;i++)if(fr[i]>0){const x=f(L+i*gw),fg=shape.fingers&&shape.fingers[i];if(B&&fr[i]===B.fret&&i>B.from&&i<=B.to)continue;
  s+=`<circle cx="${x}" cy="${cy(fr[i])}" r="${f(r)}" fill="${ink}"/>`+(fg&&opts.fingers!==false?`<text x="${x}" y="${f(+cy(fr[i])+r*.5)}" font-size="${f(r*1.45)}" font-weight="700" fill="${bg}">${fg}</text>`:'')}
 return s+'</svg>'}

/* ---------- tuner (YIN with multi-period refinement) ---------- */
function gtHz(hz,a4){const m=69+12*Math.log2(hz/(a4||440)),r=Math.round(m);return{hz,midi:r,note:gtNoteName(r),cents:(m-r)*100}}
function gtPitch(x,sr,opts){
 opts=opts||{};const N=x.length,none={hz:0,cents:0,note:null,midi:null,clarity:0};let e=0;for(let i=0;i<N;i++)e+=x[i]*x[i];
 if(!(Math.sqrt(e/N)>=(opts.minRms||0.002)))return none;
 const tMax=Math.min(Math.floor(sr/(opts.fmin||25)),Math.floor(N*0.45)),tMin=Math.max(2,Math.floor(sr/(opts.fmax||1500))),W=N-tMax,d=new Float64Array(tMax+1),c=new Float64Array(tMax+1),th=opts.threshold||0.12;
 let run=0,tau=-1;c[0]=1;
 for(let t=1;t<=tMax;t++){let s=0;for(let i=0;i<W;i++){const q=x[i]-x[i+t];s+=q*q}d[t]=s;run+=s;c[t]=run?s*t/run:1}
 for(let t=tMin;t<tMax;t++)if(c[t]<th){while(t+1<tMax&&c[t+1]<c[t])t++;tau=t;break}
 if(tau<0){tau=tMin;for(let t=tMin;t<tMax;t++)if(c[t]<c[tau])tau=t;if(c[tau]>(opts.maxDip||0.35)||tau<=tMin)return none}
 const ip=t=>{const a=d[t-1],b=d[t],g=d[t+1],den=a-2*b+g;return den>0?t+(a-g)/(2*den):t};
 let est=ip(tau);
 for(let m=2;est*m<tMax-2;m*=2){let t=Math.round(est*m);if(d[t-1]<d[t])t--;else if(d[t+1]<d[t])t++;if(!(d[t]<=d[t-1]&&d[t]<=d[t+1]))break;est=ip(t)/m}
 const r=gtHz(sr/est,opts.a4);r.clarity=Math.max(0,1-c[tau]);return r}
function gtNearestString(hz,tuning,opts){
 opts=opts||{};const tu=gtTuningOf(tuning).strings,m=69+12*Math.log2(hz/(opts.a4||440));let b=0;
 tu.forEach((s,i)=>{if(Math.abs(m-s)<Math.abs(m-tu[b]))b=i});
 return{string:b,midi:tu[b],note:gtNoteName(tu[b]),hz:(opts.a4||440)*Math.pow(2,(tu[b]-69)/12),cents:(m-tu[b])*100}}
const gtTuner={pitch:gtPitch,nearestString:gtNearestString,
 // start(audioCtx, sourceNode, cb, {size:4096, interval:50, tuning, a4}) → stop(); cb gets {hz,cents,note,clarity,string:{…}} (median of 5) or {hz:0}
 start(ctx,src,cb,o){o=o||{};const an=ctx.createAnalyser();an.fftSize=o.size||4096;src.connect(an);const buf=new Float32Array(an.fftSize),h=[];let on=1;
  const tick=()=>{if(!on)return;an.getFloatTimeDomainData(buf);const p=gtPitch(buf,ctx.sampleRate,o);
   if(p.hz){h.push(p.hz);if(h.length>5)h.shift();const hz=h.slice().sort((a,b)=>a-b)[h.length>>1],r=gtHz(hz,o.a4);r.clarity=p.clarity;r.string=gtNearestString(hz,o.tuning,o);cb(r)}else{h.length=0;cb(p)}
   setTimeout(tick,o.interval||50)};
  tick();return()=>{on=0;try{src.disconnect(an)}catch(e){}}}};
if(typeof module!=='undefined')module.exports={gtTunings,gtTuningOf,gtNoteName,gtChord,gtChordShapes,gtShapeNotes,gtCheck,gtTab,gtStrum,gtPattern,gtTabText,gtTabSVG,gtChordSVG,gtPitch,gtNearestString,gtTuner,gtHz};
