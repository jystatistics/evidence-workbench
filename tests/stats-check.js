const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
const src=h.slice(h.indexOf('const S=(()=>{'),h.indexOf('/* ===== END STATISTICS'));
const S=eval(src+';S');
const B=[[4,123,11,139],[6,306,29,303],[3,231,11,220],[62,13598,248,12867],[33,5069,47,5808],[180,1541,372,1451],[8,2545,10,629],[505,88391,499,88391],[29,7499,45,7277],[17,1716,65,1665],[186,50634,141,27338],[5,2498,3,2341],[27,16913,29,17854]];
const y=B.map(([a,n1,c,n2])=>Math.log((a/n1)/(c/n2))),v=B.map(([a,n1,c,n2])=>1/a-1/n1+1/c-1/n2);
for(const m of ['FE','DL','REML']){const r=S.pool(y,v,m,false);console.log(m,r.mu.toFixed(4),r.se.toFixed(4),r.t2.toFixed(4),r.I2.toFixed(2),r.Q.toFixed(4),r.pQ,r.pi&&r.pi.map(x=>Math.exp(x).toFixed(3)),r.it)}
const k=S.pool(y,v,'REML',true);console.log('HK',k.mu.toFixed(4),k.se.toFixed(4),k.lo.toFixed(4),k.hi.toFixed(4),k.p);
console.log('egger',S.egger(y,v));console.log('tcrit12',S.tcrit(12),'pnorm1.96',S.pnorm(1.96));
