# SK Ecoplant Materials — 프로젝트 가이드

이 프로젝트는 **SK에코플랜트 머티리얼즈** 공식 디자인 시스템을 따릅니다.
모든 UI 작업은 아래 규칙을 자동으로 적용하세요.

---

## 디자인 토큰

CSS 변수는 `src/tokens.css`에 정의되어 있습니다. 하드코딩 금지 — 반드시 변수 사용.

### 브랜드 4색 팔레트

| 토큰 | 값 | 용도 |
|---|---|---|
| `--brand-black` | `#0A0F14` | 헤딩, 다크 섹션 배경, 기본 버튼 |
| `--brand-darkgray` | `#2E3640` | 차콜 중간 톤, 푸터 |
| `--brand-red` | `#EA002C` (R234 G0 B44) | 주 액센트 — CTA, 활성 상태, 강조점 |
| `--brand-orange` | `#FF7A00` (R255 G122 B0) | 보조 액센트 |

빨강·오렌지는 **작은 액센트로만** 사용. 배경 전체에 쓰지 않습니다.

### 중립 색상

```
--gray-100: #F4F6F8   (섹션 배경 tint)
--gray-200: #E5E9EE   (hairline 보더)
--gray-400: #9BA5B0   (placeholder, muted)
--gray-500: #6B7682   (메타 텍스트)
--fg-1: var(--gray-900)   (헤딩)
--fg-2: var(--gray-700)   (본문)
--fg-3: var(--gray-500)   (보조 텍스트)
--border-1: var(--gray-200)  (카드 보더)
```

---

## 타이포그래피

### 폰트 패밀리

| 변수 | 폰트 | 용도 |
|---|---|---|
| `--font-body` | IBM Plex Sans KR | 한글 본문 |
| `--font-display` | IBM Plex Sans KR | 헤딩, 디스플레이 |
| `--font-en` | Source Sans 3 | 영문, eyebrow 라벨 |
| `--font-kr-display` | Gowun Dodum | 브랜드마크 강조 |

### 타입 스케일

```
--fs-hero:    clamp(48px, 6.5vw, 96px)
--fs-display: clamp(36px, 4.5vw, 64px)
--fs-h1:      clamp(32px, 3.2vw, 48px)
--fs-h2:      clamp(26px, 2.4vw, 36px)
--fs-h3:      22px
--fs-body:    16px
--fs-sm:      14px
--fs-eyebrow: 12px  (letter-spacing: 0.16em, uppercase)
```

### 폰트 웨이트

- 헤딩: 800
- 섹션 타이틀: 800, `letter-spacing: -0.035em`
- 히어로: 800, `letter-spacing: -0.045em`
- 본문: 400–500

---

## 레이아웃

- **최대 너비:** `1280px`, 중앙 정렬, `padding: 0 40px`
- **섹션 간격:** `padding: 128px 0`
- **카드 그리드:** 3컬럼 `gap: 12px` (사업 카드), 4컬럼 (자회사 탭)
- **헤더 높이:** `72px`, sticky, `backdrop-filter: blur(20px)`

---

## 컴포넌트

공유 컴포넌트는 `src/components/Primitives.jsx`에 있습니다.

### SKButton

```jsx
import { SKButton } from './components/Primitives'

// variant: 'primary' | 'secondary' | 'ghost' | 'onDarkSolid' | 'onDark'
// size: 'sm' | 'md' | 'lg'
<SKButton variant="primary" size="md" arrow="→">사업 살펴보기</SKButton>
<SKButton variant="onDarkSolid" size="lg">다크 배경용</SKButton>
```

- 모든 버튼은 `border-radius: 999px` (pill 형태)
- 빨강 배경 CTA 버튼 사용 금지 — `primary`는 검정, 라이트 배경에 사용

### SKEyebrow

```jsx
<SKEyebrow tone="light">SECTION LABEL</SKEyebrow>  // 라이트 섹션
<SKEyebrow tone="dark">SECTION LABEL</SKEyebrow>   // 다크 섹션
```

- 왼쪽에 빨강 22px 짧은 선이 자동으로 붙습니다
- 항상 영문 대문자, `letter-spacing: 0.16em`

### SKSectionTitle

```jsx
<SKSectionTitle
  eyebrow="SECTION LABEL"
  title="섹션 제목"
  subtitle="섹션 부제목 설명 문구."
  tone="light"   // or "dark"
/>
```

### SKContainer

```jsx
<SKContainer>내용</SKContainer>
// maxWidth: 1280px, margin: 0 auto, padding: 0 40px
```

---

## 카드 규칙

- **배경:** 흰색 (`#fff`)
- **보더:** `1px solid var(--border-1)`
- **반경:** `var(--r-md)` = 8px (일반 카드), `var(--r-lg)` = 16px (대형)
- **그림자:** `var(--shadow-sm)` 기본, 호버 시 `var(--shadow-md)`
- **호버:** 보더 색상 → `var(--brand-black)`, 4px 위로 이동
- **액센트 선:** 카드 상단에 `width: 22px, height: 2px, background: var(--brand-red)` 빨강 선

---

## 다크 섹션 (Hero, Sustainability, Footer)

- 배경: `var(--brand-black)` = `#0A0F14`
- 본문 색: `var(--gray-300)`
- 메타 색: `var(--gray-400)`
- 카드 배경: `rgba(255,255,255,0.04)`, 보더: `rgba(255,255,255,0.08)`
- 다크 섹션에 글로우·그라디언트 패턴 사용 금지

---

## 섹션 순서 (홈페이지)

1. `Header` — 스티키 네비게이션
2. `Hero` — 다크, 풀블리드, 통계 스트립
3. `Subsidiaries` — 4개 자회사 인터랙티브 패널
4. `Business` — 6개 사업 카드 그리드 (회색 배경)
5. `News` — 뉴스룸 에디토리얼 리스트
6. `Sustainability` — ESG 다크 섹션
7. `Footer` — 다크, 멀티컬럼 링크

---

## 카피라이팅 규칙

- 한국어: 격식체 (`~합니다`, `~습니다`)
- CTA: "더 보기", "자세히 보기", "살펴보기" — "시작하기", "지금 바로" 사용 금지
- 이모지 사용 절대 금지
- 느낌표 사용 금지
- 영문 대문자: 섹션 라벨, 네비게이션, 약어 (ESG, OLED, VWBE)

---

## 금지 사항

- `#000000` 순수 검정 사용 금지 → `var(--brand-black)` 사용
- 빨강·오렌지를 대형 배경으로 사용 금지
- 좌측 보더 액센트 스트라이프 카드 사용 금지
- 글래스모피즘 / 뉴모피즘 사용 금지
- 이모지 아이콘 카드 사용 금지
- 블루-퍼플 그라디언트 사용 금지
- Tailwind 사용 금지 — 인라인 스타일 + CSS 변수 사용

---

## 파일 구조

```
src/
  tokens.css              ← 디자인 토큰 (CSS 변수)
  index.css               ← 전역 리셋 + tokens import
  App.jsx                 ← 페이지 조립
  components/
    Primitives.jsx        ← SKButton, SKEyebrow, SKSectionTitle, SKContainer, SKArrow
    Header.jsx
    Hero.jsx
    Subsidiaries.jsx
    Business.jsx
    News.jsx
    Sustainability.jsx
    Footer.jsx
public/
  assets/
    logo.gif              ← 공식 로고 (라이트 배경용)
```

---

## 개발 명령어

```bash
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 미리보기
```
