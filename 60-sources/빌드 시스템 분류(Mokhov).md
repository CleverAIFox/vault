---
type: source
created: 2026-12-25
area: [construction, configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3236774
creator: ["Andrey Mokhov", "Neil Mitchell", "Simon Peyton Jones"]
claim: 빌드 시스템은 저장해 두는 빌드 정보, 스케줄러, 리빌더의 조합으로 나눠 볼 수 있고, 최소성(바뀐 입력에 기대는 작업만 한 번씩 실행)이 빌드 시스템의 존재 이유다.
checked: 2026-12-25
archive: https://www.microsoft.com/en-us/research/uploads/prod/2018/03/build-systems.pdf
---
# 빌드 시스템 분류(Mokhov)

> 한 줄 요약: Make, Excel, Shake, Bazel을 스케줄러와 리빌더 두 부품으로 나눠 비교한 논문이다.

## 출처
- 저자: Andrey Mokhov, Neil Mitchell, Simon Peyton Jones
- 원제: Build Systems à la Carte
- 게재: Proc. ACM Program. Lang. 2권 ICFP, 논문 79, 2018년 9월, 29쪽
- 라이선스: CC BY 4.0
- 확인 범위: 2026-12-25에 Microsoft Research 사본 PDF 본문 2절과 표 1을 읽었다. ACM DOI 페이지는 자동 접근을 막아 열지 못했다.

## 핵심
1. 빌드 시스템은 바뀐 입력에 기대는 작업만, 빌드마다 한 번씩 실행해야 한다(정의 2.1, 최소성).
2. 빌드 시스템은 실행 순서를 정하는 스케줄러와 다시 할지 정하는 리빌더로 나뉜다.
3. 두 부품을 바꿔 끼우면 Shake와 Bazel의 장점을 합친 새 시스템을 만들 수 있다(5.4절).
4. 2 Background; 3.1 Common Vocabulary for Build Systems(https://www.microsoft.com/en-us/research/uploads/prod/2018/03/build-systems.pdf): 작업 설명, 목표 키, 저장소를 받아 목표 키와 그 모든 의존 대상이 최신 값을 갖는 새 저장소를 돌려주는 시스템으로, 개인 사용자와 큰 조직의 반복 작업 실행을 자동화한다.

## 절별 요약
| 시스템 | 저장하는 빌드 정보 | 스케줄러 | 의존성 | 최소 | 조기 중단 | 클라우드 |
| --- | --- | --- | --- | --- | --- | --- |
| Make | 파일 수정 시각 | 위상 정렬 | 정적 | 예 | 아니오 | 아니오 |
| Excel | 더러운 셀, 계산 사슬 | 재시작 | 동적 | 아니오 | 아니오 | 아니오 |
| Shake | 이전 의존성 그래프 | 일시 중단 | 동적 | 예 | 예 | 아니오 |
| Bazel | 클라우드 캐시, 명령 기록 | 재시작 | 동적(사용자 규칙은 정적) | 아니오 | 예 | 예 |

- 표는 논문 표 1을 옮겼다.
- 조기 중단(early cutoff)은 결과가 전과 같으면 뒤 작업을 건너뛰는 최적화다.
- Make는 파일 시각을 손으로 바꾸지 않는다는 가정에서만 최소다.

## 내 생각
- vault의 노트 검사도 바뀐 노트만 다시 보면 증분 처리가 된다. 다만 링크와 순환 검사는 다른 노트에 기대어 전체를 봐야 한다.

## 어디에 쓸까
- [[증분 처리]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[빌드 시스템]]
