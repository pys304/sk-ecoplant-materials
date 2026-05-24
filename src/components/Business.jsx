import { useState } from 'react'
import { SKContainer, SKSectionTitle, SKArrow } from './Primitives'

const BUSINESSES = [
  { id: 'overview', num: '01', title: 'Business Information', titleEn: 'OVERVIEW',
    desc: 'IoT, Big Data, 자율주행차 등 미래 IT 산업에서 성장하는 반도체, 디스플레이, 태양전지 등의 핵심 소재의 생산, 판매 및 통합 운영 서비스를 제공합니다.' },
  { id: 'etch', num: '02', title: '식각가스', titleEn: 'ETCH GAS',
    desc: '모노플루오르메탄(CH₃F), 육불화부타디엔(C₄F₆), 디플루오르메탄(CH₂F₂) 등 정밀한 식각 능력을 가진 제품을 생산·판매합니다.' },
  { id: 'precursor', num: '03', title: '전구체', titleEn: 'PRECURSOR',
    desc: 'DRAM 전하저장 및 미세회로 구현을 위한 최적의 솔루션이 되는 프리커서를 생산·판매합니다.' },
  { id: 'wet', num: '04', title: '고기능성 Wet Chemical', titleEn: 'WET CHEMICAL',
    desc: '고객의 공정기술에 최적화된 제품 개발 및 안정적 공급. 점진적 품목 확충을 통해 다양한 Wet Chemical Solution을 제공합니다.' },
  { id: 'display', num: '05', title: '디스플레이 소재', titleEn: 'DISPLAY',
    desc: '빛에 반응하는 디스플레이, 이미지 센서 소재 분야까지 확장하며 최첨단 미래를 앞당기고 있습니다.' },
  { id: 'photo', num: '06', title: '포토 소재', titleEn: 'PHOTO MATERIAL',
    desc: 'Lithography 공정에 필요한 Photo Resist, 반사방지막(BARC), 하드 마스크(SOC) 등의 소재를 개발/공급합니다.' },
]

function BusinessCard({ item }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: 32, background: '#fff',
        border: '1px solid', borderColor: hover ? 'var(--brand-black)' : 'var(--border-1)',
        borderRadius: 'var(--r-md)',
        transition: 'border-color .2s var(--ease-standard)',
        display: 'flex', flexDirection: 'column',
        minHeight: 280, position: 'relative', cursor: 'pointer',
      }}>
      <div style={{ width: 22, height: 2, background: 'var(--brand-red)', marginBottom: 18 }}/>
      <div style={{
        fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
        letterSpacing: '0.14em', color: 'var(--fg-3)', marginBottom: 12,
      }}>
        {item.num} · {item.titleEn}
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800,
        margin: '0 0 14px', letterSpacing: '-0.025em', lineHeight: 1.15,
        color: 'var(--fg-1)',
      }}>{item.title}</h3>
      <p style={{
        fontSize: 14, lineHeight: 1.6, color: 'var(--fg-2)',
        margin: 0, flex: 1, letterSpacing: '-0.01em',
      }}>{item.desc}</p>
      <div style={{
        marginTop: 24, fontSize: 13, fontWeight: 700, color: 'var(--fg-1)',
        display: 'inline-flex', alignItems: 'center', gap: 8, letterSpacing: '-0.015em',
      }}>
        더 보기 <SKArrow size={16}/>
      </div>
    </div>
  )
}

export default function Business() {
  return (
    <section style={{ background: 'var(--gray-100)', padding: '128px 0' }}>
      <SKContainer>
        <SKSectionTitle
          eyebrow="BUSINESS INFORMATION"
          title="반도체·디스플레이의 핵심 소재"
          subtitle="식각가스부터 OLED 소재까지 — SK에코플랜트 머티리얼즈의 사업 영역을 살펴보세요."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {BUSINESSES.map(b => <BusinessCard key={b.id} item={b}/>)}
        </div>
      </SKContainer>
    </section>
  )
}
