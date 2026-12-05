"use strict";(()=>{
const mkBlocks=(p,n)=>Array.from({length:n},(_,i)=>`${p}${String(i).padStart(2,"0")}`);
const ones=n=>Array(n).fill(1);
const zeros=n=>Array(n).fill(0);

var S={lora:"lora",lycoris:"lycoris",Unknown:"Unknown"},
y={
    SD:"SD",
    SDXL:"SDXL",
    Flux:"Flux",
    SD3:"SD3",
    SD35L:"SD35L",
    MiniMaxH3:"MiniMaxH3",
    Wan14B:"Wan14B",
    Wan5B:"Wan5B",
    HunyuanVideo:"HunyuanVideo",
    LTXV:"LTXV",
    Unknown:"Unknown"
},
P={te:"te",unet:"unet",start:"start",stop:"stop",step:"step",lbw:"lbw",lbwe:"lbwe"},
m={TENC:"TEnc",UNET:"UNet",START:"Start",STOP:"Stop",LBW:"LBW"};

var De={
    STABLE_DIFFUSION:["BASE","IN00","IN01","IN02","IN03","IN04","IN05","IN06","IN07","IN08","IN09","IN10","IN11","M00","OUT00","OUT01","OUT02","OUT03","OUT04","OUT05","OUT06","OUT07","OUT08","OUT09","OUT10","OUT11"],
    BLACK_FOREST_LABS:["CLIP","T5","IN","D00","D01","D02","D03","D04","D05","D06","D07","D08","D09","D10","D11","D12","D13","D14","D15","D16","D17","D18","S00","S01","S02","S03","S04","S05","S06","S07","S08","S09","S10","S11","S12","S13","S14","S15","S16","S17","S18","S19","S20","S21","S22","S23","S24","S25","S26","S27","S28","S29","S30","S31","S32","S33","S34","S35","S36","S37","OUT"],
    SD3:["BASE",...mkBlocks("B",24)],
    SD35L:["BASE",...mkBlocks("B",38)],
    MINIMAX_H3:["BASE",...mkBlocks("B",50)],
    WAN_14B:["BASE",...mkBlocks("B",40)],
    WAN_5B:["BASE",...mkBlocks("B",30)],
    HUNYUAN_VIDEO:["BASE",...mkBlocks("D",20),...mkBlocks("S",40)],
    LTXV:["BASE",...mkBlocks("B",28)]
},
ne={
    [y.SD]:De.STABLE_DIFFUSION,
    [y.SDXL]:De.STABLE_DIFFUSION,
    [y.Flux]:De.BLACK_FOREST_LABS,
    [y.SD3]:De.SD3,
    [y.SD35L]:De.SD35L,
    [y.MiniMaxH3]:De.MINIMAX_H3,
    [y.Wan14B]:De.WAN_14B,
    [y.Wan5B]:De.WAN_5B,
    [y.HunyuanVideo]:De.HUNYUAN_VIDEO,
    [y.LTXV]:De.LTXV,
    [y.Unknown]:[]
},
rt={
    [y.SD]:{[S.lora]:[1,0,1,1,0,1,1,0,1,1,0,0,0,1,0,0,0,1,1,1,1,1,1,1,1,1],[S.lycoris]:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[S.Unknown]:zeros(26)},
    [y.SDXL]:{[S.lora]:[1,0,0,0,0,1,1,0,1,1,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0],[S.lycoris]:[1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0],[S.Unknown]:zeros(26)},
    [y.Flux]:{[S.lora]:ones(61),[S.lycoris]:ones(61),[S.Unknown]:zeros(61)},
    [y.SD3]:{[S.lora]:ones(25),[S.lycoris]:ones(25),[S.Unknown]:zeros(25)},
    [y.SD35L]:{[S.lora]:ones(39),[S.lycoris]:ones(39),[S.Unknown]:zeros(39)},
    [y.MiniMaxH3]:{[S.lora]:ones(51),[S.lycoris]:ones(51),[S.Unknown]:zeros(51)},
    [y.Wan14B]:{[S.lora]:ones(41),[S.lycoris]:ones(41),[S.Unknown]:zeros(41)},
    [y.Wan5B]:{[S.lora]:ones(31),[S.lycoris]:ones(31),[S.Unknown]:zeros(31)},
    [y.HunyuanVideo]:{[S.lora]:ones(61),[S.lycoris]:ones(61),[S.Unknown]:zeros(61)},
    [y.LTXV]:{[S.lora]:ones(29),[S.lycoris]:ones(29),[S.Unknown]:zeros(29)},
    [y.Unknown]:{[S.lora]:zeros(26),[S.lycoris]:zeros(26),[S.Unknown]:zeros(26)}
},
nt={
    [y.SD]:{[S.lora]:"XYZ(17)",[S.lycoris]:"XYZ(26)",[S.Unknown]:"XYZ(26)"},
    [y.SDXL]:{[S.lora]:"XYZ(12)",[S.lycoris]:"XYZ(20)",[S.Unknown]:"XYZ(26)"},
    [y.Flux]:{[S.lora]:"XYZ(19)",[S.lycoris]:"XYZ(19)",[S.Unknown]:"XYZ(19)"},
    [y.SD3]:{[S.lora]:"XYZ(25)",[S.lycoris]:"XYZ(25)",[S.Unknown]:"XYZ(25)"},
    [y.SD35L]:{[S.lora]:"XYZ(39)",[S.lycoris]:"XYZ(39)",[S.Unknown]:"XYZ(39)"},
    [y.MiniMaxH3]:{[S.lora]:"XYZ(51)",[S.lycoris]:"XYZ(51)",[S.Unknown]:"XYZ(51)"},
    [y.Wan14B]:{[S.lora]:"XYZ(41)",[S.lycoris]:"XYZ(41)",[S.Unknown]:"XYZ(41)"},
    [y.Wan5B]:{[S.lora]:"XYZ(31)",[S.lycoris]:"XYZ(31)",[S.Unknown]:"XYZ(31)"},
    [y.HunyuanVideo]:{[S.lora]:"XYZ(61)",[S.lycoris]:"XYZ(61)",[S.Unknown]:"XYZ(61)"},
    [y.LTXV]:{[S.lora]:"XYZ(29)",[S.lycoris]:"XYZ(29)",[S.Unknown]:"XYZ(29)"},
    [y.Unknown]:{[S.lora]:"XYZ(17)",[S.lycoris]:"XYZ(26)",[S.Unknown]:"XYZ(26)"}
},
K={
    "":y.Unknown,
    SD:y.SD,
    SDXL:y.SDXL,
    Flux:y.Flux,
    SD3:y.SD3,
    SD35L:y.SD35L,
    MiniMaxH3:y.MiniMaxH3,
    "Wan14B / SCAIL-2":y.Wan14B,
    Wan5B:y.Wan5B,
    HunyuanVideo:y.HunyuanVideo,
    LTXV:y.LTXV
},
J={"":S.Unknown,"LoRA(LierLa)":S.lora,"LyCORIS,etc":S.lycoris},
be="./file=html/card-no-preview.png";

var ye={[m.TENC]:{min:0,max:0,default:1,step:.5},[m.UNET]:{min:0,max:0,default:0,step:.5},[m.START]:{min:0,max:0,default:0,step:1},[m.STOP]:{min:0,max:0,default:0,step:1},[m.LBW]:{min:0,max:0,default:1,step:.5}},
st={
    [y.SD]:{[S.lora]:[["BASE","IN01-IN04","IN05-IN08","M00","OUT03-OUT06","OUT07-OUT11"]],[S.lycoris]:[["BASE","IN00-IN05","IN06-IN11","M00","OUT00-OUT05","OUT06-OUT11"]],[S.Unknown]:[[]]},
    [y.SDXL]:{[S.lora]:[["BASE","IN04-IN08","M00","OUT00-OUT05"]],[S.lycoris]:[["BASE","IN00-IN03","IN04-IN08","M00","OUT00-OUT03","OUT04-OUT08"]],[S.Unknown]:[[]]},
    [y.Flux]:{[S.lora]:[["CLIP","T5","IN","OUT"],["D00-D18"],["S00-S18"],["S19-S37"]],[S.lycoris]:[["CLIP","T5","IN","OUT"],["D00-D18"],["S00-S18"],["S19-S37"]],[S.Unknown]:[[]]},
    [y.SD3]:{[S.lora]:[["BASE","B00-B11"],["B12-B23"]],[S.lycoris]:[["BASE","B00-B11"],["B12-B23"]],[S.Unknown]:[[]]},
    [y.SD35L]:{[S.lora]:[["BASE","B00-B11"],["B12-B24"],["B25-B37"]],[S.lycoris]:[["BASE","B00-B11"],["B12-B24"],["B25-B37"]],[S.Unknown]:[[]]},
    [y.MiniMaxH3]:{[S.lora]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"],["B30-B39"],["B40-B49"]],[S.lycoris]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"],["B30-B39"],["B40-B49"]],[S.Unknown]:[[]]},
    [y.Wan14B]:{[S.lora]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"],["B30-B39"]],[S.lycoris]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"],["B30-B39"]],[S.Unknown]:[[]]},
    [y.Wan5B]:{[S.lora]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"]],[S.lycoris]:[["BASE","B00-B09"],["B10-B19"],["B20-B29"]],[S.Unknown]:[[]]},
    [y.HunyuanVideo]:{[S.lora]:[["BASE","D00-D09"],["D10-D19"],["S00-S19"],["S20-S39"]],[S.lycoris]:[["BASE","D00-D09"],["D10-D19"],["S00-S19"],["S20-S39"]],[S.Unknown]:[[]]},
    [y.LTXV]:{[S.lora]:[["BASE","B00-B13"],["B14-B27"]],[S.lycoris]:[["BASE","B00-B13"],["B14-B27"]],[S.Unknown]:[[]]},
    [y.Unknown]:{[S.lora]:[[]],[S.lycoris]:[[]],[S.Unknown]:[[]]}
};

