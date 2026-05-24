export const SKButton = ({ variant = 'primary', size = 'md', children, href, onClick, arrow }) => {
  const styles = {
    base: {
      display: 'inline-flex', alignItems: 'center', gap: 8,
      fontFamily: 'var(--font-body)', fontWeight: 800, lineHeight: 1,
      borderRadius: 999, cursor: 'pointer',
      textDecoration: 'none', transition: 'all .2s var(--ease-standard)',
      border: 'none', whiteSpace: 'nowrap', letterSpacing: '-0.02em',
    },
    sizes: {
      sm: { padding: '8px 14px', fontSize: 13 },
      md: { padding: '11px 18px', fontSize: 14 },
      lg: { padding: '14px 22px', fontSize: 15 },
    },
    variants: {
      primary:     { background: 'var(--brand-black)', color: '#fff' },
      secondary:   { background: 'transparent', color: 'var(--fg-1)', border: '1.5px solid var(--brand-black)' },
      ghost:       { background: 'transparent', color: 'var(--fg-1)' },
      onDarkSolid: { background: '#fff', color: 'var(--brand-black)' },
      onDark:      { background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.4)' },
    },
  }
  const style = { ...styles.base, ...styles.sizes[size], ...styles.variants[variant] }
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} onClick={onClick} style={style}>
      {children}
      {arrow && <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: '1.1em' }}>{arrow}</span>}
    </Tag>
  )
}

export const SKEyebrow = ({ children, tone = 'light', style }) => (
  <div style={{
    fontFamily: 'var(--font-en)', fontSize: 12, fontWeight: 800,
    letterSpacing: '0.16em', textTransform: 'uppercase',
    color: tone === 'dark' ? '#fff' : 'var(--fg-1)',
    display: 'inline-flex', alignItems: 'center', gap: 12, ...style,
  }}>
    <span style={{ width: 22, height: 1.5, background: 'var(--brand-red)', display: 'inline-block' }}/>
    {children}
  </div>
)

export const SKSectionTitle = ({ eyebrow, title, subtitle, tone = 'light', maxWidth = 880 }) => {
  const titleColor = tone === 'dark' ? '#fff' : 'var(--fg-1)'
  const subColor   = tone === 'dark' ? 'var(--gray-300)' : 'var(--fg-2)'
  return (
    <div style={{ marginBottom: 64, maxWidth }}>
      {eyebrow && <SKEyebrow tone={tone} style={{ marginBottom: 24 }}>{eyebrow}</SKEyebrow>}
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(36px, 4.2vw, 64px)',
        fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.035em',
        margin: 0, color: titleColor,
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          marginTop: 20, fontSize: 18, lineHeight: 1.6,
          color: subColor, maxWidth: 640, letterSpacing: '-0.015em',
        }}>{subtitle}</p>
      )}
    </div>
  )
}

export const SKContainer = ({ children, style }) => (
  <div style={{
    maxWidth: 1280, margin: '0 auto',
    padding: '0 40px', boxSizing: 'border-box', ...style,
  }}>{children}</div>
)

export const SKArrow = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block' }}>
    <line x1="3" y1="12" x2="20" y2="12"/>
    <polyline points="13 5 20 12 13 19"/>
  </svg>
)
