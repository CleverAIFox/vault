---
type: source
created: 2026-12-27
area: [process, construction]
subject: [ccs/software-and-its-engineering, ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2308.00352
creator: ["Sirui Hong", "Mingchen Zhuge", "Jiaqi Chen", "Xiawu Zheng", "Yuheng Cheng", "Ceyao Zhang", "Jinlin Wang", "Zili Wang", "Steven Ka Shing Yau", "Zijuan Lin", "Liyang Zhou", "Chenyu Ran", "Lingfeng Xiao", "Chenglin Wu", "Jürgen Schmidhuber"]
claim: MetaGPT는 표준 작업 절차(SOP)를 따라 에이전트가 대화 대신 요구 문서·설계 문서·인터페이스 명세 같은 정해진 양식의 결과물로 주고받게 한다. LLM끼리의 잡담이 일으키는 환각과 여러 차례 주고받으며 생기는 정보 왜곡을 줄이기 위해서다. 에이전트는 공유 메시지 풀에 올리고 자기 역할에 맞는 정보만 구독한다.
checked: 2026-12-27
---
# MetaGPT 다중 에이전트 협업(Hong)

> 한 줄 요약: 소프트웨어 회사의 작업 절차를 본떠 역할별 에이전트가 정해진 양식의 문서로 주고받는 다중 에이전트 틀이다. 자유 대화를 피하는 이유를 환각과 정보 왜곡으로 든다.

## 출처
- 저자: Sirui Hong(DeepWisdom) 외 14명, 교신 저자 Chenglin Wu
- 원제: MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework
- 판: arXiv v1(2023-08-01)부터 v7(2024-11-01)까지. 읽은 초록 쪽에는 학회 표시가 없다. 실린 판(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인): ICLR 2024 본 학회 Oral, https://openreview.net/forum?id=VtmBAGCN7o . CC BY 4.0.
- 읽은 곳: 초록 쪽 전체와 HTML v7 본문의 앞 약 40%(서론, 3절 방법, 4절 실험의 앞부분)를 원문으로 읽었다(2026-12-27). 표 1·3의 수치, 부록 D(한계)는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 문제(초록): LLM을 단순히 이어 붙이면 연쇄 환각 때문에 논리가 어긋나 복잡한 일이 어려워진다.
2. SOP(초록, 3.1절): 표준 작업 절차를 프롬프트 순서로 옮겨, 전문성을 가진 에이전트가 중간 결과를 검증하고 오류를 줄이게 한다. 제품 관리자는 PRD, 설계자는 시스템 설계, 프로젝트 관리자는 일 배분, 엔지니어는 코드, QA는 시험을 맡아 차례로 일한다.
3. 정해진 양식(서론, 3.2절): 다른 연구와 달리 에이전트가 요구 문서, 설계 결과물, 흐름도, 인터페이스 명세 같은 구조화된 출력을 내야 한다. LLM끼리의 잡담이 일으키는 환각 위험을 줄인다. 대화를 여러 차례 주고받으면 원래 정보가 크게 왜곡될 수 있다(전화 놀이 비유). 그래서 대화가 아니라 문서와 그림으로 주고받고, 문서에 필요한 정보가 다 들어 있어 빠지거나 상관없는 내용을 막는다.
4. 공유 메시지 풀(3.2절): 모든 에이전트가 전역 메시지 풀에 올리고, 역할 프로필에 따라 따라갈 정보를 고른다(발행-구독). 에이전트는 선행 의존을 모두 받은 뒤에만 움직인다.
5. 실행 피드백(3.3절): 엔지니어가 단위 시험을 돌려 통과하거나 최대 3번 재시도할 때까지 고친다. MBPP에서 5.4%p 올렸다(서론).
6. 결과: HumanEval과 MBPP에서 Pass@1 85.9%와 87.7%. 어느 수치가 어느 벤치마크인지 본문 글에서 짝을 확인하지 못했다(그림 4). 저자 자체 과제 SoftwareDev에서 과제 완료율 100%.
7. 정해진 양식으로 주고받는 효과만 따로 떼어 본 실험은 읽은 부분에서 찾지 못했다.

## 내 생각
- 정해진 양식의 효과는 실험으로 분리되지 않았고 역할 분담, 실행 피드백과 함께 묶여 있다. "양식이 낫다"의 근거로는 저자의 설계 이유로만 쓴다.

## 어디에 쓸까
- aind 저장소끼리 주고받는 규칙(CleverAIFox/aind#108): 대화 대신 정해진 칸이 있는 이슈 양식으로 주고받는 까닭
- 이미 기대는 곳: aind ADR-0016(저장소끼리 GitHub로 주고받기). ADR은 vault#152만 적었다. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
