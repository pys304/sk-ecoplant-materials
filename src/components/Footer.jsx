import { SKContainer, SKButton } from './Primitives'

const RELATED = [
  'SK', 'SK주식회사', 'SK 이노베이션', 'SK 텔레콤', 'SK E&S',
  'SK 하이닉스', 'SK 케미칼', 'SK 네트웍스', 'SKC', 'SK 에너지',
  'SK 지오센트릭', 'SK 엔무브', 'SK 에코플랜트', 'SK 가스',
  'SK 브로드밴드', 'SK 실트론',
]

const FOOTER_COLS = [
  { title: 'COMPANY',       items: ['회사소개', 'CEO Message', '기업문화', '홍보센터'] },
  { title: 'BUSINESS',      items: ['Business Information', '식각가스', '전구체', '포토 소재', '디스플레이 소재', '통합서비스'] },
  { title: 'SUSTAINABILITY', items: ['지속가능경영 전략', '환경전략', '안전보건 경영', '윤리경영'] },
  { title: 'QUICK LINKS',   items: ['윤리경영상담/제보', '오시는 길', '방문접수', 'YouTube', '인재채용', '전자구매시스템'] },
]

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--brand-black)', color: 'var(--gray-400)',
      padding: '80px 0 40px', fontFamily: 'var(--font-body)',
      letterSpacing: '-0.01em',
    }}>
      <SKContainer>
        {/* Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          paddingBottom: 56, borderBottom: '1px solid rgba(255,255,255,0.08)', gap: 56,
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-en)', color: '#fff',
              display: 'flex', alignItems: 'baseline', gap: 14,
              marginBottom: 32, letterSpacing: '-0.04em', lineHeight: 1,
            }}>
              <span style={{ fontSize: 40, fontWeight: 900 }}>SK</span>
              <span style={{ fontSize: 32, fontWeight: 500 }}>
                ecoplant <span style={{ color: 'var(--gray-400)' }}>materials</span>
              </span>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 800,
              color: '#fff', letterSpacing: '-0.025em', lineHeight: 1.25,
              margin: 0, maxWidth: 520,
            }}>
              Global Top 소재 기술의 새로운 표준을 만듭니다<span style={{ color: 'var(--brand-red)' }}>.</span>
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <SKButton variant="onDarkSolid" size="md" arrow="→">고객 문의</SKButton>
            <SKButton variant="onDark" size="md">오시는 길</SKButton>
          </div>
        </div>

        {/* Link columns */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32,
          padding: '48px 0', borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>
          {FOOTER_COLS.map(col => (
            <div key={col.title}>
              <div style={{
                fontFamily: 'var(--font-en)', fontSize: 11, fontWeight: 800,
                letterSpacing: '0.16em', color: '#fff', marginBottom: 18,
              }}>{col.title}</div>
              <ul style={{
                listStyle: 'none', padding: 0, margin: 0,
                display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                {col.items.map(it => (
                  <li key={it}>
                    <a href="#" style={{
                      fontSize: 13, color: 'var(--gray-400)', textDecoration: 'none',
                    }}>{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Address */}
        <div style={{
          padding: '32px 0 0',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 48,
        }}>
          <div style={{ fontSize: 12, lineHeight: 1.7, color: 'var(--gray-500)' }}>
            본사 : 03161 서울시 종로구 종로51, 종로타워 7F SK에코플랜트 머티리얼즈<br/>
            TEL 02-728-0910 &nbsp;&nbsp; FAX 02-728-0998<br/>
            © {new Date().getFullYear()} SK ecoplant materials. ALL RIGHTS RESERVED.
          </div>
          <details>
            <summary style={{
              fontSize: 12, color: '#fff', cursor: 'pointer',
              listStyle: 'none', fontWeight: 700, letterSpacing: '0.08em',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              SK 그룹 관계사 <span style={{ color: 'var(--brand-red)' }}>+</span>
            </summary>
            <div style={{
              marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px 24px', width: 480,
            }}>
              {RELATED.map(r => (
                <a key={r} href="#" style={{
                  fontSize: 11, color: 'var(--gray-500)', textDecoration: 'none',
                }}>{r}</a>
              ))}
            </div>
          </details>
        </div>
      </SKContainer>
    </footer>
  )
}
