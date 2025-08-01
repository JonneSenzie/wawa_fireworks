import { create } from 'zustand'

export const useVFX = create((set, get) => ({
    emitters: {},
    registerEmitter: (name, emitFn) =>
        set((state) => ({
            emitters: { ...state.emitters, [name]: emitFn },
        })),
    unregisterEmitter: (name) =>
        set((state) => {
            const newEmitters = { ...state.emitters }
            delete newEmitters[name]
            return { emitters: newEmitters }
        }),
    emit: (name, count, setup) => {
        const emitter = get().emitters[name]
        if (emitter) emitter(count, setup)
    },
}))
