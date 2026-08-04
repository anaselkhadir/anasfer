"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[221],{1221:(e,r,t)=>{t.r(r),t.d(r,{default:()=>y});var o=t(5155),s=t(2115),i=t(9037),a=t(258),u=t(8945),n=t(5339);let v={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},l={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},c=s.forwardRef(({scale:e=10,frames:r=1/0,opacity:t=1,width:o=1,height:a=1,blur:c=1,near:f=0,far:d=10,resolution:m=512,smooth:g=!0,color:x="#000000",depthWrite:p=!1,renderOrder:h,...y},D)=>{let b,U,j=s.useRef(null),M=(0,i.C)(e=>e.scene),w=(0,i.C)(e=>e.gl),k=s.useRef(null);o*=Array.isArray(e)?e[0]:e||1,a*=Array.isArray(e)?e[1]:e||1;let[E,R,C,S,_,P,I]=s.useMemo(()=>{let e=new n.nWS(m,m),r=new n.nWS(m,m);r.texture.generateMipmaps=e.texture.generateMipmaps=!1;let t=new n.bdM(o,a).rotateX(Math.PI/2),s=new n.eaF(t),i=new n.CSG;i.depthTest=i.depthWrite=!1,i.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new n.Q1f(x)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let u=new n.BKk(v),c=new n.BKk(l);return c.depthTest=u.depthTest=!1,[e,t,i,s,u,c,r]},[m,o,a,e,x]),T=e=>{S.visible=!0,S.material=_,_.uniforms.tDiffuse.value=E.texture,_.uniforms.h.value=e/256,w.setRenderTarget(I),w.render(S,k.current),S.material=P,P.uniforms.tDiffuse.value=I.texture,P.uniforms.v.value=e/256,w.setRenderTarget(E),w.render(S,k.current),S.visible=!1},A=0;return(0,i.D)(()=>{k.current&&(r===1/0||A<r)&&(A++,b=M.background,U=M.overrideMaterial,j.current.visible=!1,M.background=null,M.overrideMaterial=C,w.setRenderTarget(E),w.render(M,k.current),T(c),g&&T(.4*c),w.setRenderTarget(null),j.current.visible=!0,M.overrideMaterial=U,M.background=b)}),s.useImperativeHandle(D,()=>j.current,[]),s.createElement("group",(0,u.A)({"rotation-x":Math.PI/2},y,{ref:j}),s.createElement("mesh",{renderOrder:h,geometry:R,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},s.createElement("meshBasicMaterial",{transparent:!0,map:E.texture,opacity:t,depthWrite:p})),s.createElement("orthographicCamera",{ref:k,args:[-o/2,o/2,a/2,-a/2,f,d]}))});var f=t(950),d=t(5661),m=t(8789);let g=e=>{let r=Math.hypot(...e)||1;return[e[0]/r,e[1]/r,e[2]/r]},x=[function(){let e=[];return[-1,1].forEach(r=>{[-1,1].forEach(t=>e.push({geo:"box",args:[.12,1.5,.12],pos:[1.05*t,-.35,.6*r],dir:g([t,.1,.4*r])})),[-1,1].forEach(t=>e.push({geo:"box",args:[1.2,.12,.12],pos:[.53*t,.58,.6*r],rot:[0,0,-(.3*t)],dir:g([.5*t,1,.4*r])})),e.push({geo:"box",args:[.3,.28,.05],pos:[0,.78,.6*r],dir:[0,1,.5*r],mat:"oxide"})}),e.push({geo:"box",args:[.1,.14,1.5],pos:[0,.92,0],dir:[0,1,0],mat:"dark"}),e},function(){let e=[{geo:"box",args:[.08,2.6,.16],pos:[0,0,-.45],rot:[0,0,-.95],dir:[0,0,-1]},{geo:"box",args:[.08,2.6,.16],pos:[0,0,.45],rot:[0,0,-.95],dir:[0,0,1]}];for(let r=0;r<7;r++){let t=r/6;e.push({geo:"box",args:[.42,.05,.86],pos:[-.95+1.9*t,-.72+1.44*t,0],dir:g([0,1,r%2?.4:-.4]),mat:"dark"})}for(let r=0;r<3;r++){let t=r/2;e.push({geo:"cyl",args:[.022,.022,.5,8],pos:[-.95+1.9*t,-.45+1.44*t,-.42],dir:[0,1,-.3]})}return e.push({geo:"cyl",args:[.03,.03,2.4,8],pos:[0,.27,-.42],rot:[0,0,-.95],dir:[0,1,-.5],mat:"oxide"}),e},function(){let e=[{geo:"box",args:[2.4,.09,.09],pos:[0,.85,0],dir:[0,1,0]},{geo:"box",args:[2.4,.09,.09],pos:[0,-.85,0],dir:[0,-1,0]},{geo:"box",args:[.09,1.8,.09],pos:[-1.16,0,0],dir:[-1,0,0]},{geo:"box",args:[.09,1.8,.09],pos:[1.16,0,0],dir:[1,0,0]},{geo:"box",args:[.14,.3,.12],pos:[-1.28,.5,0],dir:[-1,.4,0],mat:"oxide"},{geo:"box",args:[.14,.3,.12],pos:[-1.28,-.5,0],dir:[-1,-.4,0],mat:"oxide"}];for(let r=0;r<6;r++){let t=-.85+.34*r;e.push({geo:"cyl",args:[.035,.035,1.62,10],pos:[t,0,0],dir:g([0,r%2?.6:-.6,r%2?.5:-.5]),mat:"dark"})}return e},function(){let e=[];[-1,1].forEach(r=>[-1,1].forEach(t=>e.push({geo:"box",args:[.1,1.5,.1],pos:[1.05*r,-.35,.65*t],dir:g([r,-.4,t])}))),[-1,1].forEach(r=>e.push({geo:"box",args:[2.5,.12,.08],pos:[0,.45,.65*r],dir:[0,.7,r],mat:"dark"}));for(let r=0;r<7;r++)e.push({geo:"box",args:[.07,.16,1.7],pos:[-1.05+.35*r,.62,0],rot:[0,0,.5],dir:g([0,1,r%2?.35:-.35]),mat:3===r?"oxide":"steel"});return e},function(){let e=[];return[-.6,.6].forEach(r=>{e.push({geo:"box",args:[2.6,.08,.08],pos:[0,-.45,r],dir:[0,-1,r],mat:"dark"}),e.push({geo:"box",args:[1.45,.08,.08],pos:[-.65,-.06,r],rot:[0,0,.52],dir:[-.6,1,r]}),e.push({geo:"box",args:[1.45,.08,.08],pos:[.65,-.06,r],rot:[0,0,-.52],dir:[.6,1,r]}),[-.75,0,.75].forEach((t,o)=>e.push({geo:"cyl",args:[.025,.025,1===o?.75:.45,8],pos:[t,1===o?-.08:-.25,r],dir:[.4*t,1,r],mat:"dark"}))}),[-.9,0,.9].forEach(r=>e.push({geo:"box",args:[.09,.12,1.6],pos:[r,0===r?.38:.1,0],dir:[.3*r,1,0],mat:0===r?"oxide":"steel"})),e}];function p(e){let{parts:r,index:t,activeRef:a,explodeRef:u,mats:n}=e,v=(0,s.useRef)(null),l=(0,s.useRef)([]),c=(0,s.useRef)(0);return(0,i.D)((e,o)=>{let s=v.current;if(!s)return;let i=a.current===t;if(m.cz.damp3(s.scale,i?[1,1,1]:[.001,.001,.001],.22,o),s.visible=s.scale.x>.01,!s.visible)return;s.rotation.y+=.35*o,m.cz.damp(c,"current",i?u.current:0,.28,o);let n=c.current;for(let e=0;e<r.length;e++){let t=l.current[e];if(!t)continue;let o=r[e];t.position.set(o.pos[0]+o.dir[0]*n*.75,o.pos[1]+o.dir[1]*n*.75,o.pos[2]+o.dir[2]*n*.75)}}),(0,o.jsx)("group",{ref:v,scale:.001,children:r.map((e,r)=>{var t,s;return(0,o.jsx)("group",{ref:e=>{l.current[r]=e},position:e.pos,rotation:null!=(t=e.rot)?t:[0,0,0],children:(0,o.jsx)("mesh",{material:n[null!=(s=e.mat)?s:"steel"],children:"box"===e.geo?(0,o.jsx)("boxGeometry",{args:e.args}):(0,o.jsx)("cylinderGeometry",{args:e.args})})},r)})})}function h(e){let{activeRef:r,explodeRef:t}=e,i=(0,s.useMemo)(()=>({steel:new n._4j({color:"#b3b9c2",metalness:.85,roughness:.32}),dark:new n._4j({color:"#4b5058",metalness:.8,roughness:.45}),oxide:new n._4j({color:"#b8410e",metalness:.35,roughness:.55})}),[]),a=(0,s.useMemo)(()=>x.map(e=>e()),[]);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("ambientLight",{intensity:.55}),(0,o.jsx)("hemisphereLight",{intensity:.5,color:"#b9c2d0",groundColor:"#1a1a1e"}),(0,o.jsx)("directionalLight",{position:[4,6,3],intensity:2.6,color:"#e8ecf4"}),(0,o.jsx)("pointLight",{position:[-5,1,-2],intensity:16,color:"#ff4d00",distance:20,decay:2}),a.map((e,s)=>(0,o.jsx)(p,{parts:e,index:s,activeRef:r,explodeRef:t,mats:i},s)),(0,o.jsx)(c,{position:[0,-1.35,0],opacity:.55,scale:8,blur:2.4,far:3,resolution:512,color:"#000000"}),(0,o.jsxs)(f.OH,{resolution:128,frames:1,children:[(0,o.jsx)(d.O,{intensity:2.8,position:[0,5,0],"rotation-x":Math.PI/2,scale:[8,2,1],color:"#dde3ec"}),(0,o.jsx)(d.O,{intensity:1.6,position:[-4,2,4],"rotation-y":Math.PI/3,scale:[5,1.4,1],color:"#bcc4d0"}),(0,o.jsx)(d.O,{intensity:1,position:[5,1,-3],"rotation-y":-Math.PI/3,scale:[4,1,1],color:"#ff6a2a"})]})]})}function y(e){let{activeRef:r,explodeRef:t}=e;return(0,o.jsx)(a.Hl,{dpr:[1,1.6],camera:{fov:34,position:[0,.4,5.4]},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:(0,o.jsx)(h,{activeRef:r,explodeRef:t})})}}}]);