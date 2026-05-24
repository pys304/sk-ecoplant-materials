const links = [
  { key: 'company',    label: '회사소개' },
  { key: 'business',   label: '사업정보' },
  { key: 'sustain',    label: '지속가능경영' },
  { key: 'investor',   label: '투자정보' },
  { key: 'subsidiary', label: '자회사' },
]

export default function Header({ activeKey = 'business' }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderBottom: '1px solid rgba(15,23,42,0.05)',
      height: 72,
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', height: '100%',
        padding: '0 40px', display: 'flex', alignItems: 'center', gap: 32,
      }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <img src="/assets/logo.gif" alt="SK Ecoplant Materials"
            style={{ height: 36, display: 'block' }}/>
        </a>
        <nav style={{ display: 'flex', gap: 28, flex: 1 }}>
          {links.map(l => (
            <a key={l.key} href="#" style={{
              fontSize: 14, fontWeight: activeKey === l.key ? 700 : 600,
              color: activeKey === l.key ? 'var(--brand-black)' : 'var(--fg-2)',
              textDecoration: 'none', position: 'relative', padding: '6px 0',
              letterSpacing: '-0.02em', whiteSpace: 'nowrap',
            }}>
              {l.label}
              {activeKey === l.key && (
                <span style={{
                  position: 'absolute', left: '50%', bottom: -2, transform: 'translateX(-50%)',
                  width: 5, height: 5, borderRadius: 999, background: 'var(--brand-red)',
                  display: 'block',
                }}/>
              )}
            </a>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexShrink: 0 }}>
          <a href="#" style={{ fontSize: 13, color: 'var(--fg-2)', textDecoration: 'none', fontWeight: 500 }}>인재채용</a>
          <a href="#" style={{ fontSize: 13, color: 'var(--fg-2)', textDecoration: 'none', fontWeight: 500 }}>고객지원</a>
          <span style={{
            fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.04em', color: 'var(--fg-3)',
          }}>
            <b style={{ color: 'var(--brand-black)', fontWeight: 800 }}>KOR</b>·ENG·JPN
          </span>
        </div>
      </div>
    </header>
  )
}
