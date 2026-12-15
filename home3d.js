// 3D scheme of an electric blasting network built from EG devices.
// Stylised models (not photos): ВИХОР, ЦЕРБЕР, ПЕТД-200 coil, СЕНСОР-2, КРАТОС ×3, ЕД ×3, СЕНСОР-1М.
// Stages: 1 lay the line, 2 test, 3 protect, 4 fire. window.EG3D.setStage(n) highlights a stage.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
{
const {BackSide,BoxGeometry,Mesh,MeshBasicMaterial,MeshStandardMaterial,PointLight,Scene,Vector3}=THREE;


const _tempNormal = new Vector3();

function getUv( faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength ) {

	const totArcLength = 2 * Math.PI * radius / 4;

	// length of the planes between the arcs on each axis
	const centerLength = Math.max( sideLength - 2 * radius, 0 );
	const halfArc = Math.PI / 4;

	// Get the vector projected onto the Y plane
	_tempNormal.copy( normal );
	_tempNormal[ projectionAxis ] = 0;
	_tempNormal.normalize();

	// total amount of UV space alloted to a single arc
	const arcUvRatio = 0.5 * totArcLength / ( totArcLength + centerLength );

	// the distance along one arc the point is at
	const arcAngleRatio = 1.0 - ( _tempNormal.angleTo( faceDirVector ) / halfArc );

	if ( Math.sign( _tempNormal[ uvAxis ] ) === 1 ) {

		return arcAngleRatio * arcUvRatio;

	} else {

		// total amount of UV space alloted to the plane between the arcs
		const lenUv = centerLength / ( totArcLength + centerLength );
		return lenUv + arcUvRatio + arcUvRatio * ( 1.0 - arcAngleRatio );

	}

}

class RoundedBoxGeometry extends BoxGeometry {

	constructor( width = 1, height = 1, depth = 1, segments = 2, radius = 0.1 ) {

		// ensure segments is odd so we have a plane connecting the rounded corners
		segments = segments * 2 + 1;

		// ensure radius isn't bigger than shortest side
		radius = Math.min( width / 2, height / 2, depth / 2, radius );

		super( 1, 1, 1, segments, segments, segments );

		// if we just have one segment we're the same as a regular box
		if ( segments === 1 ) return;

		const geometry2 = this.toNonIndexed();

		this.index = null;
		this.attributes.position = geometry2.attributes.position;
		this.attributes.normal = geometry2.attributes.normal;
		this.attributes.uv = geometry2.attributes.uv;

		//

		const position = new Vector3();
		const normal = new Vector3();

		const box = new Vector3( width, height, depth ).divideScalar( 2 ).subScalar( radius );

		const positions = this.attributes.position.array;
		const normals = this.attributes.normal.array;
		const uvs = this.attributes.uv.array;

		const faceTris = positions.length / 6;
		const faceDirVector = new Vector3();
		const halfSegmentSize = 0.5 / segments;

		for ( let i = 0, j = 0; i < positions.length; i += 3, j += 2 ) {

			position.fromArray( positions, i );
			normal.copy( position );
			normal.x -= Math.sign( normal.x ) * halfSegmentSize;
			normal.y -= Math.sign( normal.y ) * halfSegmentSize;
			normal.z -= Math.sign( normal.z ) * halfSegmentSize;
			normal.normalize();

			positions[ i + 0 ] = box.x * Math.sign( position.x ) + normal.x * radius;
			positions[ i + 1 ] = box.y * Math.sign( position.y ) + normal.y * radius;
			positions[ i + 2 ] = box.z * Math.sign( position.z ) + normal.z * radius;

			normals[ i + 0 ] = normal.x;
			normals[ i + 1 ] = normal.y;
			normals[ i + 2 ] = normal.z;

			const side = Math.floor( i / faceTris );

			switch ( side ) {

				case 0: // right

					// generate UVs along Z then Y
					faceDirVector.set( 1, 0, 0 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 1: // left

					// generate UVs along Z then Y
					faceDirVector.set( - 1, 0, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 2: // top

					// generate UVs along X then Z
					faceDirVector.set( 0, 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 3: // bottom

					// generate UVs along X then Z
					faceDirVector.set( 0, - 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 4: // front

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, 1 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

				case 5: // back

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, - 1 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

			}

		}

	}

}



/**
 * https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/three-components/EnvironmentScene.ts
 */



class RoomEnvironment extends Scene {

	constructor() {

		super();

		const geometry = new BoxGeometry();
		geometry.deleteAttribute( 'uv' );

		const roomMaterial = new MeshStandardMaterial( { side: BackSide } );
		const boxMaterial = new MeshStandardMaterial();

		const mainLight = new PointLight( 0xffffff, 900, 28, 2 );
		mainLight.position.set( 0.418, 16.199, 0.300 );
		this.add( mainLight );

		const room = new Mesh( geometry, roomMaterial );
		room.position.set( - 0.757, 13.219, 0.717 );
		room.scale.set( 31.713, 28.305, 28.591 );
		this.add( room );

		const box1 = new Mesh( geometry, boxMaterial );
		box1.position.set( - 10.906, 2.009, 1.846 );
		box1.rotation.set( 0, - 0.195, 0 );
		box1.scale.set( 2.328, 7.905, 4.651 );
		this.add( box1 );

		const box2 = new Mesh( geometry, boxMaterial );
		box2.position.set( - 5.607, - 0.754, - 0.758 );
		box2.rotation.set( 0, 0.994, 0 );
		box2.scale.set( 1.970, 1.534, 3.955 );
		this.add( box2 );

		const box3 = new Mesh( geometry, boxMaterial );
		box3.position.set( 6.167, 0.857, 7.803 );
		box3.rotation.set( 0, 0.561, 0 );
		box3.scale.set( 3.927, 6.285, 3.687 );
		this.add( box3 );

		const box4 = new Mesh( geometry, boxMaterial );
		box4.position.set( - 2.017, 0.018, 6.124 );
		box4.rotation.set( 0, 0.333, 0 );
		box4.scale.set( 2.002, 4.566, 2.064 );
		this.add( box4 );

		const box5 = new Mesh( geometry, boxMaterial );
		box5.position.set( 2.291, - 0.756, - 2.621 );
		box5.rotation.set( 0, - 0.286, 0 );
		box5.scale.set( 1.546, 1.552, 1.496 );
		this.add( box5 );

		const box6 = new Mesh( geometry, boxMaterial );
		box6.position.set( - 2.193, - 0.369, - 5.547 );
		box6.rotation.set( 0, 0.516, 0 );
		box6.scale.set( 3.875, 3.487, 2.986 );
		this.add( box6 );


		// -x right
		const light1 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light1.position.set( - 16.116, 14.37, 8.208 );
		light1.scale.set( 0.1, 2.428, 2.739 );
		this.add( light1 );

		// -x left
		const light2 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light2.position.set( - 16.109, 18.021, - 8.207 );
		light2.scale.set( 0.1, 2.425, 2.751 );
		this.add( light2 );

		// +x
		const light3 = new Mesh( geometry, createAreaLightMaterial( 17 ) );
		light3.position.set( 14.904, 12.198, - 1.832 );
		light3.scale.set( 0.15, 4.265, 6.331 );
		this.add( light3 );

		// +z
		const light4 = new Mesh( geometry, createAreaLightMaterial( 43 ) );
		light4.position.set( - 0.462, 8.89, 14.520 );
		light4.scale.set( 4.38, 5.441, 0.088 );
		this.add( light4 );

		// -z
		const light5 = new Mesh( geometry, createAreaLightMaterial( 20 ) );
		light5.position.set( 3.235, 11.486, - 12.541 );
		light5.scale.set( 2.5, 2.0, 0.1 );
		this.add( light5 );

		// +y
		const light6 = new Mesh( geometry, createAreaLightMaterial( 100 ) );
		light6.position.set( 0.0, 20.0, 0.0 );
		light6.scale.set( 1.0, 0.1, 1.0 );
		this.add( light6 );

	}

	dispose() {

		const resources = new Set();

		this.traverse( ( object ) => {

			if ( object.isMesh ) {

				resources.add( object.geometry );
				resources.add( object.material );

			}

		} );

		for ( const resource of resources ) {

			resource.dispose();

		}

	}

}

function createAreaLightMaterial( intensity ) {

	const material = new MeshBasicMaterial();
	material.color.setScalar( intensity );
	return material;

}





const box = window.EGH_ROOT.getElementById('diag');
const cv = box.querySelector('canvas');
const lbl = box.querySelector('.lbls');
const RED = new THREE.Color('#F3001B');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: false }); }
catch (e) { box.classList.add('no3d'); throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor('#0D0D0D');

const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#0D0D0D', 120, 230);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const cam = new THREE.PerspectiveCamera(28, 4, 1, 600);

/* light */
scene.add(new THREE.HemisphereLight('#c9ccd2', '#050505', 0.35));
const key = new THREE.DirectionalLight('#ffffff', 2.4);
key.position.set(-40, 80, 50); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -80, right: 80, top: 50, bottom: -50, near: 10, far: 220 });
key.shadow.radius = 6; key.shadow.bias = -0.0005;
scene.add(key);
const rim = new THREE.DirectionalLight('#dfe6ff', 1.2); rim.position.set(60, 30, -70); scene.add(rim);
const redGlow = new THREE.PointLight('#F3001B', 0, 60, 1.6); redGlow.position.set(0, 8, 0); scene.add(redGlow);

/* floor + grid */
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), new THREE.MeshStandardMaterial({ color: '#0f0f10', roughness: 0.92, metalness: 0.0, envMapIntensity: 0 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(300, 75, '#1f1f21', '#171718'); grid.position.y = 0.02; scene.add(grid);

/* materials */
const M = {
  body: () => new THREE.MeshStandardMaterial({ color: '#2B2D30', metalness: 0.75, roughness: 0.38 }),
  rubber: () => new THREE.MeshStandardMaterial({ color: '#141414', metalness: 0.0, roughness: 0.85 }),
  plastic: () => new THREE.MeshStandardMaterial({ color: '#1C1D1F', metalness: 0.1, roughness: 0.55 }),
  alu: () => new THREE.MeshStandardMaterial({ color: '#B9BCC2', metalness: 1, roughness: 0.28 }),
  brass: () => new THREE.MeshStandardMaterial({ color: '#C9A86A', metalness: 1, roughness: 0.3 }),
  cable: () => new THREE.MeshStandardMaterial({ color: '#2A2A2C', metalness: 0.2, roughness: 0.5, emissive: '#000' }),
  red: () => new THREE.MeshStandardMaterial({ color: '#C8001A', metalness: 0.2, roughness: 0.35, emissive: '#3a0006' }),
};
const groups = { 1: [], 2: [], 3: [], 4: [] };   // meshes to tint per stage
const cables = { 1: [], 2: [], 3: [], 4: [] };   // cable meshes per stage
const curves = { 1: [], 2: [], 3: [], 4: [] };   // curves for current pulses
const labels = [];

function add(mesh, stage, parent = scene) {
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
  if (stage) groups[stage].push(mesh);
  return mesh;
}
function rbox(w, h, d, r, mat, stage, parent) { return add(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat), stage, parent); }
function label(text, pos, stage, cls = '') {
  const el = document.createElement('span'); el.textContent = text; el.className = 'l ' + cls; el.dataset.s = stage; lbl.appendChild(el);
  labels.push({ el, pos: new THREE.Vector3(...pos), stage });
}
function cable(points, stage, r = 0.32, pulses = true) {
  const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.2);
  const m = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(40, points.length * 24), r, 10, false), M.cable());
  m.castShadow = true; scene.add(m); cables[stage].push(m);
  if (pulses) curves[stage].push(c);
  return c;
}

