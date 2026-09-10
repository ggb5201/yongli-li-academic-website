import Link from "next/link";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";
import { heroVisualLabels, primaryNavigation, staticLinkProps } from "@/lib/site";

export function PageTitle({ locale, eyebrow, title, lead }: { locale: Locale; eyebrow: string; title: string; lead?: string }) {
  return <header className="page-title" data-locale={locale}><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}</header>;
}

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const isZh = locale === "zh";
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <Link {...staticLinkProps} className="wordmark" href={`/${locale}`} aria-label="Yongli Li home"><span>YONGLI LI</span><small>李永立</small></Link>
        <nav aria-label="Primary navigation">{primaryNavigation.map((item) => <Link {...staticLinkProps} key={item.slug} href={`/${locale}${item.slug ? `/${item.slug}` : ""}`}>{isZh ? item.zh : item.en}</Link>)}</nav>
        <Link {...staticLinkProps} className="locale-link" href={`/${isZh ? "en" : "zh"}`}>{isZh ? "EN" : "中文"}</Link>
      </div>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div><strong>{profile.name.en}</strong><span>{profile.affiliation.en}</span></div>
      <div><a href={`mailto:${profile.email}`}>{profile.email}</a><span>© {new Date().getFullYear()}</span></div>
    </footer>
  </>;
}

export function NetworkField() {
  return <div className="network-field" aria-hidden="true">
    <i /><i /><i /><i /><i /><i />
    <svg viewBox="0 0 1000 620" preserveAspectRatio="none"><path d="M95 95L300 200L510 110L760 245L915 105M300 200L470 420L760 245L850 500M95 95L210 500L470 420" /></svg>
  </div>;
}

export function ResearchOrb() {
  return <div className="research-orb" role="img" aria-label="Research map: complex networks, financial technology, social network analysis, risk management, data mining, and intelligent decision-making.">
    <p className="orb-kicker">DATA · NETWORKS · DECISIONS</p>
    <span className="orb-label label-one">{heroVisualLabels[0]}</span>
    <span className="orb-label label-two">{heroVisualLabels[1]}</span>
    <span className="orb-label label-three">{heroVisualLabels[2]}</span>
    <span className="orb-label label-four">{heroVisualLabels[3]}</span>
    <span className="orb-label label-five">{heroVisualLabels[4]}</span>
    <span className="orb-label label-six">{heroVisualLabels[5]}</span>
    <svg viewBox="0 0 600 560" aria-hidden="true">
      <defs><pattern id="orbGrid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1d4f72" opacity=".2" /></pattern></defs>
      <g className="orb-detail-layer"><circle cx="300" cy="287" r="171" className="orb-disc" /><circle cx="300" cy="287" r="171" fill="url(#orbGrid)" opacity=".5" /><g className="orb-rings"><ellipse cx="300" cy="287" rx="174" ry="72" /><ellipse cx="300" cy="287" rx="100" ry="172" /><circle cx="300" cy="287" r="144" /><path d="M138 277C235 196 361 184 473 279M151 354C263 414 369 407 458 333M193 151C256 293 362 339 424 421" /></g><g className="orb-lines"><path d="M173 319L236 242L305 309L376 222L449 322L364 387L262 373Z" /><path d="M199 220L305 309L347 157L410 245M236 242L262 373L183 414M305 309L364 387L449 322" /></g><g className="orb-nodes"><circle cx="173" cy="319" r="7" /><circle cx="236" cy="242" r="13" /><circle cx="305" cy="309" r="10" /><circle cx="376" cy="222" r="8" /><circle cx="449" cy="322" r="14" /><circle cx="364" cy="387" r="9" /><circle cx="262" cy="373" r="12" /><circle cx="199" cy="220" r="5" /><circle cx="347" cy="157" r="7" /><circle cx="410" cy="245" r="5" /><circle cx="183" cy="414" r="6" /><circle cx="474" cy="175" r="5" /><circle cx="455" cy="412" r="6" /></g></g>
      <g className="orb-mobile-layer"><circle cx="300" cy="287" r="142" className="orb-disc" /><ellipse cx="300" cy="287" rx="146" ry="62" className="orb-mobile-ring" /><path className="orb-mobile-line" d="M190 321L246 245L308 307L376 239L430 320L350 373L262 358Z" /><g className="orb-nodes"><circle cx="190" cy="321" r="7" /><circle cx="246" cy="245" r="12" /><circle cx="308" cy="307" r="10" /><circle cx="376" cy="239" r="8" /><circle cx="430" cy="320" r="13" /><circle cx="350" cy="373" r="8" /><circle cx="262" cy="358" r="10" /></g></g>
    </svg>
    <div className="orb-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    <p className="orb-caption">From Data to Insight<br />From Networks to Better Decisions</p>
  </div>;
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link {...staticLinkProps} className="arrow-link" href={href}>{children}<span aria-hidden>↗</span></Link>;
}
