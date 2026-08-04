"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[162],{8162:(e,o,i)=>{i.r(o),i.d(o,{default:()=>v});var t=i(5155),n=i(2115),r=i(9037),s=i(258),a=i(8945),l=i(5339);let c=parseInt(l.sPf.replace(/\D+/g,"")),d=function(e,o,i,t){var n;return(n=class extends l.BKk{constructor(t){for(let n in super({vertexShader:o,fragmentShader:i,...t}),e)this.uniforms[n]=new l.nc$(e[n]),Object.defineProperty(this,n,{get(){return this.uniforms[n].value},set(e){this.uniforms[n].value=e}});this.uniforms=l.LlO.clone(this.uniforms)}}).key=l.cj9.generateUUID(),n}({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new l.Q1f,sectionColor:new l.Q1f,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new l.Pq0,worldPlanePosition:new l.Pq0},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${c>=154?"colorspace_fragment":"encodings_fragment"}>
    }
  `),f=n.forwardRef(({args:e,cellColor:o="#000000",sectionColor:i="#2080ff",cellSize:t=.5,sectionSize:s=1,followCamera:c=!1,infiniteGrid:f=!1,fadeDistance:m=100,fadeStrength:u=1,fadeFrom:h=1,cellThickness:g=.5,sectionThickness:p=1,side:w=l.hsX,...P},x)=>{(0,r.e)({GridMaterial:d});let v=n.useRef(null);n.useImperativeHandle(x,()=>v.current,[]);let j=new l.Zcv,y=new l.Pq0(0,1,0),b=new l.Pq0(0,0,0);return(0,r.D)(e=>{j.setFromNormalAndCoplanarPoint(y,b).applyMatrix4(v.current.matrixWorld);let o=v.current.material,i=o.uniforms.worldCamProjPosition,t=o.uniforms.worldPlanePosition;j.projectPoint(e.camera.position,i.value),t.value.set(0,0,0).applyMatrix4(v.current.matrixWorld)}),n.createElement("mesh",(0,a.A)({ref:v,frustumCulled:!1},P),n.createElement("gridMaterial",(0,a.A)({transparent:!0,"extensions-derivatives":!0,side:w},{cellSize:t,sectionSize:s,cellColor:o,sectionColor:i,cellThickness:g,sectionThickness:p},{fadeDistance:m,fadeStrength:u,fadeFrom:h,infiniteGrid:f,followCamera:c})),n.createElement("planeGeometry",{args:e}))});var m=i(950),u=i(5661),h=i(8789),g=i(4902);function p(e){let{progressRef:o}=e,i=(0,n.useMemo)(()=>(0,g.k1)(),[]),s=(0,n.useMemo)(()=>{let e=new l._4j({color:"#aeb4bd",metalness:.88,roughness:.34}),o=new l._4j({color:"#565b64",metalness:.8,roughness:.46}),i=new l._4j({color:"#3a3e45",metalness:.82,roughness:.5});return{steel:e,dark:o,plate:i,bolt:new l._4j({color:"#d9dde3",metalness:.92,roughness:.22}),oxide:new l._4j({color:"#b8410e",metalness:.35,roughness:.55})}},[]),a=(0,n.useRef)([]),c=(0,n.useRef)([]);return(0,r.D)((e,t)=>{let n=o.current,r=(0,g.IO)(n);for(let e=0;e<i.length;e++){let o=i[e],t=a.current[e];if(!t)continue;let n=(0,g.x5)(o.cls,r.explode);if(t.position.set(o.position[0]+o.dir[0]*o.dist*n,o.position[1]+o.dir[1]*o.dist*n,o.position[2]+o.dir[2]*o.dist*n),"bolt"===o.cls){let o=c.current[e];o&&(o.rotation.y=n*Math.PI*6)}}let s=.035*Math.sin(.16*e.clock.elapsedTime),l=r.azimuth+s+.06*e.pointer.x,d=Math.sin(l)*r.radius,f=Math.cos(l)*r.radius,m=r.height+.5*e.pointer.y;h.cz.damp3(e.camera.position,[d,m,f],.28,t),e.camera.lookAt(0,r.lookY,0)}),(0,t.jsx)("group",{children:i.map((e,o)=>(0,t.jsx)("group",{ref:e=>{a.current[o]=e},position:e.position,rotation:e.rotation,children:(0,t.jsx)(w,{def:e,material:s[e.material],innerRef:e=>{c.current[o]=e}})},e.key))})}function w(e){let{def:o,material:i,innerRef:r}=e,s=(0,n.useMemo)(()=>{switch(o.kind){case"ibeam":var e;return function(e,o){let i=new l.ypk;i.moveTo(-.15,.21),i.lineTo(.15,.21),i.lineTo(.15,.15999999999999998),i.lineTo(.0175,.15999999999999998),i.lineTo(.0175,-.15999999999999998),i.lineTo(.15,-.15999999999999998),i.lineTo(.15,-.21),i.lineTo(-.15,-.21),i.lineTo(-.15,-.15999999999999998),i.lineTo(-.0175,-.15999999999999998),i.lineTo(-.0175,.15999999999999998),i.lineTo(-.15,.15999999999999998),i.closePath();let t=new l.QCA(i,{depth:e,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1});return t.translate(0,0,-e/2),"y"===o&&t.rotateX(-Math.PI/2),"x"===o&&t.rotateY(Math.PI/2),t}(o.size,null!=(e=o.axis)?e:"z");case"box":{let[e,i,t]=o.size;return new l.iNn(e,i,t)}case"rod":return new l.Ho_(.035,.035,o.size,10);case"bolt":return new l.Ho_(.055,.055,.09,6)}},[o]);return(0,t.jsx)("mesh",{ref:r,geometry:s,material:i,castShadow:!0,receiveShadow:!0})}function P(e){let{progressRef:o}=e,i=(0,n.useRef)(null);return(0,r.D)(()=>{let e=(0,g.IO)(o.current);i.current&&(i.current.intensity=14+60*e.mid)}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("ambientLight",{intensity:.32}),(0,t.jsx)("hemisphereLight",{intensity:.35,color:"#b9c2d0",groundColor:"#1a1a1e"}),(0,t.jsx)("directionalLight",{position:[7,11,5],intensity:3.2,castShadow:!0,"shadow-mapSize":[2048,2048],"shadow-camera-left":-14,"shadow-camera-right":14,"shadow-camera-top":14,"shadow-camera-bottom":-14,"shadow-camera-near":1,"shadow-camera-far":40,"shadow-bias":-4e-4,color:"#e8ecf4"}),(0,t.jsx)("directionalLight",{position:[-8,4,-6],intensity:.5,color:"#7d8aa0"}),(0,t.jsx)("pointLight",{ref:i,position:[-7.5,1.4,-3],color:"#ff4d00",distance:34,decay:2})]})}function x(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,0,0],receiveShadow:!0,children:[(0,t.jsx)("circleGeometry",{args:[60,48]}),(0,t.jsx)("meshStandardMaterial",{color:"#0e0e10",metalness:.1,roughness:.94})]}),(0,t.jsx)(f,{position:[0,.02,0],infiniteGrid:!0,cellSize:.6,sectionSize:3,cellThickness:.5,sectionThickness:1,cellColor:"#17171b",sectionColor:"#26262c",fadeDistance:32,fadeStrength:2.6})]})}function v(e){let{progressRef:o}=e;return(0,t.jsxs)(s.Hl,{shadows:!0,dpr:[1,1.75],camera:{fov:38,position:[8.6,3.1,11.1],near:.5,far:80},gl:{antialias:!0,powerPreference:"high-performance"},className:"!absolute inset-0",children:[(0,t.jsx)("color",{attach:"background",args:["#0b0b0c"]}),(0,t.jsx)("fog",{attach:"fog",args:["#0b0b0c",20,48]}),(0,t.jsx)(P,{progressRef:o}),(0,t.jsx)(p,{progressRef:o}),(0,t.jsx)(x,{}),(0,t.jsxs)(m.OH,{resolution:256,frames:1,children:[(0,t.jsx)(u.O,{intensity:3.2,position:[0,7,0],"rotation-x":Math.PI/2,scale:[13,2.4,1],color:"#dde3ec"}),(0,t.jsx)(u.O,{intensity:1.8,position:[-6,3,4],"rotation-y":Math.PI/3,scale:[6,1.6,1],color:"#bcc4d0"}),(0,t.jsx)(u.O,{intensity:1.4,position:[6,3.5,5],"rotation-y":-Math.PI/4,scale:[6,1.4,1],color:"#c8ccd4"}),(0,t.jsx)(u.O,{intensity:1.1,position:[7,2,-4],"rotation-y":-Math.PI/3,scale:[5,1.2,1],color:"#ff6a2a"})]})]})}}}]);