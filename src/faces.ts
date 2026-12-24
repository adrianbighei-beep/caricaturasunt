// Omuleți desenați, fiecare cu alt păr, alți ochi și alt zâmbet.
const HAIR = [
  '<path d="M18 40Q14 12 50 12T82 40Q70 26 50 27T18 40Z" fill="#161616"/>',
  '<path d="M20 38L16 16L30 24L36 6L48 20L60 5L66 22L84 14L80 38Q50 18 20 38Z" fill="var(--lime)"/>',
  '<path d="M16 62Q2 14 50 11T84 62Q82 34 62 28Q34 38 16 62Z" fill="#c8551b"/>',
  '<path d="M28 20V2H72V20M14 21H86" fill="#161616" stroke-width="6"/>',
  '<path d="M48 20Q36 6 46 3M52 20Q56 4 68 7" fill="none"/>',
  '<path d="M20 38Q8 34 16 24Q14 10 30 14Q38 2 50 10Q64 1 72 14Q88 12 84 26Q92 36 80 38Q50 22 20 38Z" fill="#ffc52e"/>',
  '<path d="M20 36Q50 6 80 36Q50 28 20 36Z" fill="#5b38c9"/><circle cx="50" cy="10" r="9" fill="#5b38c9"/>',
]
const EYES = ['<circle cx="37" cy="48" r="4" fill="#161616"/><circle cx="63" cy="48" r="4" fill="#161616"/>', '<circle cx="35" cy="48" r="11" fill="#fff"/><circle cx="65" cy="48" r="11" fill="#fff"/><path d="M46 47H54"/><circle cx="37" cy="49" r="3"/><circle cx="67" cy="49" r="3"/>', '<path d="M30 50Q37 40 44 50M56 50Q63 40 70 50" fill="none"/>']
const MOUTH = ['<path d="M32 70Q50 92 68 70Z" fill="#fff"/>', '<path d="M34 72Q50 84 66 72" fill="none"/>', '<path d="M34 70H66Q62 90 50 90T34 70Z" fill="#a3222f"/><path d="M34 70H66L64 76H36Z" fill="#fff"/>', '<path d="M50 66Q38 60 28 70Q40 76 50 70Q60 76 72 70Q62 60 50 66Z" fill="#161616"/><path d="M42 80Q50 85 58 80" fill="none"/>']
const NOSE = ['M50 50Q60 64 48 64', 'M52 50Q38 68 54 66', 'M48 52Q70 62 48 66']
const SKIN = ['#ffd9b8', '#f2b98c', '#ffe6cf', '#c98a5b']
export const face = (n: number) => `<svg viewBox="0 0 100 104" fill="none" stroke="#161616" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${['M50 18C82 18 86 44 80 68C76 90 64 100 50 100S24 90 20 68C14 44 18 18 50 18Z', 'M50 20C74 20 80 40 78 58C88 80 70 98 50 98S12 80 22 58C20 40 26 20 50 20Z'][n % 2]}" fill="${SKIN[n % 4]}"/>${HAIR[n % 7]}<g class="eyes">${EYES[(n * 2 + (n >> 2)) % 3]}</g><path d="${NOSE[n % 3]}"/><g class="mouth">${MOUTH[(n * 3 + (n >> 3)) % 4]}</g></svg>`