/* ВИХОР: upright, terminals down in a bumper */
const vx = new THREE.Group(); vx.position.set(-52, 0, -2); vx.rotation.y = 0.35; scene.add(vx);
rbox(7.4, 16.5, 3.8, 0.6, M.body(), 4, vx).position.y = 3.2 + 8.25;
rbox(1.4, 9, 4.4, 0.5, M.rubber(), 4, vx).position.set(-4.0, 13.6, 0);         // side pad
const btn = add(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.9, 24), M.red()), 4, vx);
btn.rotation.z = Math.PI / 2; btn.position.set(-4.9, 16.4, 0);
add(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.9, 24), M.rubber()), 4, vx).rotation.z = Math.PI / 2;
vx.children[vx.children.length - 1].position.set(-4.9, 13.9, 0);
rbox(7.8, 3.4, 4.4, 0.5, M.rubber(), 4, vx).position.y = 1.7;                    // bumper
const leds = [];
for (let i = 0; i < 4; i++) {
  const l = new THREE.Mesh(new THREE.CircleGeometry(0.32, 16), new THREE.MeshBasicMaterial({ color: '#3a3a3a' }));
  l.position.set(-1.6 + i * 1.05, 18.0, 1.92); vx.add(l); leds.push(l);
}
for (const x of [-1.2, 1.2]) add(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.2, 16), M.brass()), 4, vx).position.set(x, 1.4, 2.6);
label('ВИХОР', [-52, 23, -2], 4, 'big');

