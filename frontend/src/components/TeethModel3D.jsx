import { Suspense, useMemo, useRef, useState, Component } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { UPPER, LOWER } from "./TeethChart";

// --- Tooth outlines (crown at +Y, short roots at -Y: roots live inside the
// gum band, so they only need to suggest a neck, never poke out) ---
function incisorShape() {
  // Parallel crown walls and a flat cutting edge at full crown width.
  // Roots are stubs — they live inside the gum band.
  const s = new THREE.Shape();
  s.moveTo(-0.26, 0.02);
  s.quadraticCurveTo(-0.27, 0.24, -0.26, 0.44);
  s.quadraticCurveTo(-0.25, 0.52, -0.17, 0.54);
  s.quadraticCurveTo(0, 0.57, 0.17, 0.54);
  s.quadraticCurveTo(0.25, 0.52, 0.26, 0.44);
  s.quadraticCurveTo(0.27, 0.24, 0.26, 0.02);
  s.quadraticCurveTo(0.24, -0.04, 0.15, -0.08);
  s.quadraticCurveTo(0.1, -0.17, 0.05, -0.27);
  s.quadraticCurveTo(0, -0.31, -0.05, -0.27);
  s.quadraticCurveTo(-0.1, -0.17, -0.15, -0.08);
  s.quadraticCurveTo(-0.24, -0.04, -0.26, 0.02);
  return s;
}

function canineShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.22, 0.26);
  s.quadraticCurveTo(-0.21, 0.44, -0.07, 0.56);
  s.quadraticCurveTo(0, 0.65, 0.07, 0.56);
  s.quadraticCurveTo(0.21, 0.44, 0.22, 0.26);
  s.quadraticCurveTo(0.2, 0.04, 0.13, -0.05);
  s.quadraticCurveTo(0.09, -0.18, 0.04, -0.28);
  s.quadraticCurveTo(0, -0.32, -0.04, -0.28);
  s.quadraticCurveTo(-0.09, -0.18, -0.13, -0.05);
  s.quadraticCurveTo(-0.2, 0.04, -0.22, 0.26);
  return s;
}

function premolarShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.25, 0.4);
  s.quadraticCurveTo(-0.24, 0.56, -0.12, 0.575);
  s.quadraticCurveTo(-0.06, 0.575, 0, 0.545);
  s.quadraticCurveTo(0.06, 0.575, 0.12, 0.575);
  s.quadraticCurveTo(0.24, 0.56, 0.25, 0.4);
  s.quadraticCurveTo(0.23, 0.07, 0.14, -0.04);
  s.quadraticCurveTo(0.1, -0.18, 0.05, -0.28);
  s.quadraticCurveTo(0, -0.31, -0.05, -0.28);
  s.quadraticCurveTo(-0.1, -0.18, -0.14, -0.04);
  s.quadraticCurveTo(-0.23, 0.07, -0.25, 0.4);
  return s;
}

function molarShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.33, 0.38);
  s.quadraticCurveTo(-0.33, 0.56, -0.22, 0.58);
  s.quadraticCurveTo(-0.16, 0.58, -0.11, 0.47);
  s.quadraticCurveTo(-0.05, 0.6, 0, 0.49);
  s.quadraticCurveTo(0.05, 0.6, 0.11, 0.47);
  s.quadraticCurveTo(0.16, 0.58, 0.22, 0.58);
  s.quadraticCurveTo(0.33, 0.56, 0.33, 0.38);
  s.quadraticCurveTo(0.32, 0.07, 0.24, -0.02);
  s.quadraticCurveTo(0.22, -0.18, 0.18, -0.27);
  s.quadraticCurveTo(0.16, -0.31, 0.1, -0.27);
  s.quadraticCurveTo(0.06, -0.19, 0, -0.16);
  s.quadraticCurveTo(-0.06, -0.19, -0.1, -0.27);
  s.quadraticCurveTo(-0.16, -0.31, -0.18, -0.27);
  s.quadraticCurveTo(-0.22, -0.18, -0.24, -0.02);
  s.quadraticCurveTo(-0.32, 0.07, -0.33, 0.38);
  return s;
}

const SHAPES = {
  central: incisorShape,
  lateral: incisorShape,
  canine: canineShape,
  premolar: premolarShape,
  molar: molarShape,
  wisdom: molarShape,
};

