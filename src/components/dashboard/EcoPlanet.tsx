import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface BuildingProps {
  position: [number, number, number];
  height: number;
  isOptimized: boolean;
  delay: number;
}

function Building({ position, height, isOptimized, delay }: BuildingProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  const pollutedColor = new THREE.Color('#8B6914');
  const cleanColor = new THREE.Color('#22c55e');
  const targetColor = isOptimized ? cleanColor : pollutedColor;
  
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, 0.02);
      materialRef.current.emissiveIntensity = isOptimized 
        ? 0.3 + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.1 
        : 0.05;
    }
    if (meshRef.current && isOptimized) {
      meshRef.current.scale.y = THREE.MathUtils.lerp(
        meshRef.current.scale.y,
        1 + Math.sin(state.clock.elapsedTime + delay) * 0.05,
        0.05
      );
    }
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={[0.15, height, 0.15]} />
      <meshStandardMaterial
        ref={materialRef}
        color={pollutedColor}
        emissive={isOptimized ? cleanColor : pollutedColor}
        emissiveIntensity={0.05}
        roughness={0.4}
        metalness={0.3}
      />
    </mesh>
  );
}

interface TreeProps {
  position: [number, number, number];
  visible: boolean;
  delay: number;
}

function Tree({ position, visible, delay }: TreeProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const targetScale = visible ? 1 : 0;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.03)
      );
      if (visible) {
        groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.1;
      }
    }
  });

  return (
    <group ref={groupRef} position={position} scale={0}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <coneGeometry args={[0.06, 0.15, 8]} />
        <meshStandardMaterial color="#16a34a" emissive="#22c55e" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.02, 0.06, 8]} />
        <meshStandardMaterial color="#854d0e" />
      </mesh>
    </group>
  );
}

interface PlanetProps {
  optimizationLevel: number;
}

function Planet({ optimizationLevel }: PlanetProps) {
  const planetRef = useRef<THREE.Group>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  
  const buildings = useMemo(() => {
    const items: { position: [number, number, number]; height: number; delay: number }[] = [];
    const count = 24;
    
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.6 + Math.PI * 0.2;
      const radius = 1.02;
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      
      items.push({
        position: [x, y, z],
        height: 0.1 + Math.random() * 0.2,
        delay: i * 0.3,
      });
    }
    return items;
  }, []);

  const trees = useMemo(() => {
    const items: { position: [number, number, number]; delay: number }[] = [];
    const count = 40;
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const radius = 1.01;
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      
      items.push({
        position: [x, y, z],
        delay: i * 0.2,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.001;
    }
    if (atmosphereRef.current) {
      const material = atmosphereRef.current.material as THREE.MeshBasicMaterial;
      const targetOpacity = 0.1 + optimizationLevel * 0.15;
      material.opacity = THREE.MathUtils.lerp(material.opacity, targetOpacity, 0.02);
    }
  });

  const planetColor = useMemo(() => {
    const polluted = new THREE.Color('#4a5568');
    const clean = new THREE.Color('#166534');
    return polluted.lerp(clean, optimizationLevel);
  }, [optimizationLevel]);

  const optimizedCount = Math.floor(buildings.length * optimizationLevel);
  const treesVisible = Math.floor(trees.length * optimizationLevel);

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={planetRef}>
        {/* Core planet */}
        <Sphere args={[1, 64, 64]} castShadow receiveShadow>
          <meshStandardMaterial
            color={planetColor}
            roughness={0.8}
            metalness={0.1}
          />
        </Sphere>
        
        {/* Atmosphere glow */}
        <Sphere ref={atmosphereRef} args={[1.15, 32, 32]}>
          <meshBasicMaterial
            color="#22c55e"
            transparent
            opacity={0.1}
            side={THREE.BackSide}
          />
        </Sphere>
        
        {/* Buildings */}
        {buildings.map((building, i) => {
          const pos = new THREE.Vector3(...building.position);
          const lookAtTarget = new THREE.Vector3(0, 0, 0);
          const quaternion = new THREE.Quaternion();
          const matrix = new THREE.Matrix4();
          matrix.lookAt(pos, lookAtTarget, new THREE.Vector3(0, 1, 0));
          quaternion.setFromRotationMatrix(matrix);
          
          return (
            <group key={i} position={building.position} quaternion={quaternion}>
              <group rotation={[Math.PI / 2, 0, 0]}>
                <Building
                  position={[0, building.height / 2, 0]}
                  height={building.height}
                  isOptimized={i < optimizedCount}
                  delay={building.delay}
                />
              </group>
            </group>
          );
        })}
        
        {/* Trees */}
        {trees.map((tree, i) => {
          const pos = new THREE.Vector3(...tree.position);
          const lookAtTarget = new THREE.Vector3(0, 0, 0);
          const quaternion = new THREE.Quaternion();
          const matrix = new THREE.Matrix4();
          matrix.lookAt(pos, lookAtTarget, new THREE.Vector3(0, 1, 0));
          quaternion.setFromRotationMatrix(matrix);
          
          return (
            <group key={`tree-${i}`} position={tree.position} quaternion={quaternion}>
              <group rotation={[Math.PI / 2, 0, 0]}>
                <Tree
                  position={[0, 0.02, 0]}
                  visible={i < treesVisible}
                  delay={tree.delay}
                />
              </group>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

interface EcoPlanetProps {
  optimizationLevel: number;
}

export function EcoPlanet({ optimizationLevel }: EcoPlanetProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a1410']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#22c55e" />
        
        {/* Stars background */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        {/* Main planet */}
        <Planet optimizationLevel={optimizationLevel} />
        
        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={8}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
}
