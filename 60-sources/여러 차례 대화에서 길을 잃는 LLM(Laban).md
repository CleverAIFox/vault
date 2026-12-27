---
type: source
created: 2026-12-27
area: [requirements, quality]
subject: [ccs/computing-methodologies, ccs/human-centered-computing]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://openreview.net/forum?id=VKGTGGcwl6
creator: ["Philippe Laban", "Hiroaki Hayashi", "Yingbo Zhou", "Jennifer Neville"]
claim: 요구를 여러 차례에 나눠 주면 LLM 15개의 성능이 한 번에 다 준 경우보다 평균 39% 떨어졌다. 떨어진 것은 대부분 능력(평균 −16%)보다 신뢰성(흔들림 평균 +112%)이었고, 일찍 가정을 세워 답을 내고 그 답에 기대는 것이 원인이었다. 여러 차례에 나눈 것을 한 번에 모아 주면 성능이 거의 돌아왔다. ICLR 2026 본 학회 논문(Oral)이다.
checked: 2026-12-27
---
# 여러 차례 대화에서 길을 잃는 LLM(Laban)

> 한 줄 요약: 같은 요구를 한 번에 주지 않고 조각내 여러 차례에 나눠 주면 LLM이 크게 흔들린다. 일찍 가정을 세워 답하고 그 답에 매달리기 때문이다. ICLR 2026 본 학회 논문이다.

## 출처
- 저자: Philippe Laban, Jennifer Neville(Microsoft Research), Hiroaki Hayashi, Yingbo Zhou(Salesforce Research)
- 원제: LLMs Get Lost In Multi-Turn Conversation
- 실린 판(2026-12-27 확인): ICLR 2026 본 학회 Oral(The Fourteenth International Conference on Learning Representations), https://openreview.net/forum?id=VKGTGGcwl6 . 초록은 과제 여섯에서 평균 39% 하락, 능력은 조금 줄고 신뢰성이 크게 떨어진다고 적는다. 실린 판은 초록과 서지만 읽었다(OpenReview PDF가 403). 아래 핵심의 숫자 가운데 초록에 없는 것은 arXiv 판에서 옮긴 것이고, 실린 판에서 같은지는 확인 필요.
- arXiv 판: v1(2025-05-09), https://arxiv.org/abs/2505.06120
- 읽은 곳: 초록 쪽 전체와 HTML 본문의 1절~7.4절을 원문으로 읽었다(2026-12-27). 8절 결론, 9절 한계, 부록은 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 설정: 지시를 조각(shard)으로 나눠 한 차례에 많아야 하나씩 내보낸다. 한 번에 다 준 것(Full), 조각을 이어 한 번에 준 것(Concat)과 비교한다. 과제 여섯(코드, DB, 함수 호출, 수학, 데이터→글, 요약), 지시 600개, LLM 15개, 20만 번 넘는 모의 대화.
2. 성능 하락: 여섯 과제 평균 −39%(초록, 6.1절). 그림 1 설명에는 −35%라 적혀 있어 서로 다르다. 한 번에 이어 준 Concat은 Full의 95.1%로, 조각내는 과정에서 정보가 빠진 탓이 아니다.
3. 나누어 보기(6.2절): 능력(상위 90% 점수) 하락은 평균 16%로 작고, 흔들림(90%−10% 차이)은 평균 112% 늘었다. 같은 지시에서 가장 잘된 회차와 가장 못된 회차가 평균 50점 차이 났다. 여러 차례에서는 모든 모델의 흔들림이 비슷했다.
4. 원인(6.2절): 일찍 가정을 세워 완성된 답을 낸다. 앞서 낸 틀린 답에 기대 답이 부푼다. 첫 차례와 마지막 차례에 치우친다. 답이 장황해 가정이 늘어난다. 추론 모델도 낫지 않았다.
5. 완화(7절): 끝에 모든 요구를 다시 모아 주면(Recap) GPT-4o 59.1 → 76.6(Full 93.0). 매 차례 쌓아 주면(Snowball) 하락의 15~20%를 되찾는다. 온도를 낮춰도 여러 차례의 흔들림은 크게 줄지 않았다. 저자는 요구를 모아 새 대화를 시작하라고 권한다.
6. 한계: 모의 사용자를 쓴 자동 시뮬레이션이라 실제 대화의 하락은 이보다 클 것이라고 저자는 본다. 영어 분석 과제에 한정된다. 문장 단위 번역처럼 한 차례씩 끝나는 과제에서는 하락이 없었다.

## 어디에 쓸까
- CleverAIFox/aind#116(요구 누락 막기): 대화로 흩어 준 요구를 이슈의 칸으로 모아 두는 근거
- [[이슈를 닫으며 기술 넷을 말없이 빠뜨림]]
- 이미 기대는 곳: [[이슈를 닫으며 기술 넷을 말없이 빠뜨림]](2026-12-27 조사에서 링크를 더했다).
