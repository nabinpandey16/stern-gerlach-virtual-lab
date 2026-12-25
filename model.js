/* Original ideal spin-1/2 and silver beam teaching models. No dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SG=api;})(globalThis,function(){
'use strict';
const MU_B=9.2740100657e-24, AMU=1.66053906892e-27, MASS=107.8682*AMU;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), rad=x=>x*Math.PI/180;
const axis=(theta,phi=0)=>[Math.sin(rad(theta))*Math.cos(rad(phi)),Math.sin(rad(theta))*Math.sin(rad(phi)),Math.cos(rad(theta))];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), scale=(a,k)=>a.map(x=>x*k), add=(a,b)=>a.map((x,i)=>x+b[i]);
const norm=a=>Math.hypot(...a);
const prob=(r,n)=>clamp((1+dot(r,n))/2,0,1);
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function normal(rand){return Math.sqrt(-2*Math.log(Math.max(Number.MIN_VALUE,rand())))*Math.cos(2*Math.PI*rand());}
function wilson(k,n){if(!n)return null;const z=1.95996398454,p=k/n,d=1+z*z/n,c=(p+z*z/(2*n))/d,m=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [Math.max(0,c-m),Math.min(1,c+m)];}
// Positive G: electron spin + lies on negative z side (electron moment antiparallel to spin).
function displacement(p){return 1000*MU_B*p.gradient*p.length*(p.length/2+p.drift)/(MASS*p.velocity**2);}
function screen(p){const rand=rng(p.seed),d=displacement(p),points=[];for(let i=0;i<p.n;i++){const projection=p.model==='classical'?2*rand()-1:(rand()<.5?1:-1);const z=-d*projection+p.sigma*normal(rand);points.push({z,projection});}return {points,d};}
function stat(xs){if(!xs.length)return null;const mean=xs.reduce((a,b)=>a+b,0)/xs.length;const sd=xs.length>1?Math.sqrt(xs.reduce((a,b)=>a+(b-mean)**2,0)/(xs.length-1)):null;return {n:xs.length,mean,sd};}
function splitEstimate(points){const lower=stat(points.filter(p=>p.z<0).map(p=>p.z)),upper=stat(points.filter(p=>p.z>=0).map(p=>p.z));if(!lower||!upper)return null;return {lower,upper,half:(upper.mean-lower.mean)/2,se:lower.sd!==null&&upper.sd!==null?Math.hypot(lower.sd/Math.sqrt(lower.n),upper.sd/Math.sqrt(upper.n))/2:null};}
function fitOrigin(rows){if(rows.length<3)return null;const xx=rows.reduce((s,r)=>s+r.x*r.x,0);if(xx<=0||new Set(rows.map(r=>r.x.toPrecision(9))).size<2)return null;const slope=rows.reduce((s,r)=>s+r.x*r.y,0)/xx;const residuals=rows.map(r=>r.y-slope*r.x);return {slope,se:Math.sqrt(residuals.reduce((s,r)=>s+r*r,0)/(rows.length-1)/xx),residuals};}
// Both = incoherent measurement of both paths, not a coherent recombination.
function exactSequence(r,stages){let weight=1,vec=r.slice();return stages.map(s=>{const incoming=weight, n=axis(s.theta,s.phi);if(s.route==='bypass')return {in:incoming,plus:null,minus:null,out:incoming,state:weight?vec.slice():null};let plus=weight*prob(vec,n),minus=weight-plus;switch(s.route){case 'plus':weight=plus;vec=n;break;case 'minus':weight=minus;vec=scale(n,-1);break;default:vec=weight?scale(n,(plus-minus)/weight):[0,0,0];}return {in:incoming,plus,minus,out:weight,state:weight?vec.slice():null};});}
function sequence(r,stages,n,seed){const rand=rng(seed),counts=stages.map(()=>({in:0,plus:0,minus:0,out:0})),paths=[];for(let i=0;i<n;i++){let state=r.slice(),path=[];for(let j=0;j<stages.length;j++){const s=stages[j],c=counts[j];c.in++;if(s.route==='bypass'){c.out++;path.push('bypass');continue;}const a=axis(s.theta,s.phi),plus=rand()<prob(state,a);c[plus?'plus':'minus']++;path.push(plus?'+':'-');state=scale(a,plus?1:-1);if((s.route==='plus'&&!plus)||(s.route==='minus'&&plus)){path[path.length-1]+=' blocked';break;}c.out++;}paths.push(path);}return {counts,paths};}
function sample(r,n,k,seed){const rand=rng(seed),p=prob(r,n);let plus=0;for(let i=0;i<k;i++)plus+=rand()<p?1:0;return {plus,n:k,p,ci:wilson(plus,k)};}
function angleSweep(n,seed){return Array.from({length:13},(_,i)=>{const theta=i*15;return {theta,...sample([0,0,1],axis(theta),n,(seed+Math.imul(i+1,7919))>>>0)};});}
function hidden(seed){const rand=rng(seed^0x100111),z=2*rand()-1,phi=2*Math.PI*rand(),purity=.35+.6*rand(),t=Math.sqrt(1-z*z);return scale([t*Math.cos(phi),t*Math.sin(phi),z],purity);}
function reconstruct(rows){if(!['x','y','z'].every(k=>rows[k]?.n))return null;const raw=['x','y','z'].map(k=>2*rows[k].plus/rows[k].n-1),length=norm(raw),physical=length>1?scale(raw,1/length):raw.slice();return {raw,physical,length,purity:(1+dot(physical,physical))/2};}
return {MU_B,AMU,MASS,axis,dot,scale,add,norm,prob,rng,normal,wilson,displacement,screen,stat,splitEstimate,fitOrigin,exactSequence,sequence,sample,angleSweep,hidden,reconstruct};
});
