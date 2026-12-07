import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * An original, fully procedural 3D bust of Deepak, modelled on his photo:
 * warm brown skin, a tall crown of tight black curls with short sides,
 * thick brows, a trimmed full beard joined to the moustache, a soft smile
 * and a pale lavender collared shirt. No model files: every part is built
 * from three.js geometry so the avatar is entirely his own.
 */

const SKIN = "#a46c49";
const SKIN_SHADOW = "#8a5638";
const HAIR = "#0c0908";
const BEARD = "#22160f";
const SHIRT = "#e7e2ef";
const LIP = "#7a3f30";

// Seeded random so the hair looks the same on every load.
const rand = (() => {
  let s = 1337;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
})();

/** Smooth 0..1 step. */
const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Beard coverage on the unit head sphere, 0 = skin, 1 = beard.
 * Covers the jaw and chin, rises into sideburns, joins the moustache,
 * and leaves the lips and upper cheeks clear.
 */
const beardMask = (x: number, y: number, z: number) => {
  if (z < -0.2) return 0;
  const ax = Math.abs(x);
  // Upper edge of the beard: low on the front cheeks, high at the sideburns.
  const edge = THREE.MathUtils.lerp(-0.34, 0.04, sstep(0.8, 0.99, ax));
  let m = 1 - sstep(edge - 0.07, edge + 0.05, y);
  // Fade out towards the back of the jaw.
  m *= sstep(-0.18, 0.08, z);
  // Moustache band under the nose.
  const must = Math.exp(-(((y + 0.235) / 0.035) ** 2)) * (1 - sstep(0.26, 0.36, ax));
  m = Math.max(m, must * sstep(0.6, 0.75, z));
  // Lips stay clear.
  const lips = (x / 0.21) ** 2 + ((y + 0.33) / 0.05) ** 2;
  if (z > 0.55) m *= sstep(0.85, 1.25, lips);
  // A little soul patch under the lip is part of the beard, so nothing else to cut.
  return Math.min(1, Math.max(0, m));
};

