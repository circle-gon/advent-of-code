const s=new Uint8Array(900),l=new Uint8Array(1e4),c=new TextEncoder;function a(t,n){return Function("_input","input","seen","e",`
  e.encodeInto(_input, input);

  seen.fill(0);
  for (let i = 0; i < _input.length; i += ex ? 3 : 4) {
    const num =
      (input[i]) * (ex ? 10 : 100) +
      input[i + 1] * (ex ? 1 : 10) +
      (ex ? 0 : input[i + 2]) - (ex ? 11 *48 + 10 : 111*48+100);
    seen[num]++;
  }

  let top2 = rev ? 0 : 1 << 30,
    top1 = top2,
    top0 = top1;
  for (let i = 0; i < 900; i++) {
    const num = ((rev ? seen[i] : (seen[i] - 1) & 255) << 10) | i;
    if (num OP top2) {
      if (num OP top1) {
        top2 = top1;
        if (num OP top0) {
          top1 = top0;
          top0 = num;
        } else top1 = num;
      } else top2 = num;
    }
  }

  const base = ex ? 10 : 100;
  return (
    ((top0 & 1023) + base) * ((top1 & 1023) + base) * ((top2 & 1023) + base)
  )`.replaceAll("ex ",n).replaceAll("rev",t).replaceAll("OP",t?">":"<"))}const i=Array(4).fill(null);function p(t,n,e){const o=(n?2:0)+(e?1:0);if(!i[o]){const u=a(n,e);i[o]=r=>u(r,l,s,c)}return i[o](t)}function f(t,n,e){return p(t,!0,e)}function m(t,n,e){return p(t,!1,e)}const x=[f,m];export{x as default};
