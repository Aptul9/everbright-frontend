import { Brand } from '@/components/navbar/Brand'
import { Policy } from './Policy'
import { cookieContent, privacyContent } from './policy-data'

export function Footer() {
  return (
    <footer>
      <Brand />
      <p>
        Everbright S.r.l.s.
        <br />
        Via Castromurro 39, 87021 Belvedere Marittimo (CS)
      </p>
      <p>
        P.IVA 03943760789
        <br />
        REA CS-267446
      </p>
      <div>
        <Policy label="Privacy" title="Privacy policy">
          {privacyContent}
        </Policy>
        <Policy label="Cookie" title="Cookie policy">
          {cookieContent}
        </Policy>
      </div>
    </footer>
  )
}
