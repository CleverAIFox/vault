---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["local/law"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://opinion.lawmaking.go.kr/api/operationGuide
creator: ["법제처"]
claim: "법제처 국민참여입법센터는 입법현황·입법계획·입법예고·행정예고·법령해석례·자치법규 의견제시사례를 목록·상세 REST API(XML/HTML)로 제공하며, 회원가입과 정보공개 신청을 거쳐 승인받은 ID(OC)와 등록 IP로만 쓸 수 있다."
checked: 2026-12-28
---
# 국민참여입법센터 입법정보 Open API 활용가이드(법제처)

> 한 줄 요약: 국민참여입법센터 입법정보 Open API 7종(목록·상세 각 한 쌍)의 요청 주소, 변수, 출력 필드, 이용 절차, 이용 제한, 저작권 정책을 적은 공식 안내다.

## 출처
- 서지: 법제처, 국민참여입법센터 「정보공개 활용가이드」·「정보공개소개」·API별 가이드(apiGuideInfo), opinion.lawmaking.go.kr, 2026-12-28 열람
- 읽은 곳: https://opinion.lawmaking.go.kr/api/operationGuide ; https://opinion.lawmaking.go.kr/api/operationGuideInfo ; https://opinion.lawmaking.go.kr/api/apiGuideInfo (목록 페이지의 form이 type 값을 POST로 보내 여는 페이지. type 1,2,4,5,8,11,13과 상세 1-1,2-1,4-1,5-1,8-1,11-1,13-1의 14쪽을 읽음)

## 핵심
1. API 목록(operationGuide): 법령안 정보로 입법현황(govLmSts), 입법계획(lmPln), 입법예고(ogLmPp), 입법예고 수정일 기준(ogLmPpMod), 행정예고(ptcpAdmPp)가 있다. 그 밖에 법령해석례(lsItptEmp)와 자치법제 의견제시사례(loLsExample)가 있다. 모두 https://www.lawmaking.go.kr/rest/<이름>.{xml|html} 형식이고, 상세는 <이름>/ 아래에 둔다.
2. 요청(apiGuideInfo type 2 등): OC(정보공개 신청 계정 ID의 @ 앞부분)는 필수다. 그 밖에 API별 필터를 둔다. 입법현황은 법령종류 코드(AA0101 법률 등), 소관부처 코드, 추진일자, 추진단계 코드(EA01 입안~EA05 폐기/철회), 법령명을 받는다. 의견제시사례는 시작·종료일자, 검색구분, 검색어를 받는다.
3. 출력: 입법현황 목록은 법안정보카드ID, 법령명, 법령종류, 제개정구분, 소관부처, 추진현황, 추진일자를 준다. 상세에는 주요내용, 제개정이유, 단계별 법령안 파일 링크가 있다. 의견제시사례 목록은 안건 일련번호, 안건명, 안건번호, 요청기관, 회신일자를 주고, 상세는 내용 구분별 본문 목록(loLsOrdcasectsList)을 준다. 법령해석례 상세도 내용 목록(detailCtsList)을 준다.
4. 이용 절차와 권한(operationGuideInfo): 회원가입 승인 뒤 정보공개 활용을 신청하고 담당자가 승인해야 쓸 수 있다(2~3일 소요, 결과는 전자우편). 신청한 사용자와 등록한 IP에서만 허용된다. 상태 코드는 400(OC 누락), 401(미신청), 403(미등록 IP 또는 권한 없음)이다.
5. 이용 제한(operationGuideInfo): 상업적 이용이 안 되는 정보를 상업적으로 쓰는 경우와 트래픽 초과로 시스템에 부하가 생기는 경우 이용이 제한된다.
6. 저작권 정책(operationGuideInfo): 입법정보의 저작권은 저작권법이 보호하는 범위에서 법제처에 있다. 공공데이터 정책에 따라 누구에게나 개방되고 영리 목적을 포함해 자유롭게 쓸 수 있다. 다만 위·변조하거나 출처를 표기하지 않는 행위는 저작권법 제137조·제138조에 따른 처벌 대상일 수 있다고 적는다.

## 주의
- /api/apiGuideInfo는 GET으로 열면 빈 응답이 오고, 목록 페이지의 form과 같은 POST로 열어야 읽힌다.
- 목록 가이드 7쪽은 모두 표 머리가 「입법현황 목록 조회 요청」으로, 상세 가이드 7쪽에는 「목록 조회 요청을 위한 URL」, 「입법계획 일련번호」 같은 다른 쪽의 글이 복사되어 있어 API 이름과 맞지 않는다.
- 소관부처 코드표에 지금은 바뀐 기관명이 남아 있다(갱신 시점 「확인 필요」).
- 실제 API는 호출하지 않았다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#44, 법제처 의견제시사례 자료를 받아 쓰는 조건)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
