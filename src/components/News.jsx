import { useState } from 'react'
import { SKContainer, SKEyebrow, SKButton, SKArrow } from './Primitives'

const NEWS = [
  { date: '2025.12.04', title: 'SK에코플랜트 머티리얼즈, 2026년 임원 인사 및 조직개편 시행',
    excerpt: "AI 기반 'O/I 2.0' 본격화, 현장 실행력·전문성 강화로 미래 성장동력 확보", tag: 'COMPANY' },
  { date: '2024.12.05', title: 'SK(주) 머티리얼즈, 2025년 임원 인사 및 조직개편 시행',
    excerpt: '반도체 소재 Biz.의 질적 성장과 본원적 경쟁력 강화에 집중.', tag: 'COMPANY' },
  { date: '2024.06.21', title: "SK머티리얼즈 제이엔씨·日이데미츠 코산, 'OLED 재료 기술' 손잡다",
    excerpt: '이데미츠 어드밴스트머티리얼즈 코리아와 OLED 재료 협력 강화.', tag: 'OLED' },
  { date: '2024.03.04', title: '"협력사는 기업 경쟁력 강화의 동반자" 2024년 파트너스 데이',
    excerpt: '청주 글로스터 호텔에서 파트너스 데이 — 협력사 70여 곳 참석.', tag: 'ESG' },
]

function NewsRow({ item, last }) {
  const [hover, setHover] = useState(false)
  return (
    <a href="#"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: '120px 110px 1fr auto',
        gap: 32, alignItems: 'center',
        padding: '28px 0',
        borderBottom: last ? 'none' : '1px solid var(--border-1)',
        textDecoration: 'none', cursor: 'pointer',
        transition: 'all .2s',
      }}>
      <span style={{
        fontFamily: 'var(--font-en)', fontSize: 13, fontWeight: 700,
        color: 'var(--brand-red)', letterSpacing: '0.04em',
      }}>{item.date}</span>
      <span style={{
        fontFamily: 'var(--font-en)', fontSize: 10, fontWeight: 800,
        letterSpacing: '0.14em', padding: '5px 10px',
        background: 'var(--gray-100)', color: 'var(--fg-1)',
        borderRadius: 999, justifySelf: 'start',
      }}>{item.tag}</span>
      <div>
        <h3 style={{
          fontSize: 17, fontWeight: 700, lineHeight: 1.4,
          margin: '0 0 4px', color: hover ? 'var(--brand-red)' : 'var(--fg-1)',
          letterSpacing: '-0.02em',
          transition: 'color .2s',
        }}>{item.title}</h3>
        <p style={{
          fontSize: 14, lineHeight: 1.5, color: 'var(--fg-3)',
          margin: 0, letterSpacing: '-0.01em',
        }}>{item.excerpt}</p>
      </div>
      <span style={{
        color: hover ? 'var(--brand-red)' : 'var(--fg-3)',
        transition: 'all .2s',
        transform: hover ? 'translateX(4px)' : 'translateX(0)',
      }}>
        <SKArrow size={18}/>
      </span>
    </a>
  )
}

export default function News() {
  return (
    <section style={{ background: '#fff', padding: '128px 0' }}>
      <SKContainer>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          marginBottom: 56, gap: 64,
        }}>
          <div>
            <SKEyebrow style={{ marginBottom: 20 }}>NEWSROOM</SKEyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 4.2vw, 64px)', fontWeight: 800,
              margin: 0, letterSpacing: '-0.035em', lineHeight: 1.05,
            }}>회사 소식</h2>
          </div>
          <SKButton variant="secondary" arrow="→">전체 보기</SKButton>
        </div>
        <div style={{ borderTop: '1px solid var(--border-1)' }}>
          {NEWS.map((n, i) => <NewsRow key={i} item={n} last={i === NEWS.length - 1}/>)}
        </div>
      </SKContainer>
    </section>
  )
}
