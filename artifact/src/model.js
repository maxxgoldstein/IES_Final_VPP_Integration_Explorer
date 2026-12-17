const FIN={roe:0.094,eq:0.48,kd:0.049,life:40,dr:0.07,coned:3700000,peak:12690,device:1148*4,tax:0.267,taxOn:true,fee:20,y0:2026,cap:2050};
FIN.w=()=>FIN.taxOn?FIN.eq*FIN.roe/(1-FIN.tax)+(1-FIN.eq)*FIN.kd:FIN.eq*FIN.roe+(1-FIN.eq)*FIN.kd;
const REL={low:0.45,med:0.75,high:0.90};
const PRESETS={
 parkview:{name:'Parkview',C:174,t0:2029,S0:6,g:2.7,K:202},
 bensonhurst:{name:'Bensonhurst No. 2',C:416,t0:2026,S0:8,g:4.83,K:36}
};
const refMW=N=>needAt(N,N.t0+3)/0.75; // installed capacity that would cover 4 years at 75% reliability
const custOf=N=>(N.C+N.S0)*FIN.coned/FIN.peak;
const disc=t=>Math.pow(1+FIN.dr,t-FIN.y0+1);
function pvAsset(K,s,kind){let v=0;const w=FIN.w();for(let a=0;a<FIN.life;a++){const nb=K*(1-(a+0.5)/FIN.life);v+=(kind==='rr'?nb*w+K/FIN.life:nb*FIN.eq*FIN.roe)/disc(s+a);}return v;}
const P_TODAY=90,P_MAX=2000;
const sh=(p,o)=>o.smax/(1+Math.exp(-(p-105)/35));
const part=(p,o)=>Math.max(0,sh(p,o)-sh(P_TODAY,o));
const enrMW=(p,N,o)=>part(p,o)*(N.C+N.S0);
const relAt=(o,t)=>Math.min(0.95,REL[o.rel]+0.01*(t-FIN.y0));
const needAt=(N,t)=>N.S0+N.g*(t-N.t0);
function cost(p,N,o,D){const E=enrMW(p,N,o);let c=0;for(let t=N.t0;t<N.t0+D;t++)c+=(p*E*1000+FIN.fee*E*relAt(o,t)*1000)/1e6/disc(t);
 return c+Math.max(0,E-o.inst)*1000*o.subsidy*FIN.device/1e6/disc(N.t0);}
const covers=(E,N,o,D)=>{for(let t=N.t0;t<N.t0+D;t++)if(E*relAt(o,t)<needAt(N,t)-1e-9)return false;return D>0;};
const pool=(N,D)=>pvAsset(N.K,N.t0,'rr')-pvAsset(N.K,N.t0+D,'rr');
function bis(f){let lo=0,hi=P_MAX;if(f(hi))return hi;for(let i=0;i<50;i++){const m=(lo+hi)/2;if(f(m))lo=m;else hi=m;}return lo;}
function plan(N,o,D){const pl=pool(N,D),budget=o.reward*pl,keep=o.keep*budget,share=budget-keep;
 const p=bis(q=>cost(q,N,o,D)<=share),E=enrMW(p,N,o);
 // cheapest price that would cover all D years, and what it costs
 let pNeed=null,need=null;if(D>0&&covers(enrMW(P_MAX,N,o),N,o,D)){let lo=0,hi=P_MAX;for(let i=0;i<50;i++){const m=(lo+hi)/2;if(covers(enrMW(m,N,o),N,o,D))hi=m;else lo=m;}pNeed=hi;need=cost(hi,N,o,D);}
 return {D,pool:pl,budget,keep,share,p,E,ok:covers(E,N,o,D),pNeed,need};}
function run(N,o){const T=o.target;const tgt=plan(N,o,T);let maxD=0;
 for(let D=1;D<=FIN.cap-N.t0+1;D++)if(plan(N,o,D).ok)maxD=D;
 let best=tgt;if(!tgt.ok){best=plan(N,o,0);for(let D=T-1;D>=1;D--){const pl=plan(N,o,D);if(pl.ok){best=pl;break;}}}
 const D=best.D,tb=N.t0+D;
 const sqRR=pvAsset(N.K,N.t0,'rr'),progRR=pvAsset(N.K,tb,'rr');
 const sqNI=pvAsset(N.K,N.t0,'ni'),progNI=pvAsset(N.K,tb,'ni');
 const end=Math.min(FIN.cap,Math.max(N.t0+T,tb)+4);const rows=[];
 for(let t=N.t0;t<=end;t++){const rel=relAt(o,t);rows.push({t,need:needAt(N,t),enr:t<tb?best.E:0,firm:t<tb?best.E*rel:0,rel});}
 const rpSave=best.pool-best.budget,lost=sqNI-progNI,ceDelta=best.keep-lost,yrs=Math.max(D,1);
 const status=tgt.ok?(ceDelta>=0?'win':'rponly'):(D>0?'partial':'none');
 return {N,T,tgt,maxD,D,tb,rows,pool:best.pool,budget:best.budget,keep:best.keep,share:best.share,p:best.p,E:best.E,
  sqRR,progRR:progRR+best.budget,sqNI,progNI,lost,rpSave,ceDelta,
  rpPerCustYr:rpSave*1e6/FIN.coned/yrs,progPerCustYr:best.budget*1e6/FIN.coned/yrs,cust:custOf(N),status};}
