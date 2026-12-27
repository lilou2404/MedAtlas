/*
 * Canvas 2D fallback for devices without WebGL2. The camera, selection and
 * meshes are shared with the full atlas. Only the displayed mesh resolution
 * is lowered, using vertex clustering of the original Écorché triangles.
 * No synthetic anatomical geometry is substituted.
 */
export function simplifyMesh(THREE, mesh, fraction = .075) {
  const pos = mesh.geometry.attributes.position, index = mesh.geometry.index;
  const count = index ? index.count : pos.count;
  const source = new Float32Array(pos.count * 3);
  const min = new THREE.Vector3(Infinity, Infinity, Infinity), max = new THREE.Vector3(-Infinity,-Infinity,-Infinity);
  const v = new THREE.Vector3();
  for(let i=0;i<pos.count;i++){
    v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
    source[i*3]=v.x; source[i*3+1]=v.y; source[i*3+2]=v.z;
    min.min(v); max.max(v);
  }
  const span=max.clone().sub(min), triangles=count/3;
  const target=Math.max(24,Math.ceil(triangles*fraction));
  let resolution=Math.max(3,Math.min(fraction>.1?72:48,Math.round(Math.sqrt(target/3))+2));
  function cluster(r){
    const map=new Map(), keys=new Uint32Array(pos.count), bins=[];
    for(let i=0;i<pos.count;i++){
      const x=source[i*3],y=source[i*3+1],z=source[i*3+2];
      const qx=Math.min(r-1,Math.floor((x-min.x)/Math.max(span.x,1e-8)*r));
      const qy=Math.min(r-1,Math.floor((y-min.y)/Math.max(span.y,1e-8)*r));
      const qz=Math.min(r-1,Math.floor((z-min.z)/Math.max(span.z,1e-8)*r));
      const k=qx+r*(qy+r*qz);
      let j=map.get(k);
      if(j===undefined){j=bins.length;map.set(k,j);bins.push([0,0,0,0]);}
      const b=bins[j];b[0]+=x;b[1]+=y;b[2]+=z;b[3]++;keys[i]=j;
    }
    const p=new Float32Array(bins.length*3);
    bins.forEach((b,j)=>{p[j*3]=b[0]/b[3];p[j*3+1]=b[1]/b[3];p[j*3+2]=b[2]/b[3]});
    const faces=[],seen=new Set();
    for(let i=0;i+2<count;i+=3){
      const a=keys[index?index.getX(i):i],b=keys[index?index.getX(i+1):i+1],c=keys[index?index.getX(i+2):i+2];
      if(a===b||b===c||a===c)continue;
      const lo=Math.min(a,b,c),hi=Math.max(a,b,c),mid=a+b+c-lo-hi,key=lo+':'+mid+':'+hi;
      if(seen.has(key))continue;seen.add(key);faces.push(a,b,c);
    }
    return {p,faces};
  }
  let simplified=cluster(resolution);
  while(simplified.faces.length/3>target*1.35 && resolution>3){
    resolution=Math.max(3,Math.floor(resolution*.78));simplified=cluster(resolution);
  }
  // Tiny or nearly flat parts are kept whole when clustering would erase them.
  if(!simplified.faces.length){
    const faces=[];for(let i=0;i<count;i++)faces.push(index?index.getX(i):i);
    simplified={p:source,faces};
  }
  const {p,faces}=simplified, normals=new Float32Array(faces.length);
  for(let i=0;i<faces.length;i+=3){
    const a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3;
    const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2];
    const vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx, l=Math.hypot(x,y,z)||1;
    normals[i]=x/l;normals[i+1]=y/l;normals[i+2]=z/l;
  }
  return {p,faces:Uint32Array.from(faces),normals,projected:new Float32Array(p.length)};
}
export class SoftwareRenderer{
  constructor(THREE,canvas=document.createElement('canvas')){
    this.THREE=THREE;this.domElement=canvas;this.ctx=canvas.getContext('2d',{alpha:true});
    if(!this.ctx)throw new Error('Canvas 2D indisponible');
    this.meshes=new WeakMap();this.vp=new THREE.Matrix4();this.color=new THREE.Color();this.fallbackColor=new THREE.Color(0xe4cfab);
    this.width=1;this.height=1;
  }
  setClearColor(){}
  setPixelRatio(){}
  setSize(w,h){ // Bound fill cost on high-DPI phones; CSS stretches the image.
    const scale=Math.min(1,900/Math.max(w,h));
    const W=Math.max(1,Math.round(w*scale)),H=Math.max(1,Math.round(h*scale));
    if(W!==this.width||H!==this.height){this.width=W;this.height=H;this.domElement.width=W;this.domElement.height=H;}
  }
  render(scene,camera){
    const T=this.THREE,ctx=this.ctx,w=this.width,h=this.height,hw=w/2,hh=h/2;
    camera.updateMatrixWorld();scene.updateMatrixWorld(true);
    this.vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const m=this.vp.elements,draw=[];
    scene.traverseVisible(mesh=>{
      if(!mesh.isMesh||!mesh.geometry?.attributes.position)return;
      let d=this.meshes.get(mesh);
      if(!d){const layer=mesh.userData?.entry?.layer;const frac=(layer==='nervous'||layer==='vascular')?.19:.075;d=simplifyMesh(T,mesh,frac);this.meshes.set(mesh,d);}
      const {p,faces,normals,projected:s}=d;
      for(let i=0;i<p.length;i+=3){
        const x=p[i],y=p[i+1],z=p[i+2], cw=m[3]*x+m[7]*y+m[11]*z+m[15];
        if(cw<1e-6){s[i]=s[i+1]=NaN;s[i+2]=2;continue;}
        s[i]=(m[0]*x+m[4]*y+m[8]*z+m[12])/cw*hw+hw;
        s[i+1]=hh-(m[1]*x+m[5]*y+m[9]*z+m[13])/cw*hh;
        s[i+2]=(m[2]*x+m[6]*y+m[10]*z+m[14])/cw;
      }
      const material=Array.isArray(mesh.material)?mesh.material[0]:mesh.material;
      const color=material?.color||this.fallbackColor;
      const palette=[];
      for(let j=0;j<=12;j++){
        this.color.copy(color).multiplyScalar(.30+.78*j/12);
        palette.push('#'+this.color.getHexString(T.SRGBColorSpace));
      }
      for(let i=0;i<faces.length;i+=3){
        const a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3;
        const ax=s[a],ay=s[a+1],bx=s[b],by=s[b+1],cx=s[c],cy=s[c+1];
        if(!Number.isFinite(ax+ay+bx+by+cx+cy))continue;
        if(Math.max(ax,bx,cx)<0||Math.min(ax,bx,cx)>w||Math.max(ay,by,cy)<0||Math.min(ay,by,cy)>h)continue;
        const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
        if(Math.abs(area)<.06)continue;
        const depth=(s[a+2]+s[b+2]+s[c+2])/3;if(depth>1||depth< -1)continue;
        // Two-sided shading is intentional in the reduced-resolution view.
        const shade=Math.abs(normals[i]*.36+normals[i+1]*.70+normals[i+2]*.61);
        draw.push([depth,ax,ay,bx,by,cx,cy,palette[Math.min(12,Math.round(shade*12))]]);
      }
    });
    draw.sort((a,b)=>b[0]-a[0]);ctx.clearRect(0,0,w,h);
    for(const f of draw){
      ctx.fillStyle=f[7];ctx.beginPath();ctx.moveTo(f[1],f[2]);ctx.lineTo(f[3],f[4]);ctx.lineTo(f[5],f[6]);ctx.closePath();ctx.fill();
    }
  }
}
