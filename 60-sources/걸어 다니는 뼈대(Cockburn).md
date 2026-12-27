---
type: source
created: 2026-12-19
area: [construction]
subject: []
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://web.archive.org/web/20080511171042/http://alistair.cockburn.us:80/index.php/Walking_skeleton
claim: 앨리스터 코오번이 이름 붙인 방법으로, 시스템의 주요 구성 요소를 처음부터 끝까지 잇는 최소 구현을 먼저 만들고 그것을 키워 간다.
checked: 2026-12-26
---
# 걸어 다니는 뼈대(Cockburn)

> 한 줄 요약: 주요 구성 요소를 끝에서 끝까지 연결한 아주 작은 구현을 먼저 만들고, 돌아가는 상태를 유지하면서 살을 붙인다.

## 출처
- 저자·기관: 앨리스터 코오번(Alistair Cockburn). 그의 위키 페이지 「Walking skeleton」(2008-02-20 수정본, 인터넷 아카이브 2008-05-11 사본). 원래 주소 alistair.cockburn.us/index.php/Walking_skeleton은 2026-12-26에 404다.
- 페이지는 정의를 『Crystal Clear』(2004)에서 옮겼다고 밝힌다. 코오번은 1994년쯤 이 방법을 처음 보았고 1997년 전에 이름 붙였다고 적는다.
- 2차 자료: Clint Shank, 「Start with a Walking Skeleton」, 『97 Things Every Software Architect Should Know』(O'Reilly) 60장. https://www.oreilly.com/library/view/97-things-every/9780596800611/ch60.html 은 2026-12-26 자동 접속이 막혀(403), CC BY 3.0으로 옮겨 실은 사본에서 읽었다.

## 핵심
1. 걸어 다니는 뼈대는 작은 끝에서 끝까지 기능을 하는 아주 작은 구현이다. 최종 아키텍처를 쓸 필요는 없지만 주요 아키텍처 구성 요소를 이어야 한다. 그 뒤 아키텍처와 기능을 나란히 키운다(코오번).
2. 각 부분은 완성되지 않았지만 서로 이어져 있고, 그 뒤로도 계속 이어진 채로 둔다. 시스템은 한번 돌아가기 시작하면 프로젝트가 끝날 때까지 돌아가는 상태를 유지한다(코오번).
3. 스파이크와 다르다. 스파이크는 운영용이 아닌 습관으로 만들어 버린다. 걸어 다니는 뼈대는 운영 코드 습관과 회귀 시험으로 만든 영구 코드이고 시스템과 함께 자란다(코오번).

## 헷갈리는 것
- 코오번은 비슷한 생각으로 Poppendieck의 "spanning application"(2003)과 Hunt·Thomas의 "tracer bullets"(1999)를 든다.

## 어디에 쓸까
- [[걸어 다니는 뼈대]]
