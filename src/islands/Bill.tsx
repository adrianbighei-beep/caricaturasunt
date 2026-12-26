/** Prețul, scris pe o bancnotă desenată, cu portretul lui Adrian. `key` pe preț o face să se întoarcă la schimbare. */
export const Bill = ({ v, big }: { v: number | string; big?: boolean }) => <strong className={big ? 'bill big' : 'bill'}>{v} €</strong>