/* ЦЕРБЕР: flat switching box on the line */
const cb = rbox(6, 2.2, 4, 0.5, M.plastic(), 4); cb.position.set(-38, 1.1, 2);
rbox(1.4, 0.5, 1.4, 0.2, M.red(), 4).position.set(-36.6, 2.35, 2);
label('ЦЕРБЕР', [-38, 6, 2], 4);

/* ПЕТД-200 coil: drum on its side */
const coil = new THREE.Group(); coil.position.set(-20, 7.2, 0); coil.rotation.y = 0.25; scene.add(coil);
for (const z of [-2.9, 2.9]) {
  const f = add(new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.2, 0.5, 48), M.plastic()), 1, coil);
  f.rotation.x = Math.PI / 2; f.position.z = z;
}
const wind = add(new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 5.4, 48, 1, false), new THREE.MeshStandardMaterial({ color: '#232325', roughness: 0.4, metalness: 0.3 })), 1, coil);
wind.rotation.x = Math.PI / 2;
for (let i = 0; i < 9; i++) { // winding grooves
  const t = add(new THREE.Mesh(new THREE.TorusGeometry(5.62, 0.16, 8, 64), M.cable()), 1, coil); t.position.z = -2.4 + i * 0.6;
}
const hub = add(new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 6.6, 24), M.red()), 1, coil); hub.rotation.x = Math.PI / 2;
label('ПЕТД-200', [-20, 17.5, 0], 1, 'big');

