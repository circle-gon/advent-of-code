function d(i){const[u,r]=i.split(`

`),a=u.split(`
`).map(t=>t.split(",").map(Number)),l=[],s=[];let n=!1;for(const t of r.split(`
`)){const[c,m]=t.split(" ")[2].split("=");s.length===0&&l.length===0&&(n=c==="y"),c==="y"?l.push(Number(m)):s.push(Number(m))}return[a,s,l,n]}function p(i){const[u,r,a,l]=d(i),s=new Set;for(let[n,t]of u)l?t>a[0]&&(t=2*a[0]-t):n>r[0]&&(n=2*r[0]-n),s.add(2e3*t+n);return s.size}function x(i){const[u,r,a]=d(i),l=new Set;for(let[o,e]of u){for(const f of r)o>f&&(o=2*f-o);for(const f of a)e>f&&(e=2*f-e);l.add(2e3*e+o)}const s=document.createElement("pre"),n=[...l];let t=0,c=0;for(const o of n){const e=o%2e3,f=Math.floor(o/2e3);t=Math.max(t,e),c=Math.max(c,f)}const m=Array(c+1).fill().map(()=>Array(t+1).fill("."));for(const o of n){const e=o%2e3,f=Math.floor(o/2e3);m[f][e]="#"}return s.textContent=m.map(o=>o.join("")).join(`
`),[s]}const y=[p,x];export{y as default};
