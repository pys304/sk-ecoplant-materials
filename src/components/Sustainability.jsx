import { SKContainer, SKSectionTitle, SKArrow } from './Primitives'

const ESG = [
  { num: '01', tag: '환경', title: 'ENVIRONMENT',
    bullets: ['그린사업장 구축', '친환경 제품/서비스 지속 확대'] },
  { num: '02', tag: '사회', title: 'SOCIAL',
    bullets: ['안전하고 건강한 사업장 구축', '지속가능한 공급망 관리', '지역사회 상생'] },
  { num: '03', tag: '거버넌스', title: 'GOVERNANCE',
    bullets: ['이사회 운영체계 구축', 'Global Standard 수준의 윤리·준법경영'] },
]

export default function Sustainability() {
  return (
    <section style={{
      background: 'var(--brand-black)', color: '#fff',
      padding: '128px 0', position: 'relative', overflow: 'hidden',
    }}>
      <SKContainer style={{ position: 'relative' }}>
        <SKSectionTitle tone="dark"
          eyebrow="SUSTAINABILITY"
          title="ESG 선도기업으로서"
          subtitle="어떠한 조건과 환경에서도 성장을 멈추지 않는 회사가 되기 위해, 환경·사회·거버넌스 영역에서 책임을 다하고 있습니다."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {ESG.map(item => (
            <div key={item.num} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 'var(--r-md)', padding: 36,
              minHeight: 320, display: 'flex', flexDirection: 'column',
            }}>
              <div style={{ width: 22, height: 2, background: 'var(--brand-red)', marginBottom: 24 }}/>
              <div style={{
                fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.16em', color: 'var(--gray-400)', marginBottom: 12,
              }}>{item.num} · {item.title}</div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800,
                margin: '0 0 28px', color: '#fff', letterSpacing: '-0.025em',
              }}>{item.tag}</h3>
              <ul style={{
                listStyle: 'none', padding: 0, margin: 0,
                display: 'flex', flexDirection: 'column', gap: 10,
                flex: 1,
              }}>
                {item.bullets.map(b => (
                  <li key={b} style={{
                    fontSize: 14, lineHeight: 1.55, color: 'var(--gray-300)',
                    paddingLeft: 16, position: 'relative', letterSpacing: '-0.01em',
                  }}>
                    <span style={{
                      position: 'absolute', left: 0, top: 9,
                      width: 6, height: 6, borderRadius: 999, background: 'var(--gray-400)',
                      display: 'block',
                    }}/>
                    {b}
                  </li>
                ))}
              </ul>
              <a href="#" style={{
                marginTop: 24, fontSize: 13, fontWeight: 700, color: '#fff',
                textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
                letterSpacing: '-0.015em',
              }}>
                자세히 보기 <SKArrow size={16}/>
              </a>
            </div>
          ))}
        </div>
      </SKContainer>
    </section>
  )
}
