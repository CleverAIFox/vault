---
type: source
created: 2026-12-24
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2208.06178
creator: ["Ivan Habernal", "Daniel Faber", "Nicola Recchia", "Sebastian Bretthauer", "Iryna Gurevych", "Indra Spiecker genannt Döhmann", "Christoph Burchard"]
claim: 유럽인권재판소 판결 373건에 법률 논증 전용 주석 체계로 논증 구간 1만 5천 개를 주석해, 법 판결문의 논증을 라벨링하는 말뭉치와 방법을 만들었다.
checked: 2026-12-24
---
# 법률 논증 마이닝(Habernal)

> 한 줄 요약: 판결문에서 법률 논증을 찾아 라벨을 붙이는 주석 체계와 말뭉치. 법 라벨링 코드북 설계의 선례다.

## 출처
- 저자·기관: Habernal, Faber, Recchia, Bretthauer, Gurevych, Spiecker genannt Döhmann, Burchard. arXiv 2208.06178 v2(2023-05-17). Artificial Intelligence and Law 게재(doi 10.1007/s10506-023-09361-y)
- 연도: 2022(arXiv 2208.06178 첫 판)

## 핵심
1. 유럽인권재판소 절차의 법률 논증을 위한 새 주석 체계를 설계했다.
2. 판결 373건, 230만 토큰, 주석한 논증 구간 1만 5천 개의 말뭉치를 만들었다.
3. 주석자 간 일치도 수치는 초록에 없어 「확인 필요」.

## 내 생각
- maat 코드북처럼 법 판단을 라벨로 나눌 때, 법률가가 함께 주석 체계를 설계한 선례로 쓴다.

## 어디에 쓸까
- [[조례 제정 범위]] 라벨 축 설계
- maat 코드북
- 쓸 곳: CleverAIFox/aind#27(라벨링 방법론 일반화, aind 0.10.0). 이 이슈의 근거 줄이 Habernal 2022를 든다(2026-12-27 조사).
