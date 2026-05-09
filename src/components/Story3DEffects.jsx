import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// === UNIVERSAL MOUSE REPULSION HOOK ===
// Captures global mouse movements (bypassing pointer-events: none on canvas)
// and mathematically repels 3D objects away from the cursor.
function useMouseRepulsion(groupRef) {
  const mouseRef = useRef(new THREE.Vector2(-9999, -9999));

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Convert normalized mouse coordinates to world space coordinates
    // Camera is at [0,0,5] with FOV 75.
    const height = Math.tan(THREE.MathUtils.degToRad(75 / 2)) * 5 * 2;
    const width = height * state.viewport.aspect;
    
    const mouseX = mouseRef.current.x * (width / 2);
    const mouseY = mouseRef.current.y * (height / 2);

    groupRef.current.children.forEach((mesh) => {
       const dx = mesh.position.x - mouseX;
       const dy = mesh.position.y - mouseY;
       // We ignore Z distance because we want a 2D repel effect across the screen plane
       const dist = Math.sqrt(dx * dx + dy * dy);
       
       const repelRadius = 3.5; // How far away the objects scatter
       
       if (dist < repelRadius && dist > 0.01) {
          const force = (repelRadius - dist) * 0.15; // Smooth, buttery push
          mesh.position.x += (dx / dist) * force;
          mesh.position.y += (dy / dist) * force;
       }
    });
  });
}

// === HELPER SHAPES ===

