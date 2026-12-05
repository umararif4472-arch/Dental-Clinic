import { Suspense, useMemo, useRef, useState, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { UPPER, LOWER } from "./TeethChart";

// --- Tooth outlines (crown at +Y, roots at -Y), drawn in a ~1 x 1.15 box ---
function incisorShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.26, 0.3);
  s.quadraticCurveTo(-0.27, 0.55, -0.12, 0.57);
  s.quadraticCurveTo(0, 0.6, 0.12, 0.57);
  s.quadraticCurveTo(0.27, 0.55, 0.26, 0.3);
  s.quadraticCurveTo(0.24, 0.05, 0.15, -0.05);
  s.quadraticCurveTo(0.1, -0.3, 0.05, -0.52);
  s.quadraticCurveTo(0, -0.58, -0.05, -0.52);
  s.quadraticCurveTo(-0.1, -0.3, -0.15, -0.05);
  s.quadraticCurveTo(-0.24, 0.05, -0.26, 0.3);
  return s;
}

function canineShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.22, 0.28);
  s.quadraticCurveTo(-0.2, 0.45, -0.08, 0.55);
  s.quadraticCurveTo(0, 0.64, 0.08, 0.55);
  s.quadraticCurveTo(0.2, 0.45, 0.22, 0.28);
  s.quadraticCurveTo(0.2, 0.05, 0.13, -0.05);
  s.quadraticCurveTo(0.09, -0.32, 0.04, -0.54);
  s.quadraticCurveTo(0, -0.6, -0.04, -0.54);
  s.quadraticCurveTo(-0.09, -0.32, -0.13, -0.05);
  s.quadraticCurveTo(-0.2, 0.05, -0.22, 0.28);
  return s;
}

function premolarShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.25, 0.42);
  s.quadraticCurveTo(-0.24, 0.58, -0.12, 0.6);
  s.quadraticCurveTo(-0.06, 0.6, 0, 0.46);
  s.quadraticCurveTo(0.06, 0.6, 0.12, 0.6);
  s.quadraticCurveTo(0.24, 0.58, 0.25, 0.42);
  s.quadraticCurveTo(0.23, 0.08, 0.14, -0.04);
  s.quadraticCurveTo(0.1, -0.32, 0.05, -0.52);
  s.quadraticCurveTo(0, -0.58, -0.05, -0.52);
  s.quadraticCurveTo(-0.1, -0.32, -0.14, -0.04);
  s.quadraticCurveTo(-0.23, 0.08, -0.25, 0.42);
  return s;
}

function molarShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.33, 0.4);
  s.quadraticCurveTo(-0.33, 0.58, -0.22, 0.6);
  s.quadraticCurveTo(-0.16, 0.6, -0.11, 0.48);
  s.quadraticCurveTo(-0.05, 0.62, 0, 0.5);
  s.quadraticCurveTo(0.05, 0.62, 0.11, 0.48);
  s.quadraticCurveTo(0.16, 0.6, 0.22, 0.6);
  s.quadraticCurveTo(0.33, 0.58, 0.33, 0.4);
  s.quadraticCurveTo(0.32, 0.08, 0.24, -0.02);
  s.quadraticCurveTo(0.22, -0.32, 0.18, -0.5);
  s.quadraticCurveTo(0.16, -0.58, 0.1, -0.5);
  s.quadraticCurveTo(0.06, -0.36, 0, -0.3);
  s.quadraticCurveTo(-0.06, -0.36, -0.1, -0.5);
  s.quadraticCurveTo(-0.16, -0.58, -0.18, -0.5);
  s.quadraticCurveTo(-0.22, -0.32, -0.24, -0.02);
  s.quadraticCurveTo(-0.32, 0.08, -0.33, 0.4);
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

const DEPTH = { central: 0.16, lateral: 0.15, canine: 0.24, premolar: 0.28, molar: 0.4, wisdom: 0.38 };
const SCALE = { central: 0.88, lateral: 0.81, canine: 0.83, premolar: 0.88, molar: 0.99, wisdom: 0.94 };

function useToothGeometries() {
  return useMemo(() => {
    const out = {};
    for (const [type, make] of Object.entries(SHAPES)) {
      const g = new THREE.ExtrudeGeometry(make(), {
        depth: DEPTH[type],
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 3,
        curveSegments: 12,
      });
      g.center();
      out[type] = g;
    }
    return out;
  }, []);
}

function archPositions(teeth, upper) {
  return teeth.map(([fdi, type], i) => {
    const theta = (-78 + (156 * i) / (teeth.length - 1)) * (Math.PI / 180);
    const x = 3.0 * Math.sin(theta);
    const z = 2.5 * Math.cos(theta) + (upper ? 0.12 : -0.12);
    return { fdi, type, x, z, theta, upper };
  });
}

function ToothMesh({ tooth, geometry, selected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const s = SCALE[tooth.type];
  return (
    <group position={[tooth.x, tooth.upper ? 0.14 : -0.14, tooth.z]} rotation={[0, tooth.theta, 0]}>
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
            color={selected ? "#FF7A59" : hovered ? "#FFE0D5" : "#FFFFFF"}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.22}
            metalness={0}
            emissive={selected ? "#F0603D" : "#000000"}
            emissiveIntensity={selected ? 0.3 : 0}
            envMapIntensity={1.1}
          />
        </mesh>
      </group>
    </group>
  );
}

function Gum({ upper }) {
  const arc = Math.PI * 0.95;
  const geo = useMemo(
    () => new THREE.TorusGeometry(2.7, 0.22, 20, 80, arc),
    [arc]
  );
  // Outer group centres the arc on the front (+Z); inner group lays the
  // torus flat into the XZ plane. Nested groups keep the order explicit.
  return (
    <group position={[0, upper ? 0.78 : -0.78, upper ? 0.12 : -0.12]} rotation={[0, Math.PI / 2 - arc / 2, 0]}>
      <group rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.92]}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial
            color="#D97789"
            roughness={0.35}
            clearcoat={0.6}
            clearcoatRoughness={0.4}
            envMapIntensity={0.7}
          />
        </mesh>
        {/* round caps over the torus ends */}
        <mesh position={[2.7, 0, 0]}>
          <sphereGeometry args={[0.22, 20, 16]} />
          <meshPhysicalMaterial color="#D97789" roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.4} />
        </mesh>
        <mesh position={[-2.66, 0.42, 0]}>
          <sphereGeometry args={[0.22, 20, 16]} />
          <meshPhysicalMaterial color="#D97789" roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function Jaw({ selectedFdi, onSelect }) {
  const geos = useToothGeometries();
  const group = useRef();
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.16;
  });
  const upper = archPositions(UPPER, true);
  const lower = archPositions(LOWER, false);
  return (
    <group ref={group} scale={0.9}>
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
      <div className="h-[420px] md:h-[520px] touch-none select-none">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.6, 6.4], fov: 36 }}
          gl={{ antialias: true, toneMappingExposure: 1.4 }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.4} />
          <directionalLight position={[-6, 3, -3]} intensity={0.5} />
          <directionalLight position={[0, 1, 8]} intensity={1.1} />
          <Suspense fallback={null}>
            <Jaw selectedFdi={selectedFdi} onSelect={onSelect} />
            <Environment resolution={256} frames={1}>
              <Lightformer intensity={2.5} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
              <Lightformer intensity={1.5} position={[-5, 1, 4]} scale={[6, 2, 1]} />
              <Lightformer intensity={1.2} position={[5, 0, 4]} scale={[6, 2, 1]} />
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
