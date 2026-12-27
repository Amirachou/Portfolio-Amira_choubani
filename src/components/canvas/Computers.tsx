import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../layout/Loader";

const Computers: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");

  return (
    <mesh>
      <hemisphereLight intensity={1} groundColor="#17243a" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1.8}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight position={[4, 5, 8]} color="#d8f6ff" intensity={4.5} distance={35} />
      <pointLight position={[-5, 1, 3]} color="#829cff" intensity={1.5} distance={24} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.52 : 0.66}
        position={isMobile ? [0, -2, -2.2] : [0, -3.2, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Add a listener for changes to the screen size
    const mediaQuery = window.matchMedia("(max-width: 500px)");

    // Set the initial value of the `isMobile` state variable
    setIsMobile(mediaQuery.matches);

    // Define a callback function to handle changes to the media query
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    // Add the callback function as a listener for changes to the media query
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    // Remove the listener when the component is unmounted
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      className="computer-canvas"
      frameloop="always"
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: isMobile ? [15, 4, 9] : [16, 3, 10],
        fov: isMobile ? 40 : 34,
      }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.7}
          enableDamping
          dampingFactor={0.08}
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2 + Math.PI / 6}
          minPolarAngle={Math.PI / 2 - Math.PI / 6}
        />
        <Computers isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
