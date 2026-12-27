---
type: source
created: 2026-12-27
area: [design]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://picard-docs.musicbrainz.org/en/v2.13/getting_started/screen_main.html
creator: ["MusicBrainz Picard"]
claim: MusicBrainz Picard의 메타데이터 칸은 태그 이름, 파일에 있던 원래 값, 새로 쓸 값을 세 열로 나란히 보여 준다.
checked: 2026-12-27
---
# Picard 메인 화면(MusicBrainz)

> 한 줄 요약: 음악 태그 편집기 MusicBrainz Picard v2.13 사용 설명서의 메인 화면 쪽. 원래 값과 새 값을 나란히 보여 주는 메타데이터 칸이 있다.

## 출처
- MusicBrainz Picard 사용 설명서 v2.13 「Main Screen」. 쪽에 펴낸 곳·라이선스·날짜 표시는 없다(판 번호는 주소에서 읽었다).
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 화면은 아홉 부분이다: 메뉴 막대, 도구 막대(사용자 인터페이스 설정에서 바꿀 수 있다), 파일 탐색기, 왼쪽 묶음 칸(파일을 골라 묶고 찾기), 오른쪽 앨범 칸(MusicBrainz에서 받은 앨범과 곡에 파일을 맞춤), 메타데이터 칸, 앨범아트, 재생기, 상태 막대.
2. 메타데이터 칸은 「a three-column table」이다. 첫 열은 태그 이름, 둘째 열은 파일에서 찾은 원래 값, 셋째 열은 새로 쓸 값이다.
3. 바뀐 태그의 색 표시나 「바뀐 것만 보기」 설정은 이 쪽에 없다.

## 어디에 쓸까
- CleverAIFox/ptah ADR-0004(화면 원칙)의 「원래 값과 새 값을 나란히」. ptah는 평소에는 새 값만 보이고 누르면 나란히 보이게 해서 Picard와 다르다.
- #172
