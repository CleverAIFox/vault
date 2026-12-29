---
type: source
created: 2026-12-29
area: [computing]
subject: [ccs/networks]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc1740.txt
creator: ["Patrik Faltstrom", "Dave Crocker", "Erik E. Fair"]
claim: 매킨토시 파일은 자료 갈래와 리소스 갈래로 이루어지고, AppleDouble은 자료 갈래를 따로 두고 리소스 갈래와 Finder 정보를 머리 파일에 담는 두 파일 형식이다.
checked: 2026-12-29
---
# 매킨토시 파일의 MIME 캡슐화(RFC 1740)

> 한 줄 요약: 매킨토시 파일을 MIME으로 보낼 때 AppleSingle과 AppleDouble 형식을 쓰는 법을 정한 표준 트랙 RFC다. AppleDouble은 자료 갈래와 나머지(리소스 갈래, Finder 정보)를 따로 둔다.

## 출처
- 저자·기관: Patrik Faltstrom(Royal Institute of Technology), Dave Crocker(Brandenburg Consulting), Erik E. Fair(Apple Computer Inc.)
- 판/날짜: RFC 1740, 1994년 12월, Standards Track(RFC Editor 정보 쪽의 상태: Proposed Standard)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc1740.txt (1. Introduction, 4. AppleDouble, Appendix A, Appendix B), https://www.rfc-editor.org/info/rfc1740 (2026-12-29 읽음)
- 종류: 표준. 더 좋은 자료: 원자료다. RFC가 형식의 자세한 정의로 드는 Apple의 「AppleSingle/AppleDouble Formats for Foreign Files」(APPL90, 1990)는 찾아 읽지 않았다(확인 필요).

## 핵심
1. 매킨토시 파일은 두 갈래(fork)로 이루어진다. 자료 갈래는 파일의 실제 자료이고, 매킨토시가 아닌 시스템에서는 보통 이것만 뜻이 있다. 리소스 갈래는 프로그램 조각, 아이콘 비트맵, 매개 값 같은 속성·값 쌍의 모음이다(Introduction).
2. 파일에 대한 다른 정보는 Finder가 숨은 파일 「Desktop Database」에 둔다(Introduction).
3. 갈래를 하나만 다루는 파일 시스템에 담기 어려워 보내기 전에 다른 형식으로 바꾼다. AppleSingle은 파일 전체를 한 바이트 흐름으로 담고, AppleDouble은 자료 갈래를 매킨토시 고유 부분과 떼어 둔다(Introduction).
4. AppleDouble 2판 파일은 리소스 갈래와 데스크톱 정보를 담은 머리(Header)와, 자료 갈래 둘로 나뉜다. 메일에서는 multipart/appledouble 안에 머리를 application/applefile로, 자료 갈래를 그 내용에 맞는 형식으로 보낸다(4. AppleDouble).
5. AppleDouble 머리의 첫 네 바이트는 16진수 00 05 16 07이다(4. AppleDouble, Appendix B).
6. AppleDouble 형식은 두 파일을 쓴다. 자료 파일은 머리 없이 자료 갈래만 담고, 머리 파일은 AppleSingle과 같은 형식이되 자료 갈래 항목이 없다. 머리 파일의 항목에는 리소스 갈래(2)와 Finder 정보(9) 등이 있다(Appendix A, Appendix B).
7. 이 RFC는 머리 파일을 디스크에 둘 때의 이름(예: `._` 앞붙이)을 정하지 않는다. `._<이름>` 파일이 AppleDouble 머리 파일이라는 것은 이 RFC로 확인할 수 없다(확인 필요).

## 어디에 쓸까
- vault#239 자료 노트. 실패 기록 「지웠다고 믿고 끝냄」에서 원본 파일 옆에 짝 파일(머리 파일)이 따로 남을 수 있는 까닭의 근거. `._` 이름 규칙의 근거로는 쓰지 않는다.
