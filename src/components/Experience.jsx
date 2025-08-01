import { CameraControls, Float, Gltf, Stats } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef } from "react";
import { VFXEmitter, VFXParticles } from 'wawa-vfx'
import { Fireworks } from './Fireworks.jsx';


export const Experience = () => {
  const controls = useRef();

  return (
      <>
          <VFXParticles
              name='firework-particles'
              settings={{
                  nbPartiles: 100000,
                  gravity: [0, -9.8, 0],
                  renderMode: 'billboard',
                  intensity: 3,
              }}
          />
          
          
          <Stats />
          <CameraControls ref={controls} />
          <directionalLight position={[1, 0.5, -10]} intensity={2} color='#ffe7ba' />

          <Float speed={0.6} rotationIntensity={2} position-x={4} floatIntensity={2}>
              <Fireworks />
              <Gltf src='/models/SkyIsland.glb' />
          </Float>

          <EffectComposer>
              <Bloom intensity={1.2} luminanceThreshold={1} mipmapBlur />
          </EffectComposer>
      </>
  )
};
