# all-products-summary 영문 버전 (12/16)

## 방식
- 한국어 문서는 지금처럼 md → md2html.py → html_post.py로 만든다.
- 영어 문서는 완성된 한국어 HTML을 조각(segment) 단위로 번역해서 만든다. 구조, id, 필터, 갤러리, 스크립트가 한국어판과 똑같다.
  - 조각 = 블록 태그 사이의 글과 인라인 태그(a, strong, code, span 등) 묶음. `i18n/segments.py`
  - 번역 사전: `i18n/en.json` ({한국어 조각: 영어 조각}). 한 번 번역한 조각은 다시 번역하지 않는다.
- 오른쪽 위 EN / KO 버튼: 두 페이지가 서로 링크. 같은 id를 쓰므로 바꿔도 보던 위치(#주소)가 유지된다.

## 파일
- `i18n/segments.py` 조각 나누기(extract와 build 공통)
- `i18n/extract.py` 아직 영어가 없는 조각을 `todo.json`으로 (`--batches N`이면 병렬 번역용 묶음)
- `i18n/glossary.md` 용어집과 번역 규칙
- `i18n/en.json` 번역 사전
- `i18n/build_en.py` en.json을 적용해 `all-products-summary.en.html`을 만들고, 한글이 남은 곳을 보고
- 언어 버튼은 `html_post.py` 마지막 단계(한국어)와 `build_en.py`(영어)가 넣는다

## 한국어 문서를 고친 뒤
1. 평소처럼 md2html.py + html_post.py
2. `python3 -I i18n/extract.py` → 새로 생긴 조각만 todo.json에 나옴
3. todo.json을 glossary.md 규칙으로 번역해 en.json에 추가
4. `python3 -I i18n/build_en.py` → 남은 한글 0개 확인

## 작업 계획 (12/16)
1. 최신 버전 받기, 빌드 구조 파악 ✔
2. 조각 나누기, 용어집, 번역 묶음 만들기
3. 샘플 번역으로 용어·톤 확인 후 용어집 보정
4. 전체 번역(묶음별 병렬)
5. en.json 합치고 검수(태그 개수·순서 일치, 남은 한글, 길이 이상)
6. build_en.py로 영어 HTML, 화면 글자(스크립트 문구, 펼치기/접기, 필터, 검색) 영어로
7. EN / KO 버튼(두 페이지)
8. 점검: 링크·앵커, 필터, 검색, 갤러리, 칸 너비 조절, 남은 한글