const DEPTH = { central: 0.17, lateral: 0.16, canine: 0.25, premolar: 0.32, molar: 0.5, wisdom: 0.46 };
const SCALE = { central: 0.9, lateral: 0.83, canine: 0.85, premolar: 0.9, molar: 0.97, wisdom: 0.87 };

// Small bevel only — big bevels round the anatomy into blobs.
function useToothGeometries() {
  return useMemo(() => {
    const out = {};
    for (const [type, make] of Object.entries(SHAPES)) {
      const g = new THREE.ExtrudeGeometry(make(), {
        depth: DEPTH[type],
        bevelEnabled: true,
        bevelThickness: 0.028,
        bevelSize: 0.022,
        bevelSegments: 3,
        curveSegments: 12,
      });
      g.center();
      out[type] = g;
    }
    return out;
  }, []);
}

// One shared arch: an ellipse in the XZ plane, front at +Z. The lower arch
// is a touch smaller, as in a real mouth.
const ARCH = { rx: 2.95, rz: 2.75 };
const TOOTH_Y = 0.62; // jaw half-opening: crowns nearly meet, never cross
const GUM_Y = 0.98;

function archPoint(thetaDeg, shrink = 1) {
  // Superellipse, not a plain ellipse: exponent 0.78 flattens the front
  // slightly and straightens the sides, so the back teeth face more
  // forward instead of turning edge-on into thin slivers.
  const t = (thetaDeg * Math.PI) / 180;
  const s = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.78);
  return {
    x: ARCH.rx * shrink * s(Math.sin(t)),
    z: ARCH.rz * shrink * s(Math.cos(t)),
    theta: t,
  };
}

// Teeth are placed by ARC LENGTH, not equal angle: equal angles crowd the
// molars into each other at the tight side curves and gap the front teeth.
// Facing comes from the sampled tangent, so it stays correct on the
// superellipse too.
function archPositions(teeth, upper) {
  const shrink = upper ? 1 : 0.96;
  const from = -80;
  const to = 80;
  const pts = [];
  for (let d = from; d <= to; d += 0.5) pts.push(archPoint(d, shrink));
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  const total = cum[cum.length - 1];
  const at = (target) => {
    let i = 1;
    while (i < cum.length - 1 && cum[i] < target) i++;
    const p = pts[i];
    const a = pts[Math.max(0, i - 2)];
    const b = pts[Math.min(pts.length - 1, i + 2)];
    let nx = b.z - a.z;
    let nz = -(b.x - a.x);
    if (nx * p.x + nz * p.z < 0) {
      nx = -nx;
      nz = -nz;
    }
    return { ...p, rotY: Math.atan2(nx, nz) };
  };
  return teeth.map(([fdi, type], i) => {
    const p = at((total * i) / (teeth.length - 1));
    return { fdi, type, x: p.x, z: p.z, rotY: p.rotY, upper };
  });
}

function ToothMesh({ tooth, geometry, selected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const s = SCALE[tooth.type] * (tooth.upper ? 1 : 0.92);
  return (
    <group
      position={[tooth.x, tooth.upper ? TOOTH_Y : -TOOTH_Y, tooth.z]}
      rotation={[0, tooth.rotY, 0]}
    >
      <group rotation={[tooth.upper ? Math.PI : 0, 0, 0]}>
        <mesh
          geometry={geometry}
          scale={[s, s, s]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            onSelect(tooth.fdi);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(tooth.fdi);
          }}
        >
          <meshPhysicalMaterial
            color={selected ? "#FF7A59" : hovered ? "#FFE3D6" : "#F6F1E7"}
            roughness={0.27}
            clearcoat={0.65}
            clearcoatRoughness={0.28}
            metalness={0}
            emissive={selected ? "#F0603D" : "#000000"}
            emissiveIntensity={selected ? 0.32 : 0}
            envMapIntensity={0.9}
          />
        </mesh>
      </group>
    </group>
  );
}

// Gum: a plump tube swept along the SAME ellipse the teeth sit on, so the
// band follows the arch exactly and the tooth necks disappear into it.
function Gum({ upper }) {
  const shrink = upper ? 1 : 0.96;
  const { tube, caps } = useMemo(() => {
    const pts = [];
    for (let d = -83; d <= 83; d += 4) {
      const p = archPoint(d, shrink);
      pts.push(new THREE.Vector3(p.x, 0, p.z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return {
      tube: new THREE.TubeGeometry(curve, 72, 0.32, 18, false),
      caps: [pts[0], pts[pts.length - 1]],
    };
  }, [shrink]);
  const mat = (
    <meshPhysicalMaterial
      color="#D67B8C"
      roughness={0.42}
      clearcoat={0.35}
      clearcoatRoughness={0.5}
      envMapIntensity={0.55}
    />
  );
  return (
    <group position={[0, upper ? GUM_Y : -GUM_Y, 0]} scale={[1, 0.85, 1]}>
      <mesh geometry={tube}>{mat}</mesh>
      {caps.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.315, 18, 14]} />
          {mat}
        </mesh>
      ))}
    </group>
  );
}

