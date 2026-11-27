function l(s){const n=[];for(const o of s.split(`
`)){const[t,e]=o.split(" ");n.push([t,Number(e)])}return n}function c(s){const n=l(s);let o=0,t=0;for(const[e,r]of n)e==="forward"?o+=r:e==="down"?t+=r:t-=r;return o*t}function i(s){const n=l(s);let o=0,t=0,e=0;for(const[r,f]of n)r==="forward"?(o+=f,t+=e*f):r==="down"?e+=f:e-=f;return o*t}const a=[c,i];export{a as default};
