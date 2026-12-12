export const formatMs=(ms:number)=>{const s=Math.floor(ms/1000);const m=Math.floor(s/60);const ss=String(s%60).padStart(2,'0');return `${String(m).padStart(2,'0')}:${ss}`};
export const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
export const intensityMultiplier=(l:string)=>l==='chill'?0.45:l==='full'?1.15:0.8;