/* СЕНСОР-2: upright meter with live display */
const s2 = new THREE.Group(); s2.position.set(4, 0, 12); s2.rotation.y = -0.25; scene.add(s2);
rbox(5.3, 10.5, 2.8, 0.7, M.plastic(), 2, s2).position.y = 5.25;
for (let i = 0; i < 4; i++) rbox(0.5, 1.2, 3.0, 0.2, M.rubber(), 2, s2).position.set(-2.75, 2.2 + i * 1.9, 0);
const dc = document.createElement('canvas'); dc.width = 256; dc.height = 96;
const dctx = dc.getContext('2d'); const dtex = new THREE.CanvasTexture(dc);
function drawDisp(on) {
  dctx.fillStyle = on ? '#0a0f10' : '#070707'; dctx.fillRect(0, 0, 256, 96);
  if (on) { dctx.fillStyle = '#e8f1f2'; dctx.font = 'bold 56px monospace'; dctx.textAlign = 'right'; dctx.fillText('4.82', 200, 68); dctx.font = 'bold 30px sans-serif'; dctx.fillText('Ω', 240, 68); }
  dtex.needsUpdate = true;
}
drawDisp(false);
const disp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3), new THREE.MeshBasicMaterial({ map: dtex, toneMapped: false }));
disp.position.set(0, 6.2, 1.42); s2.add(disp);
for (const x of [-1, 1]) add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.6, 16), M.rubber()), 2, s2).position.set(x, 11.2, 0);
label('СЕНСОР-2', [4, 15.5, 12], 2);

