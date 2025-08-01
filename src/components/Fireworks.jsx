import { useRef } from 'react'
import { degToRad } from 'three/src/math/MathUtils.js'
import { VFXEmitter } from 'wawa-vfx'
import { useFireworks } from '../hooks/useFireworks.js'

export const Fireworks = () => {
    const fireworks = useFireworks((state) => state.fireworks)

    return fireworks.map((firework) => (
        <Firework key={firework.id} {...firework} />
        
    ))

    
}

const Firework = ({ id, velocity, delay, position, color }) => {
    const ref = useRef()
    return (
        <>
            <group ref={ref} position={position}>
                <VFXEmitter
                    emitter='firework-particles'
                    settings={{
                        nbParticles: 5000,
                        delay: delay,
                        spawnMode: 'burst',
                        colorStart: color,
                        particlesLifetime: [0.1, 2],
                        size: [0.01, 0.4],
                        startPositionMin: [-0.1, -0.1, -0.1],
                        startPositionMax: [0.1, 0.1, 0.1],
                        directionMin: [-1, -1, -1],
                        directionMax: [1, 1, 1],
                        startRotationMin: [degToRad(-90), 0, 0],
                        startRotationMax: [degToRad(90), 0, 0],
                        rotationSpeedMin: [0, 0, 0],
                        rotationSpeedMax: [3, 3, 3],
                        speed: [1, 12],
                    }}
                />
            </group>
        </>
    )
}