'use client'

import * as THREE from 'three'
import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  useGLTF,
  Environment,
  ContactShadows,
  OrbitControls
} from '@react-three/drei'
function ExcavatorModel() {
  const { scene } = useGLTF('/models/excavator.glb')
  
  useEffect(() => {
      const box = new THREE.Box3().setFromObject(scene)
      const center = box.getCenter(new THREE.Vector3())
     scene.position.x -= center.x
scene.position.y -= center.y
scene.position.z -= center.z

scene.position.x += 7
scene.position.y -= 0.5
  }, [scene])

  return (
  <primitive
  object={scene}
  scale={50}
  rotation={[0, -0.4, 0]}
/>
  )
}

export default function ExcavatorViewer() {
  return (
    <Canvas
     style={{ background: 'transparent' }}
   camera={{
position: [12, 6, 12],
  fov: 35,
}}  
      
    >

      {/* Main Light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={3}
      />

      {/* Fill Light */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={1.5}
      />
      <spotLight
  position={[5, 10, 5]}
  angle={0.4}
  penumbra={1}
  intensity={2}
  color="#f97316"
/>

      <ambientLight intensity={1} />

      <Environment preset="sunset" />

    
        <ExcavatorModel />

    <ContactShadows
  position={[0, -4.5, 0]}
  opacity={1}
  scale={40}
  blur={4}
  far={20}
/>

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.08}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}