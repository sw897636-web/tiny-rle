const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',f=require('fs').readdirSync(I)[0];
require('fs').writeFileSync(O+'/'+f.slice(0,-2)+'out',(require('fs').readFileSync(I+'/'+f)+'').split('\n').slice(1).join('\n').replace(/(.)\1*/g,m=>m.length+m[0]))
