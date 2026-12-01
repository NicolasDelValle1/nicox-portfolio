
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function Sphere() {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh scale={1.65}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          roughness={0.16}
          metalness={0.85}
          distort={0.35}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function Orb() {
  return (
    <div className="orb-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={35} color="#a78bfa" />
        <pointLight position={[-3, -2, 2]} intensity={20} color="#4f46e5" />
        <Sphere />
      </Canvas>
    </div>
  );
}
