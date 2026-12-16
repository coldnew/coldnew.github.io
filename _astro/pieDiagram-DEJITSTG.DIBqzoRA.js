import{Ct as e,Gt as t,Ht as n,Jt as r,Kt as i,L as a,M as o,St as s,Wt as c,Yt as l,an as u,at as d,bn as f,cn as p,ct as m,on as h,xn as g,zt as _}from"./mermaid.core.BSOEQjqV.js";import{t as v}from"./chunk-4BX2VUAB.DT1utVOv.js";import{t as y}from"./ordinal.BAxfPAgN.js";import{t as b}from"./arc.mWTO3NCl.js";import{t as x}from"./mermaid-parser.core.Bd_ur8KP.js";function S(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function C(e){return e}function w(){var t=C,n=S,r=null,i=e(0),a=e(s),o=e(0);function c(e){var c,l=(e=m(e)).length,u,d,f=0,p=Array(l),h=Array(l),g=+i.apply(this,arguments),_=Math.min(s,Math.max(-s,a.apply(this,arguments)-g)),v,y=Math.min(Math.abs(_)/l,o.apply(this,arguments)),b=y*(_<0?-1:1),x;for(c=0;c<l;++c)(x=h[p[c]=c]=+t(e[c],c,e))>0&&(f+=x);for(n==null?r!=null&&p.sort(function(t,n){return r(e[t],e[n])}):p.sort(function(e,t){return n(h[e],h[t])}),c=0,d=f?(_-l*b)/f:0;c<l;++c,g=v)u=p[c],x=h[u],v=g+(x>0?x*d:0)+b,h[u]={data:e[u],index:c,value:x,startAngle:g,endAngle:v,padAngle:y};return h}return c.value=function(n){return arguments.length?(t=typeof n==`function`?n:e(+n),c):t},c.sortValues=function(e){return arguments.length?(n=e,r=null,c):n},c.sort=function(e){return arguments.length?(r=e,n=null,c):r},c.startAngle=function(t){return arguments.length?(i=typeof t==`function`?t:e(+t),c):i},c.endAngle=function(t){return arguments.length?(a=typeof t==`function`?t:e(+t),c):a},c.padAngle=function(t){return arguments.length?(o=typeof t==`function`?t:e(+t),c):o},c}var T=c.pie,E={sections:new Map,showData:!1,config:T},D=E.sections,O=E.showData,k=structuredClone(T),A={getConfig:f(()=>structuredClone(k),`getConfig`),clear:f(()=>{D=new Map,O=E.showData,_()},`clear`),setDiagramTitle:p,getDiagramTitle:l,setAccTitle:h,getAccTitle:i,setAccDescription:u,getAccDescription:t,addSection:f(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);D.has(e)||(D.set(e,t),g.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:f(()=>D,`getSections`),setShowData:f(e=>{O=e},`setShowData`),getShowData:f(()=>O,`getShowData`)},j=f((e,t)=>{v(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),M={parse:f(async e=>{let t=await x(`pie`,e);g.debug(t),j(t,A)},`parse`)},N=f(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),P=f(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return w().value(e=>e.value).sort(null)(n)},`createPieArcs`),F={parser:M,db:A,renderer:{draw:f((e,t,i,s)=>{g.debug(`rendering pie chart
`+e);let c=s.db,l=r(),u=o(c.getConfig(),l.pie),f=d(t),p=f.append(`g`);p.attr(`transform`,`translate(225,225)`);let{themeVariables:m}=l,[h]=a(m.pieOuterStrokeWidth);h??=2;let _=u.textPosition,v=b().innerRadius(0).outerRadius(185),x=b().innerRadius(185*_).outerRadius(185*_);p.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+h/2).attr(`class`,`pieOuterCircle`);let S=c.getSections(),C=P(S),w=[m.pie1,m.pie2,m.pie3,m.pie4,m.pie5,m.pie6,m.pie7,m.pie8,m.pie9,m.pie10,m.pie11,m.pie12],T=0;S.forEach(e=>{T+=e});let E=C.filter(e=>(e.data.value/T*100).toFixed(0)!==`0`),D=y(w).domain([...S.keys()]);p.selectAll(`mySlices`).data(E).enter().append(`path`).attr(`d`,v).attr(`fill`,e=>D(e.data.label)).attr(`class`,`pieCircle`),p.selectAll(`mySlices`).data(E).enter().append(`text`).text(e=>(e.data.value/T*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+x.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let O=p.append(`text`).text(c.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),k=[...S.entries()].map(([e,t])=>({label:e,value:t})),A=p.selectAll(`.legend`).data(k).enter().append(`g`).attr(`class`,`legend`).attr(`transform`,(e,t)=>{let n=22*k.length/2;return`translate(216,`+(t*22-n)+`)`});A.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>D(e.label)).style(`stroke`,e=>D(e.label)),A.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>c.getShowData()?`${e.label} [${e.value}]`:e.label);let j=512+Math.max(...A.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),M=O.node()?.getBoundingClientRect().width??0,N=225-M/2,F=225+M/2,I=Math.min(0,N),L=Math.max(j,F)-I;f.attr(`viewBox`,`${I} 0 ${L} 450`),n(f,450,L,u.useMaxWidth)},`draw`)},styles:N};export{F as diagram};