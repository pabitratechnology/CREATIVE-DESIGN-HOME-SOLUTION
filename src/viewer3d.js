import * as THREE from 'three';

// Imperative three.js scene: 4 sample buildings, orbit controls, day/dusk, wireframe.
export function initViewer(){

return (function(){
var st=document.getElementById('v3st');
if(false){st.innerHTML='<div style="padding:40px;text-align:center;color:#B7BFD1">3D viewer could not load. Please reload.</div>';return}
var T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,200),ren=new T.WebGLRenderer({antialias:true});
ren.shadowMap.enabled=true;ren.setPixelRatio(Math.min(devicePixelRatio,2));st.insertBefore(ren.domElement,st.firstChild);
var mats=[];function M(c,o){var m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8,metalness:.05},o||{}));mats.push(m);return m}
var wall=M(0xe8e2d6),dark=M(0x2a2d33,{roughness:.6}),wood=M(0x8a5a2b),gold=M(0xC59B5F,{metalness:.6,roughness:.4}),slab=M(0xcfc8ba),glass=M(0x7aa6c2,{roughness:.1,metalness:.5,emissive:0xffc77a,emissiveIntensity:.6}),grass=M(0x23301f),road=M(0x2b2c30),leaf=M(0x2f5d3a),trunk=M(0x4a3524);
function box(g,w,h,d,x,y,z,m){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
var all=new T.Group(),g0=new T.Group(),g1=new T.Group();all.add(g0,g1);scene.add(all);
box(all,44,.2,44,0,-.1,0,grass);box(all,5,.22,16,0,-.09,14,road);
box(g0,12,3.2,8,0,1.6,0,wall);box(g0,12.6,.25,8.6,0,3.32,0,slab);box(g0,12.6,.06,8.6,0,3.47,0,gold);
box(g0,3.6,2.4,.1,-3.4,1.5,4.02,glass);box(g0,1.3,2.5,.12,0,1.25,4.03,wood);box(g0,2.6,2.4,.1,4,1.5,4.02,glass);box(g0,.5,3.2,.2,2,1.6,4.05,dark);box(g0,.08,2.6,.1,-5.25,1.3,4.05,gold);box(g0,12,.15,.1,0,.08,4.2,slab);
box(g1,8,3.2,7,-2,4.95,-.2,wall);box(g1,8.6,.3,7.6,-2,6.7,-.2,slab);box(g1,8.6,.06,7.6,-2,6.88,-.2,gold);
box(g1,5.2,2.2,.1,-2,5,3.32,glass);box(g1,.3,3.2,.3,.9,4.95,3.5,dark);box(g1,.3,3.2,.3,-4.9,4.95,3.5,dark);
box(g1,2.6,1.1,.08,4.3,3.95,3.6,glass);box(g1,.06,1.1,3.2,5.9,3.95,2.2,glass);box(g1,.06,1.1,.06,5.9,3.95,3.7,gold);box(g1,3.4,.3,.1,-2,6.45,3.3,dark);
box(all,16,1.2,.2,-6,.6,10,wall);box(all,6,1.2,.2,13,.6,10,wall);box(all,.2,1.2,20,-14,.6,0,wall);box(all,.2,1.2,20,14,.6,0,wall);box(all,28,1.2,.2,0,.6,-10,wall);box(all,.5,1.6,.5,2.5,.8,10,dark);box(all,.5,1.6,.5,-2.5,.8,10,dark);
function tree(x,z,s){var t=new T.Mesh(new T.CylinderGeometry(.15*s,.2*s,2*s,8),trunk);t.position.set(x,s,z);t.castShadow=true;all.add(t);var l=new T.Mesh(new T.SphereGeometry(1.2*s,14,12),leaf);l.position.set(x,2.5*s,z);l.castShadow=true;all.add(l)}
tree(9,7,1.2);tree(-9.5,7.5,1);tree(-11,-4,1.4);
var bw=M(0xf2e6d0),cream=M(0xf0e9dc),terra=M(0xb5714d),tim=M(0x9a6a3a);
function grp(){var g=new T.Group();g.visible=false;scene.add(g);return g}
var dB=grp(),dU=grp(),cB=grp(),cU=grp(),bB=grp(),bU=grp(),i;
box(dB,14,3.2,8,0,1.6,0,cream);box(dB,14.6,.25,8.6,0,3.32,0,slab);box(dB,14.6,.06,8.6,0,3.47,0,gold);box(dB,2.8,2.2,.1,-4.6,1.5,4.02,glass);box(dB,2.8,2.2,.1,4.6,1.5,4.02,glass);box(dB,1.2,2.4,.12,-1.3,1.2,4.03,wood);box(dB,1.2,2.4,.12,1.3,1.2,4.03,wood);box(dB,.3,3.2,.3,0,1.6,4.1,dark);
box(dU,6.8,3.2,7,-3.6,4.95,-.2,terra);box(dU,6.8,3.2,6,3.6,4.95,.3,cream);box(dU,7.4,.3,7.6,-3.6,6.7,-.2,slab);box(dU,7.4,.3,6.6,3.6,6.7,.3,slab);box(dU,7.4,.06,7.6,-3.6,6.88,-.2,gold);box(dU,7.4,.06,6.6,3.6,6.88,.3,gold);box(dU,3.8,2,.1,-3.6,5,3.32,glass);box(dU,3.8,2,.1,3.6,5,3.32,glass);
for(i=0;i<6;i++)box(dU,.14,3.2,.3,-5.9+i*.46,4.95,3.45,tim);
box(cB,16,4,10,0,2,-1,dark);box(cB,13.4,3,.1,0,2,4.02,glass);box(cB,16.6,.3,2.2,0,4.1,4.9,gold);
box(cU,16.4,.3,10.4,0,4.15,-1,slab);
for(i=0;i<3;i++){var y=4.3+i*3.4;box(cU,16,3.2,10,0,y+1.6,-1,wall);box(cU,14.6,2.3,.1,0,y+1.7,4.02,glass);box(cU,16.4,.25,10.4,0,y+3.3,-1,slab);[-7.4,-3.7,0,3.7,7.4].forEach(function(x){box(cU,.3,3.2,.3,x,y+1.6,4.1,dark)})}
box(cU,16.6,.6,10.6,0,14.8,-1,gold);
box(bB,12.6,.3,8.6,0,.15,0,slab);box(bB,12,3,8,0,1.8,0,bw);box(bB,12,.2,2.2,0,.4,5.1,slab);
[-5,-1.7,1.7,5].forEach(function(x){box(bB,.35,2.7,.35,x,1.85,5.9,tim)});box(bB,12.4,.2,2.6,0,3.3,5.2,slab);
box(bB,2.2,1.6,.1,-4,1.8,4.02,glass);box(bB,2.2,1.6,.1,4,1.8,4.02,glass);box(bB,1.3,2.3,.12,0,1.4,4.03,wood);
var r1=box(bU,7,.25,9,-3,4.78,0,terra);r1.rotation.z=.42;var r2=box(bU,7,.25,9,3,4.78,0,terra);r2.rotation.z=-.42;
var sh=new T.Shape();sh.moveTo(-6,0);sh.lineTo(6,0);sh.lineTo(0,2.68);var gm=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:8,bevelEnabled:false}),bw);gm.position.set(0,3.3,-4);gm.castShadow=true;bU.add(gm);
var B=[{s:'Modern Villa',n:'Modern G+1 Vastu Villa',parts:[g0,g1],up:g1,lab:'First Floor',k:1,ty:3.2,sp:[['Plot Size','40 × 60 ft'],['Floors','Ground + First'],['Facing','East (Vastu aligned)'],['Style','Contemporary, flat roof, cantilever balcony'],['Materials','Stone-finish walls, wood door, dark panels, glass']]},
{s:'Twin Duplex',n:'Stepped Twin Duplex',parts:[dB,dU],up:dU,lab:'First Floor',k:1.1,ty:3.2,sp:[['Plot Size','60 × 50 ft'],['Floors','Ground + First (2 units)'],['Facing','North'],['Style','Stepped facade, timber fins'],['Materials','Cream plaster, terracotta panels, timber, glass']]},
{s:'Commercial',n:'Showroom &amp; Office Building'.replace('&amp;','&'),parts:[cB,cU],up:cU,lab:'Upper Floors',k:1.35,ty:6,sp:[['Plot Size','50 × 70 ft'],['Floors','Ground + 3'],['Facing','East'],['Style','Glass facade, gold signage band'],['Materials','Glass curtain wall, dark cladding, RCC frame']]},
{s:'Bungalow',n:'Sloped-Roof Bungalow',parts:[bB,bU],up:bU,lab:'Roof',k:1,ty:3,sp:[['Plot Size','50 × 80 ft'],['Floors','Single storey'],['Facing','East'],['Style','Sloped roof with front verandah'],['Materials','Plaster walls, terracotta roof, timber pillars']]}];
var cb=B[0],pk=document.getElementById('v3pick');
pk.innerHTML=B.map(function(b,j){return '<button class="btn b2" data-b="'+j+'">'+b.s+'</button>'}).join('');
pk.onclick=function(e){var j=e.target.dataset.b;if(j!=null)sel(+j)};
function sel(j){cb=B[j];B.forEach(function(b,k){b.parts.forEach(function(p){p.visible=k==j})});[].forEach.call(pk.children,function(c,k){c.classList.toggle('on',k==j)});document.getElementById('v3nm').textContent=cb.n;document.getElementById('v3sp').innerHTML=cb.sp.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('');document.getElementById('v3fl').textContent='Hide '+cb.lab;tg.y=cb.ty;rad=34*cb.k}
var amb=new T.AmbientLight(0xffffff,.4),sun=new T.DirectionalLight(0xffffff,.8);sun.position.set(12,20,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=24;sun.shadow.camera.bottom=-24;scene.add(amb,sun);
var dusk=true;function look(){var b=dusk?0x14161c:0x9fc3dd;scene.background=new T.Color(b);scene.fog=new T.Fog(b,50,110);amb.intensity=dusk?.28:.55;amb.color.set(dusk?0x8a9bc8:0xffffff);sun.intensity=dusk?.35:1;sun.color.set(dusk?0xffb070:0xffffff);glass.emissiveIntensity=dusk?.9:.05;grass.color.set(dusk?0x1c2619:0x3c5c33);document.getElementById('v3bd').textContent=dusk?'Dusk View':'Day View'}look();
var th=.7,ph=1.15,rad=34,tg=new T.Vector3(0,3.2,0),spin=true,drag=false,lx=0,vis=true;
function place(){ph=Math.max(.05,Math.min(1.5,ph));rad=Math.max(14,Math.min(60,rad));cam.position.set(tg.x+rad*Math.sin(ph)*Math.sin(th),tg.y+rad*Math.cos(ph),tg.z+rad*Math.sin(ph)*Math.cos(th));cam.lookAt(tg)}
var el=ren.domElement;
function onPointerDown(e){drag=true;lx=e.clientX;el.setPointerCapture(e.pointerId)}
function onPointerUp(){drag=false}
function onPointerMove(e){if(!drag)return;th-=(e.clientX-lx)*.008;lx=e.clientX;setSpin(false)}
el.addEventListener('pointerdown',onPointerDown);
el.addEventListener('pointerup',onPointerUp);
el.addEventListener('pointercancel',onPointerUp);
el.addEventListener('pointermove',onPointerMove);
function setSpin(v){spin=v;document.getElementById('v3spin').classList.toggle('on',v)}
var views={persp:[.7,1.15,34],front:[0,1.5,36],side:[1.57,1.5,36],top:[0,.05,38]};
var viewButtons=document.querySelectorAll('#view3d [data-v]');
var controlButtons=document.querySelectorAll('#view3d button');
viewButtons.forEach(function(b){b.onclick=function(){var v=views[b.dataset.v];th=v[0];ph=v[1];rad=v[2]*cb.k;setSpin(false)}});
document.getElementById('v3zi').onclick=function(){rad-=5};document.getElementById('v3zo').onclick=function(){rad+=5};
document.getElementById('v3day').onclick=function(){dusk=!dusk;look()};
var wf=false;document.getElementById('v3wire').onclick=function(e){wf=!wf;mats.forEach(function(m){m.wireframe=wf});e.target.classList.toggle('on',wf)};
document.getElementById('v3fl').onclick=function(e){cb.up.visible=!cb.up.visible;e.target.textContent=(cb.up.visible?'Hide ':'Show ')+cb.lab};
sel(0);
document.getElementById('v3spin').onclick=function(){setSpin(!spin)};
function size(){var w=st.clientWidth,h=st.clientHeight;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
window.addEventListener('resize',size);size();
var observer=window.IntersectionObserver?new IntersectionObserver(function(e){vis=e[0].isIntersecting}):null;
if(observer)observer.observe(st);
var animationFrame=0,disposed=false;
function loop(){if(disposed)return;animationFrame=requestAnimationFrame(loop);if(!vis)return;if(spin&&!drag)th+=.003;place();ren.render(scene,cam)}
loop();
return function cleanup(){
  disposed=true;
  cancelAnimationFrame(animationFrame);
  window.removeEventListener('resize',size);
  el.removeEventListener('pointerdown',onPointerDown);
  el.removeEventListener('pointerup',onPointerUp);
  el.removeEventListener('pointercancel',onPointerUp);
  el.removeEventListener('pointermove',onPointerMove);
  pk.onclick=null;
  viewButtons.forEach(function(button){button.onclick=null});
  controlButtons.forEach(function(button){button.onclick=null});
  if(observer)observer.disconnect();
  scene.traverse(function(object){if(object.geometry)object.geometry.dispose()});
  mats.forEach(function(material){material.dispose()});
  ren.dispose();
  if(ren.forceContextLoss)ren.forceContextLoss();
  el.remove();
};
})();

}