/* junction + branches */
const J = 20, KX = 34, EX = 50, ZS = [-13, 0, 13];
const kratos = [];
ZS.forEach((z, i) => {
  const k = new THREE.Group(); k.position.set(KX, 0, z); scene.add(k);
  rbox(2.4, 1.5, 4.2, 0.45, M.plastic(), 3, k).position.y = 0.75;
  const st = rbox(2.5, 0.25, 1.2, 0.1, M.red(), 3, k); st.position.y = 1.55; kratos.push(st);
  const ed = add(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 5.2, 20), M.alu()), 0); ed.rotation.z = Math.PI / 2; ed.position.set(EX + 2.6, 0.45, z);
  if (i === 0) label('КРАТОС', [KX, 5, z], 3);
});
label('ЕД', [EX + 2.6, 3.2, -13], 0, 'mut');

/* СЕНСОР-1М: small tester checking a detonator bridge */
const s1 = rbox(3.1, 6.2, 1.6, 0.5, M.plastic(), 2); s1.position.set(58, 3.1, 7); s1.rotation.y = -0.4;
const s1led = new THREE.Mesh(new THREE.CircleGeometry(0.35, 16), new THREE.MeshBasicMaterial({ color: '#3a3a3a' }));
s1led.position.set(0, 1.6, 0.81); s1.add(s1led);
label('СЕНСОР-1М', [58, 10, 7], 2);

/* cables (y ≈ radius so they lie on the floor) */
const y = 0.35;
cable([[-50.5, y, 0.5], [-46, y, 2.2], [-41, y, 2]], 4);                                 // ВИХОР → ЦЕРБЕР
cable([[-35, y, 2], [-30, y, 2.6], [-25, y, 1.6], [-21, 1.2, 0.6]], 4);                  // ЦЕРБЕР → coil
cable([[-18, 1.2, -0.6], [-10, y, -1.5], [0, y, -0.6], [10, y, 0], [J, y, 0]], 1);       // magistral
ZS.forEach(z => {
  cable([[J, y, 0], [J + 4, y, z * 0.55], [J + 8, y, z], [KX - 1.4, y, z]], 3);          // branch to КРАТОС
  cable([[KX + 1.3, y, z], [KX + 8, y, z + 0.6], [EX, 0.45, z]], 3, 0.22);               // КРАТОС → ЕД
});
cable([[4, 11, 12], [5, 9, 9], [6.5, y, 5], [8, y, 0.4]], 2, 0.16);                      // СЕНСОР-2 probe
cable([[58, 0.6, 7], [57, y, 4], [55.5, 0.45, 0.6]], 2, 0.14);                           // СЕНСОР-1М probe

/* current pulses */
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,60,70,.9)'); r.addColorStop(1, 'rgba(243,0,27,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
})();
const pulses = [];
for (const s of [1, 2, 3, 4]) for (const c of curves[s]) {
  const n = Math.max(2, Math.round(c.getLength() / 9));
  for (let i = 0; i < n; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    sp.scale.set(2.6, 2.6, 1); scene.add(sp); pulses.push({ sp, c, s, off: i / n, speed: 10 / c.getLength() });
  }
}

