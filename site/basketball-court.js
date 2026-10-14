import * as THREE from 'three';

// A compact residents' half court in the owner's circled clearing (2026-10-14).
// Placement follows the screenshot; dimensions, paint and equipment are schematic.
export function buildBasketballHalfCourt(model, groundHeight, material) {
  const {width, depth, front} = model, [fx, fz] = front;
  const world = (u, v) => [model.x + fz * u + fx * v, model.z - fx * u + fz * v];
  let floor = -Infinity;
  for (let u = -width / 2; u <= width / 2; u += .5)
    for (let v = -depth / 2; v <= depth / 2; v += .5)
      floor = Math.max(floor, groundHeight(...world(u, v)));
  floor += .12;
  const group = new THREE.Group();
  group.position.set(model.x, floor, model.z); group.rotation.y = Math.atan2(fx, fz);
  group.userData.modelId = model.id;
  group.userData.halfCourt = {width, depth, baskets: 1, approximateDimensions: true};

  // The level pad's skirt meets the existing terrain; roads, ponds and DEM stay untouched.
  const corners = [[-width/2, -depth/2], [width/2, -depth/2], [width/2, depth/2], [-width/2, depth/2]], skirt = [];
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i+1)%4], steps = Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1]));
    for (let j = 0; j < steps; j++) {
      const p = a.map((value, k) => value + (b[k]-value)*j/steps);
      const q = a.map((value, k) => value + (b[k]-value)*(j+1)/steps);
      const py = groundHeight(...world(...p)) - floor - .08, qy = groundHeight(...world(...q)) - floor - .08;
      skirt.push(p[0],0,p[1], q[0],0,q[1], p[0],py,p[1], q[0],0,q[1], q[0],qy,q[1], p[0],py,p[1]);
    }
  }
  const skirtGeometry = new THREE.BufferGeometry();
  skirtGeometry.setAttribute('position', new THREE.Float32BufferAttribute(skirt, 3)); skirtGeometry.computeVertexNormals();
  const edge = new THREE.Mesh(skirtGeometry, material('#96968a', {side: THREE.DoubleSide}));
  edge.castShadow = edge.receiveShadow = true; group.add(edge);

  // All painted lines share one small texture, including the single key and three-point arc.
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d'), scale = 512 / width;
  c.scale(scale, 512 / depth); c.translate(width / 2, depth / 2);
  c.fillStyle = '#78947a'; c.fillRect(-width/2, -depth/2, width, depth);
  c.fillStyle = '#537f91'; c.fillRect(-5.75, -5, 11.5, 10);
  c.fillStyle = '#b8785d'; c.fillRect(-1.8, -5, 3.6, 4);
  c.strokeStyle = '#f5f0df'; c.lineWidth = .075;
  c.strokeRect(-5.75, -5, 11.5, 10); c.strokeRect(-1.8, -5, 3.6, 4);
  c.beginPath(); c.arc(0, -1, 1.5, 0, Math.PI); c.stroke();
  c.save(); c.setLineDash([.2, .2]); c.beginPath(); c.arc(0, -1, 1.5, Math.PI, 2*Math.PI); c.stroke(); c.restore();
  c.beginPath(); c.moveTo(-4.5, -5); c.lineTo(-4.5, -3.95);
  c.arc(0, -3.95, 4.5, Math.PI, 0, true); c.lineTo(4.5, -5); c.stroke();
  c.beginPath(); c.arc(0, 5, 1.2, Math.PI, 2*Math.PI); c.stroke();
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(width, depth).rotateX(-Math.PI/2), material('#ffffff', {map: texture}));
  pad.position.y = .01; pad.receiveShadow = true; group.add(pad);

  const basket = new THREE.Group(); basket.name = 'single-basket'; group.add(basket);
  const unit = new THREE.BoxGeometry(1, 1, 1), steel = material('#42695c'), board = material('#e5e5db'), frame = material('#58605a');
  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(unit, mat); mesh.position.set(x, y+h/2, z); mesh.scale.set(w, h, d);
    mesh.castShadow = mesh.receiveShadow = true; basket.add(mesh); return mesh;
  };
  box(0, 0, -5.2, .65, .15, .55, frame);
  box(0, .15, -5.2, .20, 3.45, .20, steel);
  box(0, 3.42, -4.75, .16, .16, 1.05, steel);
  box(0, 2.82, -4.30, 1.84, 1.09, .10, frame);
  box(0, 2.86, -4.24, 1.76, 1.01, .025, board);
  for (const x of [-.3, .3]) box(x, 3.05, -4.22, .035, .45, .015, frame);
  for (const y of [3.05, 3.465]) box(0, y, -4.22, .635, .035, .015, frame);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.225, .035, 6, 20), material('#ce603b'));
  rim.rotation.x = Math.PI/2; rim.position.set(0, 3.05, -3.98); rim.castShadow = true; basket.add(rim);
  const net = [];
  for (let i = 0; i < 10; i++) {
    const a = i*Math.PI/5, b = (i+1)*Math.PI/5;
    net.push(.225*Math.cos(a),3.04,-3.98+.225*Math.sin(a), .14*Math.cos(b),2.63,-3.98+.14*Math.sin(b));
    net.push(.14*Math.cos(a),2.63,-3.98+.14*Math.sin(a), .14*Math.cos(b),2.63,-3.98+.14*Math.sin(b));
  }
  const netGeometry = new THREE.BufferGeometry(); netGeometry.setAttribute('position', new THREE.Float32BufferAttribute(net, 3));
  basket.add(new THREE.LineSegments(netGeometry, new THREE.LineBasicMaterial({color:'#e8e1cb'})));
  return group;
}
