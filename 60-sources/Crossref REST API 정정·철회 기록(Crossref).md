---
type: source
created: 2026-12-26
area: [maintenance, quality]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.crossref.org/documentation/retrieve-metadata/rest-api/
creator: ["Crossref"]
claim: Crossref REST API에서 정정·철회된 저작의 레코드는 updated-by 필드에 정정·철회 알림의 DOI와 종류, 출처(publisher 또는 retraction-watch), 날짜를 담고, Crossref에 등록되지 않은 DOI의 /works/{doi} 요청은 404를 준다.
checked: 2026-12-26
---
# Crossref REST API 정정·철회 기록(Crossref)

> 한 줄 요약: 논문이 정정되거나 철회되면 원래 논문의 Crossref 레코드에 `updated-by`가 붙는다. 이 필드를 보면 인용한 논문이 아직 믿을 만한지 기계로 알 수 있다.

## 출처
- 저자·기관: Crossref(공식 문서). 페이지 관리자 Martyn Rittman, Patricia Feeney.
- 읽은 곳(모두 2026-12-26, 공식 사이트, 전문):
  - *REST API*(위 url). 페이지 표시 "Last updated: 2020-April-08".
  - *Retraction Watch*(https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/). "Last updated: 2025-January-19". `updated-by`와 `update-to`를 정의하는 곳이다.
  - *REST API filters*(https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/). "Last updated: 2025-October-16".
  - *Version control, corrections, and retractions*(https://www.crossref.org/documentation/principles-practices/best-practices/versioning/). "Last updated: 2025-August-13".
  - *Registering updates*(https://www.crossref.org/documentation/register-maintain-records/maintaining-your-metadata/registering-updates/). 앞부분(예 1~4)만 읽었다.
  - API 명세 Swagger(https://api.crossref.org/swagger-docs, 판 4.11.3)에서 `/works/{doi}`의 응답 코드와 `WorkUpdate` 정의만 읽었다.
- 실제 응답: `https://api.crossref.org/works/10.1016/S0140-6736(97)11096-0`, `https://api.crossref.org/works/10.82487/ifla.40.2`와 그 `/agency`를 2026-12-26에 받았다.

## 핵심
1. 철회된 저작에는 `updated-by` 필드가 있고, 그 안에 철회 알림의 DOI가 들어간다. 반대로 철회 알림 레코드의 `update-to`에는 철회된 저작의 DOI가 들어간다(*Retraction Watch* 문서, REST API 절).
2. 갱신 기록의 출처는 `source` 필드로 구분하며 값은 `publisher` 또는 `retraction-watch`다(같은 곳). Crossref는 2023년 9월 Retraction Watch 데이터베이스를 사들여 공개했고, 이 데이터는 영업일마다 갱신된다. 철회 외의 정정·우려 표명은 들어 있지만 "not as comprehensive"라고 쓴다.
3. Swagger 명세에서 `updated-by`와 `update-to`는 `WorkUpdate`의 배열이다. `WorkUpdate`의 필수 필드는 `label`, `DOI`, `type`, `source`, `updated`(날짜)이고 `record-id`는 선택이다.
4. Swagger 명세에서 `/works/{doi}`는 200("The work identified by {doi}.") 또는 404("The work identified by {doi} does not exist.")를 준다. REST API 문서는 `/works/{doi}`를 "A single metadata record for a Crossref DOI"라고 하고, 등록 기관을 알려 주는 `/works/{doi}/agency`(Crossref 또는 DataCite)를 따로 둔다.
5. 필터(*REST API filters*): `has-update`(다른 DOI가 갱신함, 예: 정정·철회), `is-update`(다른 DOI를 갱신함), `update-type`(갱신 종류, 예: correction, retraction), `updates`(주어진 DOI를 갱신함). 시각 필터 `from-update-date`는 "Deposited or redeposited", `from-index-date`는 "Reindexed in the API"로 서로 다르다.

## 절별 요약
### 출판사 쪽 규칙(*Version control, corrections, and retractions*, *Registering updates*)
- 편집상 중요한 갱신은 원래 문서를 고치지 않고, 정정·철회 알림을 다른 DOI의 별도 문서로 낸다. 갱신은 해석이나 공로에 영향을 줄 만한 변경에만 등록한다.
- 갱신 메타데이터는 Crossmark 부분의 `<update type="retraction" label="Retraction" date="...">`로 갱신 대상 DOI를 가리킨다. 갱신 사실은 알림 쪽에만 기록되고, Crossmark API가 원래 문서 메타데이터에 "updated_by"를 붙인다.
- 철회된 저작은 원래 DOI 레코드의 제목 앞에 "RETRACTED:"를 붙이라고 권한다.
- DOI를 바꾸지 않고 문서만 고치는 제자리 갱신(in-situ update)은 학술 기록을 흐린다고 권하지 않는다.

### 실제 응답(2026-12-26)
- `10.1016/S0140-6736(97)11096-0`(The Lancet): 제목이 "RETRACTED: Ileal-lymphoid-nodular hyperplasia, ..."로 시작한다. `updated-by`에 두 항목이 있다.

| type | label | DOI | source | updated | record-id |
| --- | --- | --- | --- | --- | --- |
| correction | Correction | 10.1016/s0140-6736(04)15715-2 | retraction-watch | 2004-03-06 | 17269 |
| retraction | Retraction | 10.1016/s0140-6736(10)60175-4 | retraction-watch | 2010-02-06 | 4036 |

  - 같은 레코드의 `update-to`는 없고, `deposited`는 2019-05-01, `indexed`는 2026-12-23이다. 두 갱신 기록의 출처가 모두 출판사가 아닌 retraction-watch다.
- `10.82487/ifla.40.2`: HTTP 404, 본문 "Resource not found." 같은 DOI의 `/agency`는 200이고 등록 기관이 DataCite다. 곧 404는 DOI가 없다는 뜻이 아니라 Crossref에 등록된 레코드가 없다는 뜻이다.

## 내 생각
- 철회를 알려면 `updated-by`의 `type`을 본다. 제목의 "RETRACTED:"는 권고일 뿐이라 기대면 안 된다(추정).
- 출판사가 갱신을 등록하지 않아도 Retraction Watch가 채우지만, 철회 외 갱신은 덜 빠짐없다고 Crossref가 직접 쓴다. 정정이 없다는 것은 정정이 없었다는 증거가 아니다.
- 404를 받으면 `/agency`로 다른 등록 기관(DataCite 등)인지 먼저 가린다.

## 어디에 쓸까
- [[지식의 낡음]]
- 이미 기대는 곳: aind 템플릿 `check_sources.py`(출처 낡음 검사)와 [[지식의 낡음]]. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