const useHeadGeometry = () =>
  useMemo(() => {
    const g = new THREE.SphereGeometry(0.5, 128, 128);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const skin = new THREE.Color(SKIN);
    const shadow = new THREE.Color(SKIN_SHADOW);
    const beard = new THREE.Color(BEARD);
    const c = new THREE.Color();
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = v.clone().normalize();
      // Shape the sphere into a head: narrower jaw, fuller cheeks, flatter back.
      const jaw = sstep(0.1, -0.7, n.y);
      v.x *= 1 - 0.16 * jaw;
      v.z *= n.z < 0 ? 0.92 : 1 - 0.05 * jaw;
      v.y *= 1.07;
      // A slightly squarer chin.
      if (n.y < -0.6 && n.z > 0.2) v.z += 0.02 * sstep(-0.6, -0.85, n.y);
      const m = beardMask(n.x, n.y, n.z);
      // Beard has a little volume.
      v.addScaledVector(n, 0.022 * m);
      pos.setXYZ(i, v.x, v.y, v.z);
      // Subtle under-jaw shading on the skin.
      c.copy(skin).lerp(shadow, 0.35 * sstep(-0.2, -0.8, n.y) + 0.2 * sstep(0.0, -0.6, n.z));
      c.lerp(beard, m * (0.72 + 0.2 * rand()));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);

/** Tight curls: a tall, rounded crown with short, faded sides. */
const useCurls = () =>
  useMemo(() => {
    const items: { p: THREE.Vector3; s: number }[] = [];
    const count = 2600;
    for (let i = 0; i < count; i++) {
      // Points on the upper part of the head.
      const u = rand() * 2 - 1;
      const th = rand() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const n = new THREE.Vector3(r * Math.cos(th), u, r * Math.sin(th));
      // Hairline: higher at the forehead, down to the ears at the sides, lower at the back.
      const front = Math.max(0, n.z);
      const hairline = 0.2 + 0.32 * front * front - 0.42 * Math.max(0, -n.z) - 0.05 * Math.abs(n.x);
      if (n.y < hairline) continue;
      // Volume: much taller on the crown and the front top, short on the sides.
      const top = sstep(0.25, 0.85, n.y);
      const side = 1 - top;
      const lift = 0.03 + 0.24 * top * (0.75 + 0.35 * sstep(-0.3, 0.6, n.z)) + 0.02 * side;
      const p = n.clone().multiplyScalar(0.5 + lift * (0.65 + 0.35 * rand()));
      p.y += 0.06 * top;
      p.z -= 0.03 * top;
      const s = (0.036 + 0.03 * rand()) * (0.6 + 0.5 * top);
      items.push({ p, s });
    }
    return items;
  }, []);

const Curls = () => {
  const items = useCurls();
    const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  const setRef = (mesh: THREE.InstancedMesh | null) => {
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const col = new THREE.Color();
    items.forEach((it, i) => {
      q.setFromEuler(new THREE.Euler(rand() * 6, rand() * 6, rand() * 6));
      m.compose(it.p, q, new THREE.Vector3(it.s, it.s * (0.85 + 0.3 * rand()), it.s));
      mesh.setMatrixAt(i, m);
      col.set(HAIR).offsetHSL(0, 0, (rand() - 0.5) * 0.04);
      mesh.setColorAt(i, col);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };
  return (
    <instancedMesh ref={setRef} args={[geo, undefined, items.length]} castShadow>
      <meshStandardMaterial roughness={0.9} metalness={0} />
    </instancedMesh>
  );
};

/** A curved tube for brows, smile and collar edges. */
const Arc = ({
  radius,
  tube,
  arc,
  color,
  ...props
}: {
  radius: number;
  tube: number;
  arc: number;
  color: string;
} & JSX.IntrinsicElements["mesh"]) => (
  <mesh {...props}>
    <torusGeometry args={[radius, tube, 12, 32, arc]} />
    <meshStandardMaterial color={color} roughness={0.8} />
  </mesh>
);

const Eye = ({ side, lid }: { side: 1 | -1; lid: React.RefObject<THREE.Group> }) => (
  <group position={[0.158 * side, 0.035, 0.445]} rotation={[0, 0.3 * side, 0]}>
    <mesh scale={[1.05, 0.72, 0.55]}>
      <sphereGeometry args={[0.078, 32, 32]} />
      <meshStandardMaterial color="#f3ede6" roughness={0.25} />
    </mesh>
    <mesh position={[0, 0, 0.036]} scale={[1, 1, 0.5]}>
      <sphereGeometry args={[0.042, 32, 32]} />
      <meshStandardMaterial color="#2a160c" roughness={0.2} />
    </mesh>
    <mesh position={[0, 0, 0.052]} scale={[1, 1, 0.4]}>
      <sphereGeometry args={[0.022, 24, 24]} />
      <meshStandardMaterial color="#050303" roughness={0.1} />
    </mesh>
    <mesh position={[0.014, 0.016, 0.062]}>
      <sphereGeometry args={[0.008, 12, 12]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
    {/* Upper lid: a skin shell that drops to blink. */}
    <group ref={lid} position={[0, 0.0, 0]}>
      <mesh scale={[1.08, 0.8, 0.62]} rotation={[-0.25, 0, 0]}>
        <sphereGeometry args={[0.074, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
        <meshStandardMaterial color={SKIN} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  </group>
);

type AvatarProps = {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  excited: React.MutableRefObject<number>;
};

const Avatar = ({ pointer, excited }: AvatarProps) => {
  const head = useHeadGeometry();
  const headGroup = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const lidL = useRef<THREE.Group>(null);
  const lidR = useRef<THREE.Group>(null);
  const browL = useRef<THREE.Group>(null);
  const browR = useRef<THREE.Group>(null);
  const smile = useRef<THREE.Group>(null);
  const blink = useRef({ next: 2, t: 0 });

  // Shirt body: a lathe profile for shoulders and chest.
  const torso = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const prof: [number, number][] = [
      [0.0, -1.3],
      [0.7, -1.3],
      [0.76, -0.9],
      [0.79, -0.6],
      [0.76, -0.4],
      [0.66, -0.24],
      [0.45, -0.1],
      [0.24, -0.02],
      [0.0, 0.0],
    ];
    prof.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)));
    const g = new THREE.LatheGeometry(pts, 64);
    // Flatten front to back so it reads as a chest, not a cone.
    g.scale(1, 1, 0.62);
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;
    const e = excited.current;
    if (headGroup.current) {
      const g = headGroup.current;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, px * 0.55, 0.08);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -py * 0.3 + Math.sin(t * 1.3) * 0.015, 0.08);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -px * 0.06 + Math.sin(t * 0.7) * 0.02, 0.05);
      g.position.y = 0.72 + Math.sin(t * 1.6) * 0.008 + e * 0.03 * Math.abs(Math.sin(t * 14));
    }
    if (body.current) {
      const b = body.current;
      b.rotation.y = THREE.MathUtils.lerp(b.rotation.y, px * 0.18, 0.05);
      const breathe = 1 + Math.sin(t * 1.6) * 0.012;
      b.scale.set(1, breathe, 1 + (breathe - 1) * 1.6);
    }
    // Blinking.
    const bl = blink.current;
    bl.t += dt;
    let close = 0;
    if (bl.t > bl.next) {
      const k = (bl.t - bl.next) / 0.16;
      close = k < 1 ? Math.sin(k * Math.PI) : 0;
      if (k >= 1) {
        bl.t = 0;
        bl.next = 2 + Math.random() * 3.5;
      }
    }
    [lidL, lidR].forEach((l) => {
      if (l.current) l.current.rotation.x = -0.15 + close * 0.95;
    });
    // Brows lift and smile widens when excited (hover / click).
    const lift = 0.012 + e * 0.03;
    [browL, browR].forEach((b) => {
      if (b.current) b.current.position.y = THREE.MathUtils.lerp(b.current.position.y, 0.135 + lift, 0.15);
    });
    if (smile.current) {
      const s = THREE.MathUtils.lerp(smile.current.scale.x, 1 + e * 0.25, 0.12);
      smile.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[0, -0.55, 0]}>
      <group ref={body}>
        {/* Shirt */}
        <mesh geometry={torso} castShadow receiveShadow>
          <meshPhysicalMaterial color={SHIRT} roughness={0.75} sheen={1} sheenColor="#ffffff" sheenRoughness={0.6} />
        </mesh>
        {/* Open neck: a skin V under the collar */}
        <mesh position={[0, -0.03, 0.12]} rotation={[0.2, 0, Math.PI]} scale={[1, 1, 0.5]}>
          <coneGeometry args={[0.15, 0.32, 3, 1, false]} />
          <meshStandardMaterial color={SKIN} roughness={0.6} />
        </mesh>
        {/* Collar: two spread points */}
        {[1, -1].map((s) => (
          <mesh
            key={s}
            position={[0.13 * s, -0.04, 0.2]}
            rotation={[-0.55, 0.35 * s, 0.75 * s]}
            castShadow
          >
            <boxGeometry args={[0.2, 0.14, 0.02]} />
            <meshPhysicalMaterial color="#f1edf6" roughness={0.7} sheen={1} />
          </mesh>
        ))}
        {/* Collar band round the back of the neck */}
        <mesh position={[0, 0.02, -0.02]} rotation={[Math.PI / 2 - 0.1, 0, 0]} scale={[1, 0.8, 1]}>
          <torusGeometry args={[0.21, 0.035, 12, 40, Math.PI * 1.25]} />
          <meshPhysicalMaterial color="#f1edf6" roughness={0.7} />
        </mesh>
        {/* Placket and buttons */}
        <mesh position={[0, -0.6, 0.505]} rotation={[-0.05, 0, 0]}>
          <boxGeometry args={[0.07, 0.75, 0.012]} />
          <meshStandardMaterial color="#ddd7e6" roughness={0.8} />
        </mesh>
        {[-0.34, -0.58, -0.82].map((y) => (
          <mesh key={y} position={[0, y, 0.515]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.01, 16]} />
            <meshStandardMaterial color="#cfc8da" roughness={0.3} />
          </mesh>
        ))}
        {/* Neck */}
        <mesh position={[0, 0.16, -0.02]}>
          <cylinderGeometry args={[0.15, 0.17, 0.36, 32]} />
          <meshStandardMaterial color={SKIN_SHADOW} roughness={0.65} />
        </mesh>
      </group>

      <group ref={headGroup} position={[0, 0.72, 0]}>
        <mesh geometry={head} castShadow>
          <meshStandardMaterial vertexColors roughness={0.62} />
        </mesh>
        {/* Ears */}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.49 * s, 0.0, -0.04]} scale={[0.42, 0.9, 0.62]}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial color={SKIN} roughness={0.6} />
          </mesh>
        ))}
        {/* Hair base so no scalp shows between curls */}
        <mesh position={[0, 0.07, -0.03]} scale={[1.02, 1.0, 1.0]}>
          <sphereGeometry args={[0.5, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
          <meshStandardMaterial color={HAIR} roughness={0.95} />
        </mesh>
        <Curls />
        {/* Brows: thick and dark */}
        {[1, -1].map((s) => (
          <group key={s} ref={s === 1 ? browR : browL} position={[0.16 * s, 0.16, 0.462]}>
            <mesh rotation={[0.25, 0.3 * s, Math.PI / 2 - 0.12 * s]} scale={[0.75, 1, 0.6]}>
              <capsuleGeometry args={[0.03, 0.12, 6, 12]} />
              <meshStandardMaterial color={HAIR} roughness={0.9} />
            </mesh>
          </group>
        ))}
        <Eye side={1} lid={lidR} />
        <Eye side={-1} lid={lidL} />
        {/* Nose */}
        <mesh position={[0, -0.1, 0.49]} scale={[1.3, 0.85, 0.9]}>
          <sphereGeometry args={[0.068, 32, 32]} />
          <meshStandardMaterial color={SKIN} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.01, 0.485]} rotation={[0.12, 0, 0]} scale={[0.6, 1.6, 0.6]}>
          <sphereGeometry args={[0.04, 24, 24]} />
          <meshStandardMaterial color={SKIN} roughness={0.55} />
        </mesh>
        {/* Moustache */}
        {[1, -1].map((k) => (
          <mesh key={k} position={[0.062 * k, -0.232, 0.478]} rotation={[0.15, 0.22 * k, Math.PI / 2 + 0.28 * k]} scale={[0.6, 1.1, 0.55]}>
            <capsuleGeometry args={[0.032, 0.1, 6, 14]} />
            <meshStandardMaterial color="#0d0806" roughness={0.95} />
          </mesh>
        ))}
        {/* Smile */}
        <group ref={smile} position={[0, -0.29, 0.47]}>
          <Arc radius={0.17} tube={0.014} arc={Math.PI * 0.3} color={LIP} rotation={[0.2, 0, -Math.PI / 2 - Math.PI * 0.15]} position={[0, 0.17, -0.012]} />
        </group>
      </group>
    </group>
  );
};

export default Avatar;