// Mouth interior in three parts, each kept inside the arch: a dark throat
// backdrop behind the teeth, a gum-pink palate vaulting the upper arch
// (what you actually see from above), and a tongue in the lower arch.
// One big ellipsoid was tried first — it ballooned out of the mouth at
// side and top angles.
function MouthInterior() {
  return (
    <group>
      <mesh position={[0, 0, 0.85]} scale={[2.1, 0.8, 0.95]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#77304A" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.58, 0.75]} scale={[2.2, 0.34, 1.45]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial color="#CD7285" roughness={0.55} clearcoat={0.3} clearcoatRoughness={0.5} />
      </mesh>
      <mesh position={[0, -0.62, 0.6]} scale={[1.75, 0.42, 1.1]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial color="#C05B74" roughness={0.5} clearcoat={0.4} clearcoatRoughness={0.5} />
      </mesh>
    </group>
  );
}

function Jaw({ selectedFdi, onSelect }) {
  const geos = useToothGeometries();
  const group = useRef();
  const viewport = useThree((s) => s.viewport);
  // Fit the whole jaw inside the frame at any aspect: the model is ~7.4
  // units wide including gum caps; shrink it on narrow (portrait) screens.
  const fit = Math.min(1.05, viewport.width / 7.0);
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.16;
  });
  const upper = archPositions(UPPER, true);
  const lower = archPositions(LOWER, false);
  return (
    <group ref={group} scale={fit}>
      <MouthInterior />
      <Gum upper />
      <Gum upper={false} />
      {upper.map((t) => (
        <ToothMesh key={t.fdi} tooth={t} geometry={geos[t.type]} selected={selectedFdi === t.fdi} onSelect={onSelect} />
      ))}
      {lower.map((t) => (
        <ToothMesh key={t.fdi} tooth={t} geometry={geos[t.type]} selected={selectedFdi === t.fdi} onSelect={onSelect} />
      ))}
    </group>
  );
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export default function TeethModel3D({ selectedFdi, onSelect }) {
  return (
    <WebGLErrorBoundary
      fallback={
        <div className="h-[420px] md:h-[520px] flex flex-col items-center justify-center gap-3 text-slate-600 px-6 text-center">
          <p className="font-heading text-xl text-primary-700">3D view needs WebGL</p>
          <p className="text-sm leading-relaxed">
            This device or browser could not start the 3D view. You can still
            explore every tooth using the tooth list below.
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 mt-2">
            {[...UPPER, ...LOWER].map(([fdi]) => (
              <button
                key={fdi}
                onClick={() => onSelect(fdi)}
                className={`w-9 h-9 rounded-full text-xs font-semibold transition-colors ${
                  selectedFdi === fdi
                    ? "bg-coral-500 text-white"
                    : "bg-white text-primary-700 border border-primary-600/20 hover:border-coral-500"
                }`}
              >
                {fdi}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="h-[400px] md:h-[460px] touch-none select-none">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.45, 7.4], fov: 34 }}
          gl={{ antialias: true, toneMappingExposure: 1.12 }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[5, 8, 5]} intensity={1.25} />
          <directionalLight position={[-6, 3, -3]} intensity={0.45} />
          <directionalLight position={[0, 1, 8]} intensity={0.9} />
          <Suspense fallback={null}>
            <Jaw selectedFdi={selectedFdi} onSelect={onSelect} />
            <Environment resolution={256} frames={1}>
              <Lightformer intensity={2.2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
              <Lightformer intensity={1.3} position={[-5, 1, 4]} scale={[6, 2, 1]} />
              <Lightformer intensity={1.1} position={[5, 0, 4]} scale={[6, 2, 1]} />
            </Environment>
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={0.85}
            maxPolarAngle={2.15}
            makeDefault
          />
        </Canvas>
        <p className="text-center text-xs text-slate-500 -mt-8 relative">
          Drag to rotate · tap a tooth to see its details
        </p>
      </div>
    </WebGLErrorBoundary>
  );
}
