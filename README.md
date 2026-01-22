# ⌨️ Eng2Kor

> 한/영 전환을 깜빡했을 때, 선택한 텍스트를 즉시 변환하는 Obsidian 플러그인

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Obsidian](https://img.shields.io/badge/Obsidian-v1.0.0+-purple.svg)](https://obsidian.md)

---

## 🤔 이런 경험 있으신가요?

```
열심히 타이핑했는데...

dkssudgktpdy → 안녕하세요
dhksrmfjfl  → 옵시디언
ahdksvpdjwu → 마크다운을
```

**한영 전환을 깜빡하고 입력한 텍스트**, 지우고 다시 치셨나요?

이제 **선택 → 변환** 한 번이면 끝!

---

## ✨ 기능

| 방향 | 변환 전 | 변환 후 |
|:---:|:---:|:---:|
| 🇺🇸 → 🇰🇷 | `dkssudgktpdy` | `안녕하세요` |
| 🇺🇸 → 🇰🇷 | `Tlfgod dkswl` | `실행 안위` |
| 🇰🇷 → 🇺🇸 | `ㅗ디ㅣㅐ` | `hello` |
| 🇰🇷 → 🇺🇸 | `ㅈㅐㄱㅣㅇ` | `woring` |

---

## 📦 설치

### 수동 설치

1. [Releases](../../releases) 페이지에서 최신 버전 다운로드
2. `main.js`, `manifest.json`을 복사
3. Vault의 `.obsidian/plugins/eng2kor/` 폴더에 붙여넣기
4. Obsidian 재시작
5. 설정 → Community plugins → **Eng2Kor** 활성화

### 직접 빌드

```bash
git clone https://github.com/YOUR_USERNAME/eng2kor.git
cd eng2kor
npm install
npm run build
```

---

## 🚀 사용법

### 1. 텍스트 선택
변환하고 싶은 텍스트를 드래그해서 선택합니다.

### 2. 명령 팔레트 실행
`Cmd + P` (Mac) / `Ctrl + P` (Windows)

### 3. 명령 선택
- **선택한 텍스트를 한글로 변환** (Eng → Kor)
- **선택한 텍스트를 영어로 변환** (Kor → Eng)

---

## ⌨️ 단축키 설정 (권장)

자주 사용한다면 단축키를 설정하세요!

1. Obsidian 설정 → **Hotkeys**
2. "Eng2Kor" 검색
3. 원하는 키 조합 지정

**추천 단축키:**
- `Cmd + Shift + K` : 한글로 변환
- `Cmd + Shift + E` : 영어로 변환

---

## 🛠️ 개발

```bash
# 의존성 설치
npm install

# 개발 모드 (파일 변경 감지 + 자동 빌드)
npm run dev

# 프로덕션 빌드
npm run build
```

### 프로젝트 구조

```
eng2kor/
├── main.ts           # 플러그인 메인 로직
├── manifest.json     # Obsidian 플러그인 메타데이터
├── package.json      # npm 의존성
├── tsconfig.json     # TypeScript 설정
└── esbuild.config.mjs # 빌드 설정
```

---

## 📚 사용된 라이브러리

- [inko](https://www.npmjs.com/package/inko) - 영한 타자 변환 라이브러리

---

## 📄 라이선스

[MIT](LICENSE) © 2026
