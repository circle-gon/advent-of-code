function s(r){return r.split(`
`).map(t=>Number(t))}function o(r){const t=s(r);let e=0;for(let n=1;n<t.length;n++)t[n]>t[n-1]&&e++;return e}function c(r){const t=s(r);let e=0;for(let n=3;n<t.length;n++){const u=t[n-3]+t[n-2]+t[n-1];t[n-2]+t[n-1]+t[n]>u&&e++}return e}const i=[o,c];export{i as default};