// 1. Romance: Falling Autumn Leaves & Hearts
function RomanceEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  // Create a heart shape procedurally
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.25, y + 0.25);
    shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
    shape.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
    shape.bezierCurveTo(x - 0.30, y + 0.55, x - 0.10, y + 0.77, x + 0.25, y + 0.95);
    shape.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
    shape.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
    shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
    return shape;
  }, []);

  const extrudeSettings = { depth: 0.1, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };

  const particles = useMemo(() => Array.from({ length: 30 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, Math.random() * 10, (Math.random() - 0.5) * 5],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: Math.random() * 0.3 + 0.2,
    speed: Math.random() * 0.02 + 0.01,
    spin: Math.random() * 0.05
  })), []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.position.y -= particles[i].speed;
        mesh.rotation.x += particles[i].spin;
        mesh.rotation.y += particles[i].spin;
        if (mesh.position.y < -5) mesh.position.y = 5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={props.scale}>
          <extrudeGeometry args={[heartShape, extrudeSettings]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#ff4757" : "#ff7f50"} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

// 2. Fantasy: Glowing Crystals
function FantasyEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const crystals = useMemo(() => Array.from({ length: 15 }).map(() => ({
    position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: [Math.random() * 0.2 + 0.1, Math.random() * 0.8 + 0.4, Math.random() * 0.2 + 0.1],
    speed: Math.random() * 0.01,
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.children.forEach((mesh) => {
        mesh.rotation.x += 0.01;
        mesh.rotation.z += 0.005;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {crystals.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={props.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#00d2d3" emissive="#00d2d3" emissiveIntensity={0.8} transparent opacity={0.8} wireframe={i % 3 === 0} />
        </mesh>
      ))}
    </group>
  );
}

// 3. Sci-Fi: Asteroids
function SciFiEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const asteroids = useMemo(() => Array.from({ length: 40 }).map(() => ({
    position: [(Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 8 - 2],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: Math.random() * 0.5 + 0.1,
    spin: [Math.random() * 0.02, Math.random() * 0.02, Math.random() * 0.02]
  })), []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.rotation.x += asteroids[i].spin[0];
        mesh.rotation.y += asteroids[i].spin[1];
        mesh.position.z += 0.01;
        if (mesh.position.z > 5) mesh.position.z = -10;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {asteroids.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={props.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#576574" roughness={0.9} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// 4. Adventure: Gold Coins
function AdventureEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const coins = useMemo(() => Array.from({ length: 25 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, Math.random() * 10, (Math.random() - 0.5) * 6],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
    speed: Math.random() * 0.03 + 0.01,
  })), []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.position.y -= coins[i].speed;
        mesh.rotation.z += 0.05; // spinning like a coin
        if (mesh.position.y < -5) mesh.position.y = 5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {coins.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation}>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
          <meshStandardMaterial color="#feca57" metalness={1} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// 5. Comedy: Pancakes
function ComedyEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const pancakes = useMemo(() => Array.from({ length: 15 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, Math.random() * 10, (Math.random() - 0.5) * 4],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    speed: Math.random() * 0.05 + 0.02,
  })), []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.position.y -= pancakes[i].speed;
        mesh.rotation.x += 0.02;
        mesh.rotation.y += 0.05;
        if (mesh.position.y < -5) mesh.position.y = 5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {pancakes.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 16]} />
          <meshStandardMaterial color="#e1b12c" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// 6. Thriller: Shattered Glass
function ThrillerEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const shards = useMemo(() => Array.from({ length: 40 }).map(() => ({
    position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: [Math.random() * 0.5 + 0.1, Math.random() * 0.1, Math.random() * 0.5 + 0.1],
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh) => {
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.02;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {shards.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={props.scale}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial transmission={0.9} opacity={1} metalness={0} roughness={0} clearcoat={1} color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

// 7. Horror: Pulsing Blood Orbs
function HorrorEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const orbs = useMemo(() => Array.from({ length: 20 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4],
    baseScale: Math.random() * 0.3 + 0.1,
    offset: Math.random() * Math.PI * 2,
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        const scale = orbs[i].baseScale + Math.sin(state.clock.elapsedTime * 3 + orbs[i].offset) * 0.1;
        mesh.scale.set(scale, scale, scale);
        mesh.position.y += Math.sin(state.clock.elapsedTime + orbs[i].offset) * 0.01;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {orbs.map((props, i) => (
        <mesh key={i} position={props.position}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#8b0000" emissive="#300000" roughness={0.1} metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// 8. Children's: Golden Stars
function ChildrenEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const starShape = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = 0.5;
    const innerRadius = 0.25;
    for (let i = 0; i < 10; i++) {
      const angle = (i * Math.PI) / 5;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      if (i === 0) shape.moveTo(Math.sin(angle) * radius, Math.cos(angle) * radius);
      else shape.lineTo(Math.sin(angle) * radius, Math.cos(angle) * radius);
    }
    return shape;
  }, []);

  const extrudeSettings = { depth: 0.1, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.02, bevelThickness: 0.02 };

  const stars = useMemo(() => Array.from({ length: 20 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 4],
    rotation: [0, 0, Math.random() * Math.PI],
    speed: Math.random() * 0.02 + 0.01,
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.rotation.z += stars[i].speed;
        mesh.position.y += Math.sin(state.clock.elapsedTime * 2 + i) * 0.01;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {stars.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation}>
          <extrudeGeometry args={[starShape, extrudeSettings]} />
          <meshStandardMaterial color="#f6e58d" emissive="#f9ca24" emissiveIntensity={0.5} roughness={0.3} metalness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// 9. Mystery: Abstract Dark Torus Knots
function MysteryEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const objects = useMemo(() => Array.from({ length: 12 }).map(() => ({
    position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: Math.random() * 0.3 + 0.2,
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * -0.05;
      groupRef.current.children.forEach((mesh) => {
        mesh.rotation.x += 0.005;
        mesh.rotation.y += 0.005;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {objects.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={props.scale}>
          <torusKnotGeometry args={[1, 0.3, 64, 8]} />
          <meshStandardMaterial color="#2c3e50" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

// 10. Slice of Life: Coffee Beans
function SliceOfLifeEffect() {
  const groupRef = useRef();
  useMouseRepulsion(groupRef);
  
  const beans = useMemo(() => Array.from({ length: 30 }).map(() => ({
    position: [(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 4],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
  })), []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((mesh, i) => {
        mesh.rotation.x += 0.01;
        mesh.position.y += Math.sin(state.clock.elapsedTime + i) * 0.005;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {beans.map((props, i) => (
        <mesh key={i} position={props.position} rotation={props.rotation} scale={[0.15, 0.2, 0.1]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#3e2723" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

export default function Story3DEffects({ genre }) {
  switch (genre) {
    case 'Romance': return <RomanceEffect />;
    case 'Fantasy': return <FantasyEffect />;
    case 'Science Fiction': return <SciFiEffect />;
    case 'Adventure': return <AdventureEffect />;
    case 'Comedy': return <ComedyEffect />;
    case 'Thriller': return <ThrillerEffect />;
    case 'Horror': return <HorrorEffect />;
    case "Children's Story": return <ChildrenEffect />;
    case 'Mystery': return <MysteryEffect />;
    case 'Slice of Life': return <SliceOfLifeEffect />;
    default: return null;
  }
}
