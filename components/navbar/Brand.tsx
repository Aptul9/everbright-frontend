import Image from 'next/image'

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Everbright, inizio pagina">
      <Image src="/mark.png" alt="" width={40} height={40} />
      <span>Everbright</span>
    </a>
  )
}
