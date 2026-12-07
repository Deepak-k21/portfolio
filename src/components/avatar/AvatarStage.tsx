import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import Avatar from "./Avatar";

/** The canvas, lights and pointer tracking around Deepak's avatar. */
const AvatarStage = () => {
  const pointer = useRef({ x: 0, y: 0 });
  const excited = useRef(0);
  const target = useRef(0);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const tick = () => {
      excited.current += (target.current - excited.current) * 0.08;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="avatar-stage"
      onPointerEnter={() => (target.current = 0.6)}
      onPointerLeave={() => (target.current = 0)}
      onPointerDown={() => {
        target.current = 1;
        setTimeout(() => (target.current = 0.6), 700);
      }}
      aria-label="3D avatar of Deepak K that follows your cursor"
      role="img"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 5.4], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[2.5, 3, 3]} intensity={2.8} color="#fff1e4" castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-3, 1.5, -2]} intensity={2.4} color="#8b5cf6" />
        <directionalLight position={[3, 0.5, -2.5]} intensity={1.6} color="#22d3ee" />
        <Suspense fallback={null}>
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2} position={[0, 3, 3]} scale={[6, 2, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={1.5} position={[-4, 0, 1]} scale={[2, 6, 1]} color="#a78bfa" />
            <Lightformer form="rect" intensity={1.2} position={[4, 0, 1]} scale={[2, 6, 1]} color="#67e8f9" />
          </Environment>
        </Suspense>
        <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.25} floatingRange={[-0.03, 0.03]}>
          <Avatar pointer={pointer} excited={excited} />
        </Float>
        <ContactShadows position={[0, -1.86, 0]} opacity={0.45} scale={5} blur={2.6} far={2} color="#1a0b2e" />
      </Canvas>
    </div>
  );
};

export default AvatarStage;
