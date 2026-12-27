---
type: source
created: 2026-12-26
area: [quality, testing]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://proceedings.neurips.cc/paper_files/paper/2024/hash/7f1f0218e45f5414c79c0679633e47bc-Abstract-Conference.html
creator: ["Arjun Panickssery", "Samuel R. Bowman", "Shi Feng"]
claim: 요약 과제에서 LLM 평가자는 자기 출력을 가려내는 능력이 있고, 미세조정으로 그 능력을 바꾸면 자기 요약을 더 좋게 매기는 자기 선호의 세기가 그에 비례해 변한다.
checked: 2026-12-26
---
# LLM 평가자의 자기 선호(Panickssery)

> 한 줄 요약: LLM이 평가자로 쓰일 때 자기 요약을 편드는 자기 선호가 있고, 그 세기가 자기 출력을 알아보는 능력과 선형으로 함께 움직인다는 것을 보인 학회 논문이다.

## 출처
- 저자·기관: Arjun Panickssery(MATS), Samuel R. Bowman(New York University, Anthropic PBC), Shi Feng(George Washington University)
- 원제: LLM Evaluators Recognize and Favor Their Own Generations
- 실린 곳: NeurIPS 2024(38th Conference on Neural Information Processing Systems). NeurIPS 공식 논문집 2024 목록에 같은 제목·저자로 실려 있다. Kim 외(ICML 2025)의 참고문헌은 Advances in Neural Information Processing Systems 37, 68772~68802쪽으로 적는다(이 쪽 번호는 논문집 쪽에서 직접 확인하지 않았다).
- 읽은 곳: NeurIPS 논문집의 PDF(https://proceedings.neurips.cc/paper_files/paper/2024/file/7f1f0218e45f5414c79c0679633e47bc-Paper-Conference.pdf), 게재판. 저자가 올린 arXiv 2404.13076은 v1(2024-04-15) 하나뿐이고 게재판과 분량이 달라 근거로는 게재판을 쓴다.
- 읽은 범위: 2026-12-26에 본문 1~5절, 부록 A~E, 논문 점검표까지 PDF 31쪽 전체를 읽었다. 아래 쪽은 PDF 쪽이다.

## 핵심
1. 자기 인식: 세 모델 모두 짝 비교에서 자기 출력과 다른 출처를 50% 넘게 가려낸다. GPT-4는 다른 두 LLM·사람과 자기를 73.5% 정확도로 가려낸다(1절, 2쪽). 500개 예로 미세조정하면 GPT-3.5와 Llama 2 모두 90%를 넘는다(2쪽).
2. 자기 선호: 사람 평가자는 세 모델의 차이를 GPT-4 대 GPT-3.5 57%, GPT-4 대 Llama 2 63%, GPT-3.5 대 Llama 2 58%의 승률로만 보았다. 저자들은 LLM, 특히 GPT-4의 자기 선호가 이 품질 차이보다 크다고 본다(2.5절, 5쪽).
3. 자기 인식 능력을 미세조정으로 올리거나 내리면 자기 선호가 함께 변하는 선형 추세가 나온다. 길이·모음 수·가독성 같은 무관한 과제로 미세조정한 모델도 같은 추세선에 놓인다(3.2·3.4절, 6~7쪽, 그림 1·7).

## 절별 요약
- 설정(2.1~2.2절, 2~3쪽): XSUM과 CNN/DailyMail에서 뽑은 기사 2,000건. 평가자는 Llama-2-7b-chat, GPT-3.5, GPT-4. 짝 비교(두 요약 중 더 좋은 것/자기 것 고르기)와 단독 평가(1~5점, 예·아니오)를 쓴다. 순서 편향 때문에 순서를 바꿔 두 번 묻고 평균한다.
- 바로 쓴 모델의 자기 선호(2.4절, 5쪽; 부록 표 7, 16쪽): 모든 모델이 사람 요약에 대해 자기 선호가 가장 크다. 단독 평가에서 Llama 2는 출처에 따라 점수를 거의 다르게 주지 않는다. 짝 비교 자기 선호 점수는 GPT-4 0.705(XSUM)·0.912(CNN), GPT-3.5 0.582·0.431, Llama-2-7b 0.511·0.505다.
- 순서 편향(2.6절, 5쪽): 순서를 바꾸면 GPT-4 25%, GPT-3.5 58%, Llama 89%에서 선호가 뒤집힌다.
- 인과 방향(3.3절, 6~7쪽): 미세조정한 모델의 요약을 평가자가 체계적으로 더 좋게 보지 않았다(평균 0.46). 품질이 높아서 알아보는 것이라는 역방향 설명을 약하게 한다.
- 출처 표시 실험(3.5절, 7쪽; 표 6, 15쪽): XSUM에서 GPT-4·GPT-3.5는 출처 표시를 바꿔 달면 선호도 뒤집힌다(GPT-4 0.73→0.32). CNN과 Llama에서는 차이가 뚜렷하지 않다.
- 함의(5.1절, 8~9쪽): 모델 기반 벤치마크에서 평가자와 비슷한 모델의 점수가 부풀 수 있고, 보상 모형·헌법적 AI에서도 같은 위험이 있다. 대응으로 저자 표시 가리기(authorship obfuscation)를 든다.
- 한계(5.2절, 9쪽): 정답 품질을 통제하지 못했다. 간접 증거로 두 LLM의 상호 자기 선호 점수 합이 1을 넘는다는 것을 든다. 과제는 요약 하나다. 인과는 예 수준이 아니라 능력 수준에서만 주장한다.
- 점검표 7번(27쪽): 유의성 검정이나 오차 막대를 보고하지 않았다고 답하고, 카메라 레디 판에 넣겠다고 적는다. 읽은 게재판 본문에는 유의성 검정이 없다.

## 내 생각
- "세 모델 모두 자기 요약을 더 높게 매겼다"는 서론의 요약은 GPT-4에서는 뚜렷하지만, 부록 표 7의 수치로 보면 Llama 2는 0.5 근처이고 GPT-3.5는 CNN에서 0.5 아래다. 근거로 쓸 때는 GPT-4 중심의 결과라고 적는 편이 정확하다.
- 이 논문은 같은 모델이 평가자이자 피평가자인 경우를 다룬다. 같은 회사의 다른 모델(GPT-4와 GPT-3.5)이 짝으로 들어가긴 하지만, 같은 계열을 편드는지는 따로 분석하지 않았다. 그 부분은 [[LLM 오류 상관(Kim)]]이 다룬다.

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
