import { useState } from 'react'
import { SKContainer, SKSectionTitle, SKButton, SKArrow } from './Primitives'

const SUBSIDIARIES = [
  {
    id: 'resonac', num: '01',
    name: 'SK레조낙', nameEn: 'SK RESONAC',
    tag: '식각가스', tagEn: 'Etch Gas',
    blurb: '반도체에 세밀하고 균일한 회로를 형성하는 식각가스를 개발/생산하고 있습니다. SK에코플랜트 머티리얼즈와 일본 Resonac 社가 만나 고난이도 식각가스의 국산화를 이뤄내고, 까다로운 반도체 공정의 완성도를 높이고 있습니다.',
    products: ['모노플루오르메탄', '육불화부타디엔', '디플루오르메탄'],
  },
  {
    id: 'trichem', num: '02',
    name: 'SK트리켐', nameEn: 'SK TRICHEM',
    tag: '전구체', tagEn: 'Precursor',
    blurb: '반도체 회로를 연결하고 구분을 해주는 박막형성에 필요한 프리커서를 개발/생산하여 더욱 정교한 증착 공정을 가능하게 합니다. 일본 TCLC社와의 시너지를 자랑하는 프리커서 소재기술과 상상력을 더해 차별화된 경쟁력을 키워가고 있습니다.',
    products: ['Zr-프리커서', 'Si-프리커서', 'Ti-프리커서', 'Hf-프리커서'],
  },
  {
    id: 'performance', num: '03',
    name: 'SK머티리얼즈퍼포먼스', nameEn: 'SK MATERIALS PERFORMANCE',
    tag: '포토 소재', tagEn: 'Photo Material',
    blurb: '반도체 회로를 그리는 데 필수적인 Photo 소재를 개발/생산하는 고분자 소재 연구 전문기업입니다. 빛에 반응하여 더욱 촘촘한 그림을 그려내는 Photo 소재를 넘어, 디스플레이·이미지 센서 분야까지 확장하며 최첨단 미래를 앞당기고 있습니다.',
    products: ['포토레지스트', '반사방지막 BARC', '하드마스크 SOC'],
  },
  {
    id: 'jnc', num: '04',
    name: 'SK머티리얼즈제이엔씨', nameEn: 'SK MATERIALS JNC',
    tag: 'OLED 디스플레이', tagEn: 'OLED Display',
    blurb: '더 오랜 수명, 더 높은 효율, 더 깊은 색감을 추구하며 OLED 디스플레이의 새로운 표준을 만들고 있습니다. 일본 jnc社와의 시너지를 자랑하는 OLED 소재 기술과 상상력을 더해 차세대 디스플레이의 가능성을 확장시켜나가고 있습니다.',
    products: ['블루도판트', '발광층 소재', 'OLED 호스트'],
  },
]

const navBtn = {
  width: 40, height: 40, borderRadius: 999,
  border: '1px solid var(--border-2)', background: '#fff',
  cursor: 'pointer', display: 'inline-flex',
  alignItems: 'center', justifyContent: 'center',
  color: 'var(--fg-1)', transition: 'all .2s',
}

export default function Subsidiaries() {
  const [idx, setIdx] = useState(0)
  const active = SUBSIDIARIES[idx]

  return (
    <section style={{ background: '#fff', padding: '128px 0' }}>
      <SKContainer>
        <SKSectionTitle
          eyebrow="OUR SUBSIDIARIES"
          title="4개의 자회사, 하나의 비전"
          subtitle="각 자회사가 첨단 소재의 한 영역을 책임지며, 함께 Global Top 소재 기술 회사로 도약합니다."
        />

        {/* Featured panel */}
        <div style={{
          display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 0,
          alignItems: 'stretch', minHeight: 480,
          border: '1px solid var(--border-1)', borderRadius: 'var(--r-lg)',
          overflow: 'hidden',
        }}>
          {/* Left — dark */}
          <div style={{
            position: 'relative', padding: 48, color: '#fff',
            background: 'var(--brand-black)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{
                fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'var(--gray-400)',
              }}>{active.tagEn}</span>
              <span style={{
                fontFamily: 'var(--font-en)', fontSize: 12, fontWeight: 700,
                letterSpacing: '0.18em', color: 'var(--brand-red)',
              }}>
                {active.num} <span style={{ color: 'var(--gray-500)' }}>/ 04</span>
              </span>
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-en)', fontSize: 12, fontWeight: 700,
                letterSpacing: '0.16em', color: 'var(--gray-400)', marginBottom: 12,
                textTransform: 'uppercase',
              }}>{active.nameEn}</div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 3.6vw, 52px)', fontWeight: 800,
                letterSpacing: '-0.03em', lineHeight: 1.05,
                margin: 0, color: '#fff',
              }}>{active.name}</h3>
            </div>
          </div>

          {/* Right — content */}
          <div style={{
            background: '#fff', padding: 48,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div>
              <p style={{
                fontSize: 18, lineHeight: 1.65, color: 'var(--fg-1)',
                margin: '0 0 32px', letterSpacing: '-0.015em',
              }}>{active.blurb}</p>

              <div style={{
                fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'var(--fg-3)', marginBottom: 14,
              }}>주요 제품 · KEY PRODUCTS</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {active.products.map(p => (
                  <span key={p} style={{
                    padding: '7px 14px', borderRadius: 999,
                    background: 'var(--gray-100)', color: 'var(--fg-1)',
                    fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em',
                  }}>{p}</span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 32 }}>
              <SKButton variant="primary" size="md" arrow="→">자세히 보기</SKButton>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setIdx((idx - 1 + SUBSIDIARIES.length) % SUBSIDIARIES.length)}
                  aria-label="이전" style={navBtn}>
                  <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>
                    <SKArrow size={16}/>
                  </span>
                </button>
                <button
                  onClick={() => setIdx((idx + 1) % SUBSIDIARIES.length)}
                  aria-label="다음" style={navBtn}>
                  <SKArrow size={16}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab row */}
        <div style={{
          marginTop: 16, display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)', gap: 8,
        }}>
          {SUBSIDIARIES.map((s, i) => (
            <button key={s.id} onClick={() => setIdx(i)}
              style={{
                padding: '22px 24px', textAlign: 'left',
                border: '1px solid', borderColor: i === idx ? 'var(--brand-black)' : 'var(--border-1)',
                background: '#fff', color: 'var(--fg-1)',
                borderRadius: 'var(--r-md)',
                cursor: 'pointer', transition: 'border-color .2s var(--ease-standard)',
                display: 'flex', flexDirection: 'column', gap: 6,
                position: 'relative',
              }}>
              {i === idx && (
                <span style={{
                  position: 'absolute', top: 12, right: 14,
                  width: 6, height: 6, borderRadius: 999, background: 'var(--brand-red)',
                  display: 'block',
                }}/>
              )}
              <div style={{
                fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 700,
                letterSpacing: '0.14em', color: 'var(--fg-3)',
              }}>{s.num}</div>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em' }}>{s.name}</div>
              <div style={{
                fontSize: 12, fontWeight: 500, color: 'var(--fg-3)', letterSpacing: '-0.005em',
              }}>{s.tag}</div>
            </button>
          ))}
        </div>
      </SKContainer>
    </section>
  )
}