function at(){let e=/((BASE|MID|M00|CLIP|T5|(IN|OUT|D|S|B)[0-9]{1,2}(-(IN|OUT|D|S|B)[0-9]{1,2})?) *(, *|$))+/;for(let t of Object.values(K))if(t!==y.Unknown){for(let o of Object.values(J))if(o!==S.Unknown)try{let r=opts[`weight_helper_LBW_${t}_${o}_block_points`];if(r&&(r=r.replace("MID","M00"),e.exec(r))){let n=r.split(",").map(a=>a.trim().replace(/\d+/g,s=>s.length===1?`0${s}`:s));st[t][o]=[n]}}catch(r){console.warn(`${t}_${o} block definition format is invalid.`,r)}}for(let t of[m.TENC,m.UNET,m.LBW])ye[t].min=+opts[`weight_helper_${t}_min`],ye[t].max=+opts[`weight_helper_${t}_max`],ye[t].step=+opts[`weight_helper_${t}_step`]}function T(e){return ye[e]}function we(e){return e in ne?ne[e]:ne[y.Unknown]}function Q(e,t){let o=V(e,t);return ne[e||y.Unknown].filter((r,n)=>o[n]===1)}function V(e,t){return rt[e||y.Unknown][t||S.Unknown]}function N(e,t){return st[e||y.Unknown][t||S.Unknown]}function it(e,t){return nt[e||y.Unknown][t||S.Unknown]}var A={},E={};function O(e){return A[e]??[]}function ee(e,t){t={loraParams:t.loraParams,selectedLoraBlockType:t.selectedLoraBlockType,selectedModelType:t.selectedModelType},e in A?(A[e]=A[e].filter(o=>o.loraParams!==t.loraParams),A[e].push(t)):A[e]=[t]}function lt(e){if(e in A){let t=E[e];A[e]=A[e].filter(o=>t&&t.has(o.loraParams))}}function ct(e,t){e in E?E[e].add(t):E[e]=new Set([t])}function gt(e,t){e in E&&E[e].delete(t)}function U(e,t){return e in E?E[e].has(t):!1}function dt(){localStorage.setItem("wh://histories",JSON.stringify(A));let e={};for(let t in E)e[t]=Array.from(E[t]);localStorage.setItem("wh://locks",JSON.stringify(e))}function pt(){let e=localStorage.getItem("wh://histories");e&&(A=JSON.parse(e));let t=localStorage.getItem("wh://locks");if(t){let o=JSON.parse(t);for(let r in o)E[r]=new Set(o[r])}}function G(e,t,o,r){let n=new Set(Q(e,t)),a=Object.entries(r).filter(([l])=>n.has(l)).map(l=>l[1].value).join(","),s=Object.entries(o).find(([,l])=>l===a);return s?s[0]:""}function Te(e){let t,o=typeof window.TAC_CFG<"u"&&window.TAC_CFG,r,n=typeof window.pilotIsActive<"u"&&window.pilotIsActive;try{o&&(t=window.TAC_CFG.activeIn.global,window.TAC_CFG.activeIn.global=!1),n&&(r=window.pilotIsActive,window.pilotIsActive=!1),e()}finally{o&&(window.TAC_CFG.activeIn.global=t),n&&(window.pilotIsActive=r)}}var ht={},ut={};function ft(e){return ht[e]}function mt(e,t){ht[e]={metadataState:t.metadataState,selectedLoraBlockType:t.weightState.selectedLoraBlockType,selectedModelType:t.weightState.selectedModelType,usingBlocks:t.usingBlocks}}function St(e){return ut[e]}function bt(e,t){ut[e]=t}var yt,wt,Tt,Mt,kt,xt={},vt=0;function se(){return yt}function Lt(e){yt=e}function ae(){return wt}function Ct(e){wt=e}function He(){return Tt}function $t(e){Tt=e}function Re(){return Mt}function Me(e){Mt=e}function _t(){return kt}function Bt(e){kt=e}function ke(){return vt||0}function At(e){vt=+gradioApp().querySelector(`div:is([id^='tab_${e}'][class*='tabitem'])`).querySelector('div:is([id$="_steps"]) input[type=number]').value}function $(e,t){return xt[e||y.Unknown][t||S.Unknown]}function Et(e){let n=(gradioApp().querySelector(`div:is([id^='tab_${e}'][class*='tabitem'])`).querySelector("#lbw_ratiospreset textarea").value??"").split(`
