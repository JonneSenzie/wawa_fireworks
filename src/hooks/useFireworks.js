import { randFloat, randInt } from 'three/src/math/MathUtils.js'
import { create } from "zustand"

const colors = [
    ['skyblue', 'pink'],
    ['orange', 'yellow'],
    ['green', 'teal'],
    ['mediumpurple', 'indigo'],
    ['#ff9fed', '#e885ff', '#ff85b2', '#d69eff'],
]

const useFireworks = create((set, get) => {
    return {
        fireworks: [],
        addFirework: () => {
            set((state) => {
                return {
                    fireworks: [
                        ...state.fireworks,
                        {
                            id: `${Date.now()}-${randInt(0, 100)}-${state.fireworks.length}`,
                            position: [0, 0, 0],
                            velocity: [randFloat(-8, 8), randFloat(5, 10), randFloat(-8, 8)],
                            delay: randFloat(0.8, 2),
                            color: colors[randInt(0, colors.length - 1)],
                            time: Date.now(),
                        },
                    ],
                }
            })
            setTimeout(() => {
                set((state) => ({
                    fireworks: state.fireworks.filter(
                        (firework) => Date.now() - firework.time < 4000 // Max delay of 2 seconds +  Max lifetime of particles of 2 seconds
                    ),
                }))
            }, 4000)
        },
    }
})

export { useFireworks }
