# Eng2Kor - Obsidian Plugin

영어로 잘못 입력한 텍스트를 한글로 변환하는 Obsidian 플러그인입니다.

## 기능

한/영 전환을 깜빡하고 입력했을 때, 선택한 텍스트를 변환합니다.

- **영어 → 한글**: `dkssudgktpdy` → `안녕하세요`
- **한글 → 영어**: `ㅗ디ㅣㅐ` → `hello`

## 사용법

1. 변환하고 싶은 텍스트를 선택합니다
2. 명령 팔레트(Cmd/Ctrl + P)를 열고:
   - `선택한 텍스트를 한글로 변환` (영어 → 한글)
   - `선택한 텍스트를 영어로 변환` (한글 → 영어)

## 단축키 설정

Obsidian 설정 → 단축키에서 원하는 키 조합을 지정할 수 있습니다.

- `Eng2Kor: 선택한 텍스트를 한글로 변환 (Eng → Kor)`
- `Eng2Kor: 선택한 텍스트를 영어로 변환 (Kor → Eng)`

## 설치

### 수동 설치

1. 이 저장소를 클론하거나 다운로드합니다
2. `npm install`로 의존성을 설치합니다
3. `npm run build`로 빌드합니다
4. `main.js`, `manifest.json`을 Obsidian vault의 `.obsidian/plugins/eng2kor/` 폴더에 복사합니다
5. Obsidian을 재시작하고 설정 → 커뮤니티 플러그인에서 활성화합니다

## 개발

```bash
# 의존성 설치
npm install

# 개발 모드 (파일 변경 감지)
npm run dev

# 프로덕션 빌드
npm run build
```

## 크레딧

- [inko](https://www.npmjs.com/package/inko) - 한영 타자 변환 라이브러리

## 라이선스

MIT
