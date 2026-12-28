// Alegerile din configurator, folosite și de formularul de contact, ca să plece împreună cu cererea.
import { useSyncExternalStore } from 'react'
import { FRAMES, MODELS } from './offers'
export type Choice = { id: string; people: number; level: number; frame: string }
const START: Choice = { id: 'color-personalizata', people: 1, level: 5, frame: 'fara' }
let now = START
const subs = new Set<() => void>()
export const choose = (c: Partial<Choice>) => { now = { ...now, ...c }; subs.forEach(f => f()) }
export const useChoice = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => now, () => START)
export const loud = (n: number) => `${n} din 10, ${n < 4 ? 'puțin' : n < 7 ? 'mediu' : n < 9 ? 'tare' : 'foarte tare'}`
export function summary(c: Choice) {
  const m = MODELS.find(x => x.id === c.id)!, f = FRAMES.find(x => x.id === c.frame)!, who = c.people === 1 ? '1 personaj' : `${c.people} personaje`
  // Rama se plătește pentru fiecare personaj, ca și caricatura.
  const lei = (f.lei * c.people).toLocaleString('ro-RO'), calc = c.people > 1 ? ` (${c.people} × ${f.lei} lei)` : ''
  const total = `${(m.price * c.people).toLocaleString('ro-RO')} €${f.lei ? ` + ramă ${lei} lei` : ''}`
  return { m, f, who, total, lei, calc, text: `Model: ${m.name}\nPersonaje: ${c.people}\nCât de tare să fie caricatura: ${loud(c.level)}\n${f.name}${f.lei ? `: ${lei} lei${calc}` : ''}\nPreț: ${total}` }
}
