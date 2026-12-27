---
type: source
created: 2026-12-26
area: [maintenance, operations]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://info.arxiv.org/help/api/user-manual.html
creator: ["arXiv"]
claim: arXiv API는 판 번호 없이 id_list로 물으면 최신 판을 주고, 항목의 published는 1판 제출일, updated는 받은 판의 제출일이며, 철회는 지우지 않고 철회 사유를 Comments에 단 새 판으로 기록한다.
checked: 2026-12-26
---
# arXiv API 판과 철회 기록(arXiv)

> 한 줄 요약: arXiv 논문은 판(vN)이 올라가며 바뀐다. API 응답의 `<id>` 끝 판 번호와 `<updated>`로 새 판을 알 수 있고, 철회도 새 판 하나로 남는다.

## 출처
- 저자·기관: arXiv(공식 도움말 info.arxiv.org). 페이지에 날짜 표시가 없다.
- 읽은 곳(2026-12-26, 공식 사이트):
  - *arXiv API User's Manual*(위 url): 3.3절(Atom 피드 구조), 3.1.1절(질의, 3초 간격 권고), 5.1.1절(판), 5.2절(결과 요소 표)을 읽었다. 4절 예제 코드는 읽지 않았다.
  - *Withdraw / Retract a Submission*(https://info.arxiv.org/help/withdraw.html): 전문.
- 실제 응답: `http://export.arxiv.org/api/query?id_list=1706.03762`(https로 301 넘김)를 2026-12-26에 받았다.

## 핵심
1. 판(5.1.1절): 처음 올리면 1판이고, 고쳐 다시 올릴 때마다 판 번호가 오른다. 어느 판이든 언제나 받을 수 있다. `id_list`에 판 없이 id만 넣으면 최신 판을, `vN`을 붙이면 그 판을 준다.
2. 항목 요소(3.3.2.1절, 5.2절): `<id>`는 초록 페이지로 가는 URL(`http://arxiv.org/abs/id`)이다. `<published>`는 1판이 제출·처리된 날, `<updated>`는 받은 판이 제출·처리된 날이다. 1판이면 둘이 같다.
3. `<arxiv:comment>`(3.3.2.4절): "the typical author comments found on most arXiv articles"를 담는다. 예는 "23 pages, 8 figures and 4 tables"다.
4. 철회(*Withdraw* 문서): 공개된 논문은 완전히 지울 수 없다. 철회하면 "withdrawn"으로 표시된 새 판이 생기고, 그 판은 철회 사유를 보이며 전문으로 바로 이어지지 않는다. 철회 사유는 Comments 칸에 적혀 공개된다. 이전 판과 전문은 계속 받을 수 있고, 제출 이력에는 새 판 옆에 "(withdrawn)"이 붙는다.

## 절별 요약
### 피드 수준 요소와 호출 간격(3.1.1절, 3.3.1.1절)
- 피드의 `<updated>`는 "Set to midnight of the current day"라고 쓴다. arXiv는 24시간 주기로 제출을 처리해 새 논문이 자정 뒤에야 API에 나오므로, 같은 질의를 하루에 두 번 넘게 부를 까닭이 없고 결과를 캐시하라고 한다.
- 여러 번 이어 부를 때는 호출 사이에 3초를 두라고 권한다. `max_results`는 한 번에 최대 30000건, 2000건씩 나눠 받는다.

### 실제 응답(2026-12-26, `id_list=1706.03762`)
- 항목 `<id>`: `http://arxiv.org/abs/1706.03762v7`, 곧 7판이다. 제목 "Attention Is All You Need".
- `<published>` 2017-06-12T17:57:34Z, `<updated>` 2023-08-02T00:41:18Z.
- `<arxiv:comment>`: "15 pages, 5 figures".
- 피드의 `<updated>`는 2026-12-26T11:28:21Z였다. 매뉴얼의 "당일 자정" 설명과 다르다.

## 내 생각
- API 매뉴얼에는 철회 이야기가 없다("withdraw"는 탐색 메뉴에만 나온다). 철회 판의 API 응답에서 `<arxiv:comment>`에 무엇이 들어가는지는 도움말 두 쪽을 합쳐 짐작할 뿐이다. 철회 사유가 Comments 칸에 들어가므로 comment에 그 사유가 담길 것 같지만, "withdrawn"이라는 낱말이 반드시 들어간다고 문서가 말하지는 않는다. 실제 철회 논문의 응답으로 확인 필요.
- 새 판이 나왔는지는 판 없이 질의해 `<id>`의 판 번호를 저장해 둔 값과 견주면 된다. `<updated>`는 판 제출일이라, 판이 바뀌지 않은 메타데이터 수정까지 알려 주는지는 문서에 없다.

## 어디에 쓸까
- [[지식의 낡음]]
- [[수집 주기]]
- 이미 기대는 곳: aind 템플릿 `check_sources.py`(출처 낡음 검사)와 [[지식의 낡음]]. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
