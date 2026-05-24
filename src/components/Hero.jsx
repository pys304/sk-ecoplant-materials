import { SKContainer, SKEyebrow, SKButton } from './Primitives'

const STATS = [
  { num: '4',  unit: '자회사',     label: '반도체·OLED 첨단 소재 전문' },
  { num: '6',  unit: '대 우선순위', label: '안전·윤리·보안·품질·수율·생산성' },
  { num: '15', unit: '+ 제품군',   label: '식각가스부터 OLED 소재까지' },
  { num: '3',  unit: '국 R&D',    label: '한국·일본·중국 협력 네트워크' },
]

export default function Hero() {
  return (
    <section style={{
      position: 'relative', overflow: 'hidden',
      background: 'var(--brand-black)', color: '#fff',
      minHeight: 720,
    }}>
      {/* Subtle grid texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
      }}/>

      <SKContainer style={{
        position: 'relative',
        paddingTop: 120, paddingBottom: 96,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        minHeight: 720,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <SKEyebrow tone="dark">SK ECOPLANT MATERIALS</SKEyebrow>
          <span style={{
            fontFamily: 'var(--font-en)', fontSize: 12, fontWeight: 600,
            letterSpacing: '0.16em', color: 'var(--gray-400)',
          }}>SEOUL · KOREA</span>
        </div>

        <div style={{ marginTop: 80 }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 7vw, 112px)',
            fontWeight: 800, lineHeight: 1, letterSpacing: '-0.045em',
            margin: 0, color: '#fff', maxWidth: 1100,
          }}>
            국내 Top 종합 반도체 소재 회사를 넘어<br/>
            Global Top 소재 기술 전문 회사로<span style={{ color: 'var(--brand-red)' }}>.</span>
          </h1>

          <div style={{
            marginTop: 48, display: 'grid',
            gridTemplateColumns: '1fr auto', gap: 64, alignItems: 'end',
          }}>
            <p style={{
              fontSize: 19, lineHeight: 1.6,
              color: 'var(--gray-300)', margin: 0, maxWidth: 640,
              letterSpacing: '-0.015em',
            }}>
              4개의 자회사를 통해 반도체 및 OLED 첨단 소재를 개발하고 생산합니다.
              신제품을 적기에 선보이고 탁월한 제조 경쟁력을 발휘하기 위해 전 구성원이 VWBE하고 있습니다.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <SKButton variant="onDarkSolid" size="lg" arrow="→">사업 살펴보기</SKButton>
              <SKButton variant="onDark" size="lg">회사 소개</SKButton>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div style={{
          marginTop: 80, paddingTop: 32,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              padding: '0 28px', position: 'relative',
              borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
            }}>
              <span style={{
                position: 'absolute', left: i > 0 ? 28 : 0, top: -32,
                width: 18, height: 2, background: 'var(--brand-red)', display: 'block',
              }}/>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 800,
                lineHeight: 1, letterSpacing: '-0.04em', color: '#fff',
                display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 16,
              }}>
                {s.num}
                <span style={{
                  fontSize: 17, fontWeight: 700, color: 'var(--gray-400)',
                  letterSpacing: '-0.015em',
                }}>{s.unit}</span>
              </div>
              <div style={{ marginTop: 10, fontSize: 13, color: 'var(--gray-400)', lineHeight: 1.5 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </SKContainer>
    </section>
  )
}
