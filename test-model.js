const S=require('./model'), assert=require('node:assert/strict');
let count=0;const check=(x,m)=>{count++;assert.ok(x,m);}, near=(a,b,t=1e-12)=>check(Math.abs(a-b)<t, a+' != '+b);
const z=[0,0,1], x=[1,0,0],y=[0,1,0],r=S.rng(14);
for(let i=0;i<1000;i++){let a=S.axis(r()*180,r()*360),b=S.axis(r()*180,r()*360);near(S.norm(a),1);near(S.prob(a,b)+S.prob(a,S.scale(b,-1)),1);near(S.prob(a,a),1);near(S.prob(a,S.scale(a,-1)),0);near(S.prob([0,0,0],a),.5);let theta=Math.acos(Math.max(-1,Math.min(1,S.dot(a,b))));near(S.prob(a,b),Math.cos(theta/2)**2);}
let stage=(theta,phi,route)=>({theta,phi,route}),st=[stage(0,0,'plus'),stage(90,0,'plus'),stage(0,0,'both')];
let e=S.exactSequence([0,0,0],st);near(e[0].out,.5);near(e[1].out,.25);near(e[2].plus,.125);near(e[2].minus,.125);
let q=S.sequence([0,0,0],st,100000,73);for(let i=0;i<3;i++){const c=q.counts[i];check(c.in===c.plus+c.minus);check(c.out<=c.in);if(i)check(c.in===q.counts[i-1].out);near(c.plus/100000,e[i].plus,.007);near(c.minus/100000,e[i].minus,.007);near(c.out/100000,e[i].out,.007);}
let repeat=S.sequence(z,[stage(0,0,'both'),stage(0,0,'both'),stage(0,0,'both')],1000,11);for(let c of repeat.counts){check(c.plus===1000);check(c.minus===0);check(c.out===1000);}
let inv=S.sequence(z,[stage(180,0,'both'),stage(0,0,'both'),stage(0,0,'bypass')],1000,11);check(inv.counts[0].minus===1000);check(inv.counts[1].plus===1000);check(inv.counts[2].out===1000);check(inv.counts[2].plus===0);
let inco=S.exactSequence(z,[stage(90,0,'both'),stage(0,0,'both')]);near(inco[1].plus,.5);near(inco[1].minus,.5);let bypass=S.exactSequence(z,[stage(90,0,'bypass'),stage(0,0,'both')]);near(bypass[1].plus,1);
let impossible=S.exactSequence(z,[stage(0,0,'minus'),stage(90,0,'both')]);near(impossible[1].in,0);near(impossible[1].out,0);check(impossible[1].state===null);
for(let theta=0;theta<=180;theta+=15)near(S.prob(z,S.axis(theta)),Math.cos(theta*Math.PI/360)**2);
let sw=S.angleSweep(20000,123);for(let a of sw)near(a.plus/a.n,a.p,.015);check(sw[0].plus===20000&&sw[12].plus===0);
let p={gradient:85,length:.08,drift:.25,velocity:550,sigma:.09,n:20000,seed:44,model:'quantum'};
let d=S.displacement(p);near(d,1000*(S.MU_B*p.gradient/S.MASS)*((p.length/p.velocity)**2/2+(p.length/p.velocity)*(p.drift/p.velocity)));
near(S.displacement({...p,gradient:0}),0);near(S.displacement({...p,gradient:p.gradient*2}),2*d);near(S.displacement({...p,velocity:p.velocity*2}),d/4);near(S.displacement({...p,drift:0}),1000*S.MU_B*p.gradient*p.length**2/(2*S.MASS*p.velocity**2));
const screen=S.screen(p),est=S.splitEstimate(screen.points);check(screen.points.length===p.n);near(est.half,d,.003);check(screen.points.every(a=>Math.abs(a.projection)===1));check(JSON.stringify(S.screen({...p,n:10}))===JSON.stringify(S.screen({...p,n:10})));
const cl=S.screen({...p,model:'classical',sigma:0});check(cl.points.every(a=>Math.abs(a.z)<=d));near(S.stat(cl.points.map(a=>a.z)).sd,d/Math.sqrt(3),.004);
const zero=S.screen({...p,gradient:0});near(S.stat(zero.points.map(a=>a.z)).sd,p.sigma,.003);
const rows=[85,110,140,165].map((g,i)=>{let a=S.screen({...p,gradient:g,seed:99+i});return {x:a.d,y:S.splitEstimate(a.points).half}});let fit=S.fitOrigin(rows);near(fit.slope,1,.006);check(fit.se>=0);check(!S.fitOrigin(rows.slice(0,2)));check(!S.fitOrigin([rows[0],rows[0],rows[0]]));
let h=S.hidden(190);check(S.norm(h)<1);let counts={};for(let [k,a] of Object.entries({x,y,z}))counts[k]=S.sample(h,a,30000,190+k.charCodeAt(0));let rec=S.reconstruct(counts);check(S.norm(rec.physical)<=1+1e-12);check(S.norm(rec.physical.map((v,i)=>v-h[i]))<.025);check(S.norm(S.reconstruct({x:{plus:10,n:10},y:{plus:10,n:10},z:{plus:10,n:10}}).physical)<=1+1e-12);check(!S.reconstruct({}));
let wi=S.wilson(0,100),wj=S.wilson(100,100);check(wi[0]===0&&wi[1]>0);check(wj[1]===1&&wj[0]<1);check(!S.wilson(0,0));
console.log('Default d (mm):',d.toFixed(9));console.log('Synthetic fit µ/µB:',fit.slope.toFixed(6),'SE:',fit.se.toFixed(6));console.log('Z-X-Z measured counts:',JSON.stringify(q.counts));console.log('Z-X-Z ideal probabilities:',e.map(a=>({in:a.in,plus:a.plus,minus:a.minus,out:a.out})));console.log('Mystery source:',h.map(x=>x.toFixed(5)).join(', '),'recovered:',rec.physical.map(x=>x.toFixed(5)).join(', '));console.log(count+' assertions passed.');
