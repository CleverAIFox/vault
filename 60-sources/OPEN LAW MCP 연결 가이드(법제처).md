---
type: source
created: 2026-12-26
area: [practice]
subject: [local/law, ccs/information-systems]
tags: []
dc_type: Service
access: public
basis: claim
source_kind: official-docs
url: https://open.law.go.kr/LSO/mcp/mcpConnectGuide.do
creator: ["법제처"]
claim: 법제처 OPEN LAW MCP는 로그인·인증키 없이 커넥터 주소 하나(https://www.law.go.kr/lawmcp)로 연결하고, 법령·조문·판례·자치법규·행정규칙·해석례 등을 찾아 읽기만 하는 도구 38개를 준다(v1.1.0, 2026-12-17).
checked: 2026-12-26
---
# OPEN LAW MCP 연결 가이드(법제처)

> 한 줄 요약: 법제처가 국가법령정보 공동활용 누리집에 올린 법령 MCP 서버 연결 안내다. 현행 법령 조문을 원문과 출처 링크로 돌려주는 읽기 전용 도구 38개를 준다.

## 출처
- 저자·기관: 법제처, 국가법령정보 공동활용(open.law.go.kr) 「OPEN LAW MCP」 메뉴
- 읽은 곳(둘 다 공식 누리집, 2026-12-26):
  - 연결가이드: https://open.law.go.kr/LSO/mcp/mcpConnectGuide.do. 페이지 전체를 읽었다. 꼬리에 "법령 MCP · 커넥터 주소 https://www.law.go.kr/lawmcp · 2026-12-17"이라고 적혀 있다.
  - 릴리즈: https://open.law.go.kr/LSO/mcp/mcpRelease.do. v1.1.0(2026-12-17)과 v1.0.0(2026-11-26) 항목을 읽었다.
- 화면 그림(연결 단계 캡처)은 보지 않았다. 글만 읽었다.

## 핵심
1. 연결: 커넥터 주소는 `https://www.law.go.kr/lawmcp` 하나다. "ChatGPT · Claude(웹·데스크톱 앱), 제미나이(데스크톱 앱)에서 연결합니다 · 별도 로그인·인증키 불필요." Claude Code는 `claude mcp add --scope user --transport http law-mcp https://www.law.go.kr/lawmcp` 한 줄로 연결한다(연결가이드 ④).
2. 도구: "도구 38개가 나타납니다. 모두 법령을 찾아 읽기만 하는 도구입니다."(연결가이드 ②) v1.0.0이 24개로 처음 공개했고(2026-11-26), v1.1.0이 행정규칙·학칙·공단 규정·헌재결정례·법령해석례·행정심판 재결례·위원회 결정문·감사원 사전컨설팅 의견서 도구 14개를 더했다(릴리즈).
3. 한계 안내(연결가이드 ⑧): 막 공포·시행된 개정은 검색에 늦게 반영될 수 있으니 중요한 내용은 출처 링크로 원문을 확인하라고 한다. 법률 자문이 아니라고 적는다. 조문 링크는 그 조문의 현행 내용을 연다.

## 절별 요약
- 도구 목록(연결가이드 ⑤): 상황 검색(`search_situation`), 법령명 검색, 조문 원문(`get_article`), 별표·서식(`get_attached_form`), 인용 검증(`verify_citations`), 조문 목차·구조, 본문 검색, 판례 검색·조회, 법령 정보 카드(`get_law_info`), 기준일 조문(`get_law_as_of_date`), 시행 예정 개정(`get_upcoming_changes`), 조례 정비 대상 표시(`check_ordinance_updates`), 조례-근거법령 대조(`compare_ordinance_with_law`), 벌칙(`get_penalties`), 법령용어(`explain_legal_term`), 신구조문 대비(`compare_law_versions`), 3단 비교, 법령 체계도, 위임 조례 목록, 자치법규 검색·조회, 그리고 v1.1.0의 14개.
- 답변 예시(연결가이드 ⑦, "2026-11-05 확인"): `verify_citations`가 "근로기준법 제28조에 따라 90일 이내"라는 문장에서 조문은 있지만 숫자가 원문("3개월 이내")과 다르다고 판정한 예를 싣는다.
- 쓰는 요령(⑥): AI가 도구 대신 인터넷 검색부터 하면 질문 앞에 "법령 도구 활용해서"를 붙이라고 한다.
- 공지(누리집 첫 화면 팝업, 2026-12-26에 걸려 있음): "보안 강화 조치 과정에서 일부 사용자분들의 Claude에서 OPEN LAW MCP 활용에 일시적인 제한이 발생하고 있습니다"라며 ChatGPT나 Gemini 같은 대체 모델을 권한다. 게시 날짜는 팝업에 없다.

## 내 생각
- 이 안내는 도구 수와 연결 방법의 근거다. 도구가 돌려주는 법령 내용의 근거는 [[국가법령정보센터]]의 원문이다.
- 이슈에 적힌 "2026-12-17판, 도구 38개"는 연결가이드 꼬리 날짜와 v1.1.0 릴리즈 날짜, 도구 수(24+14)와 맞는다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0002(조문 쌍 찾기), ADR-0005(MCP 쓰는 곳). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