/* stage state */
let stage = 0, fireT = -10;
const base = new Map();
for (const s of [1, 2, 3, 4]) for (const m of groups[s]) base.set(m, m.material.emissive ? m.material.emissive.clone() : null);
function setStage(n) {
  stage = n;
  for (const s of [1, 2, 3, 4]) {
    const on = s === n;
    for (const m of groups[s]) if (m.material.emissive) m.material.emissive.copy(on ? new THREE.Color('#1c0306') : base.get(m));
    for (const m of cables[s]) { m.material.color.set(on ? '#5a0a12' : '#2A2A2C'); m.material.emissive.set(on ? '#7a0010' : '#000'); }
  }
  drawDisp(n === 2);
  s1led.material.color.set(n === 2 ? '#ff2a3a' : '#3a3a3a');
  if (n === 4) fireT = clock.getElapsedTime();
  for (const l of labels) l.el.classList.toggle('on', l.stage == n);
  const at = { 1: [-8, 6, 0], 2: [20, 8, 8], 3: [34, 6, 0], 4: [-48, 10, 0] }[n];
  if (at) redGlow.position.set(...at);
}
window.EG3D = { setStage };

/* sizing + camera fit */
const dir = new THREE.Vector3(0.0, 0.5, 1).normalize();
const target = new THREE.Vector3(2, 5, 0);
let dist = 140;
function resize() {
  const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); cam.aspect = w / h;
  const th = Math.tan(THREE.MathUtils.degToRad(23));              // horizontal half-FOV 23°
  cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(th / cam.aspect));
  const tv = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  dist = Math.max(57 / th, 16 / tv);
  scene.fog.near = dist * 1.05; scene.fog.far = dist * 2.1; cam.far = dist * 3;
  cam.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(box); resize();

let mx = 0, my = 0;
box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
box.addEventListener('pointerleave', () => { mx = my = 0; });

let visible = false;
new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) loop(); }, { threshold: 0.05 }).observe(box);

const clock = new THREE.Clock();
const v = new THREE.Vector3(), q = new THREE.Vector3();
let running = false, cx = 0, cy = 0;
function frame() {
  const t = clock.getElapsedTime();
  cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05;
  const yaw = (reduce ? 0 : Math.sin(t * 0.18) * 0.07) + cx * 0.22, pitch = cy * 0.12;
  v.copy(dir).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  v.y += pitch; v.normalize().multiplyScalar(dist);
  cam.position.copy(target).add(v); cam.lookAt(target);

  // pulses
  for (const p of pulses) {
    const live = p.s === stage || (stage === 4 && fireT > -1);
    const k = (p.off + t * p.speed * (stage === 4 ? 2.2 : 1)) % 1;
    p.c.getPointAt(k, q); p.sp.position.copy(q); p.sp.position.y += 0.3;
    const target = live ? (reduce ? 0.7 : 0.95) : 0;
    p.sp.material.opacity += (target - p.sp.material.opacity) * 0.12;
  }
  // ВИХОР LEDs: ready sequence on stage 4
  const ph = stage === 4 ? (t - fireT) : -1;
  leds.forEach((l, i) => l.material.color.set(ph > 0 && (i < 2 || ph > 1.2) ? (i === 0 ? '#ff2233' : '#e9ece8') : '#3a3a3a'));
  redGlow.intensity += ((stage ? 260 : 0) * (0.8 + 0.2 * Math.sin(t * 4)) - redGlow.intensity) * 0.08;
  kratos.forEach(k => k.material.emissive.set(stage === 3 ? new THREE.Color('#ff1a2c').multiplyScalar(0.5 + 0.5 * Math.sin(t * 6)) : new THREE.Color('#3a0006')));

  renderer.render(scene, cam);
  // labels
  const w = box.clientWidth, h = box.clientHeight;
  for (const l of labels) { q.copy(l.pos).project(cam); l.el.style.transform = `translate(${Math.min(w - 60, Math.max(60, (q.x * .5 + .5) * w))}px,${Math.max(40, (-q.y * .5 + .5) * h)}px) translate(-50%,-100%)`; }
}
function loop() {
  if (running) return; running = true;
  const tick = () => { if (!visible || document.hidden) { running = false; return; } frame(); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) loop(); });
frame();
if (window.EG3D_pending) setStage(window.EG3D_pending);
}
