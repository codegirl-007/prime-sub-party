import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Scene from './Scene';

function App() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 8, 12], fov: 75 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 15, 50]} />
      
      <ambientLight intensity={0.2} />
      
      <Scene />
      
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={30}
      />
    </Canvas>
  );
}

export default App;
