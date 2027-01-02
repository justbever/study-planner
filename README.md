# MY DAILY ROUTINE · 공부 플래너

휴대폰과 PC 브라우저에서 사용하는 파스텔톤 공부 관리 웹앱입니다.

## 포함 기능
- 홈 대시보드: 오늘의 목표, 완료율, 공부 시간
- 2027년 1~2월 기본 공부 일정과 월간 달력
- 과목별 체크리스트 추가/완료/삭제
- 공부 타이머 및 직접 시간 기록
- 6권 교재 진도(현재 페이지/전체 페이지) 관리
- 누적 공부 시간, 과목별 통계
- 모바일 반응형 및 PWA 설치 지원

## GitHub Pages 배포
1. GitHub에서 새 Public repository를 만듭니다. 예: `study-planner`
2. 이 ZIP의 파일(`index.html`, `manifest.webmanifest`, `sw.js`, `README.md`)을 저장소 최상위에 업로드합니다.
3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Deploy from a branch**를 선택하고 `main` / `/ (root)`를 지정한 뒤 Save를 누릅니다.
5. 표시되는 `https://사용자이름.github.io/study-planner/` 주소를 휴대폰에서 엽니다.
6. iPhone은 공유 → 홈 화면에 추가, Android는 브라우저 메뉴 → 앱 설치/홈 화면에 추가를 선택합니다.

## 데이터 저장 안내
로그인과 사용자별 공부 기록은 Supabase Auth 및 `study_planner_data` 테이블을 사용합니다. 동일 계정으로 로그인하면 연결된 기기에서 기록을 불러옵니다. 브라우저에는 화면 표시를 위한 임시 캐시가 저장될 수 있습니다.

## 교재 페이지 수
초기 페이지 수는 임시로 200쪽으로 설정했습니다. 앱의 **교재** 탭에서 실제 교재의 마지막 페이지에 맞게 수정해 주세요.
