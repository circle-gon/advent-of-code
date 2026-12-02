function x(s,i){let o=s.indexOf(i);return o===-1&&(o=s.length,s.push(i)),o}function y(s){const[i,o]=s.split(`

`),d=new Map,t=[];for(const e of o.split(`
`)){const[l,r]=e.split(" -> "),c=x(t,l[0]),f=x(t,l[1]),n=x(t,r);d.set(c*26+f,n)}return[i.split("").map(e=>t.indexOf(e)),d,t.length]}function h(s,i){const[o,d,t]=y(s),e=Array(t).fill(0);let l=Array(t*t).fill(0),r=Array(t*t).fill(0);for(let n=1;n<o.length;n++)e[o[n]]++,l[t*o[n-1]+o[n]]++;e[o[0]]++;for(let n=0;n<i;n++){for(let a=0;a<t;a++)for(let p=0;p<t;p++){const g=l[a*t+p],m=d.get(a*26+p);r[a*t+m]+=g,r[m*t+p]+=g,e[m]+=g}const u=l;l=r,r=u,r.fill(0)}let c=0,f=0;for(let n=0;n<t;n++){const u=e[n];u!==0&&(u>e[c]&&(c=n),u<e[f]&&(f=n))}return e[c]-e[f]}function A(s){return h(s,10)}function k(s){return h(s,40)}const O=[A,k];export{O as default};
