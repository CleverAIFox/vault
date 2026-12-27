---
type: source
created: 2026-12-26
area: [construction, quality]
subject: [ccs/software-and-its-engineering]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://abseil.io/resources/swe-book/html/ch20.html
creator: ["Caitlin Sadowski"]
claim: Google의 정적 분석은 대개 새로 생긴 경고나 고친 줄의 경고만 보여 준다. 잘 돌아가는 코드의 옛 문제는 보안 문제처럼 특히 중요할 때만 드러내 고친다.
checked: 2026-12-26
---
# 정적 분석(Sadowski)

> 한 줄 요약: Google이 정적 분석을 코드 리뷰와 빌드에 넣어 쓰는 방식을 정리한 글이다. 옛 코드보다 새로 생긴 경고에 집중한다.

## 출처
- 저자: Caitlin Sadowski. 편집 Lisa Carey
- 원제: Static Analysis (Software Engineering at Google 20장)
- 책: Titus Winters, Tom Manshreck, Hyrum Wright 엮음, O'Reilly, 2020년 3월
- 확인 범위: 2026-12-26에 웹판 20장에서 머리말, 규모와 사용성 원칙 절, 맞춤 프리서브밋 문단을 읽었다. 나머지 절은 훑지 않았다.

## 핵심
1. 분석은 대기 중인 변경이 건드린 파일에 맞추고, 결과는 대개 고친 파일이나 줄에만 보여 준다. 수십억 줄 코드베이스에서 제때 결과를 내려는 것이다.
2. 새로 생긴 경고에 집중한다. 자주 고치지 않는 코드에서 경고를 고치다 버그를 낼 수 있기 때문이다. 예로 죽은 코드 경고를 고치려고 호출을 더하면 시험하지 않은 코드가 갑자기 돌 수 있다.
3. 옛 문제는 보안 문제나 큰 버그 수정처럼 특히 중요할 때만 드러내 고친다.
4. 새 경고나 고친 줄의 경고를 보여 주면 경고를 보는 개발자가 그 맥락을 가장 잘 안다.

## 절별 요약
- 정적 분석은 지원 종료 과정에서 새 API로 옮기는 동안 되돌아감을 막는 도구로도 쓴다.
- 팀은 회사 공통 검사 위에 자기 프리서브밋을 더할 수 있다. 새 프로젝트는 옛 코드가 많은 프로젝트보다 엄격한 기준을 둘 수 있다. 이런 검사는 대규모 변경을 어렵게 해서, 설명에 `CLEANUP=`가 있는 변경은 일부를 건너뛴다.

## 어디에 쓸까
- [[비소급]]
