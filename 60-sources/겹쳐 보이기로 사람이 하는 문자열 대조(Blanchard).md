---
type: source
created: 2026-12-28
area: ["quality", "design"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2610.39084
creator: ["Enka Blanchard", "Ted Selker", "Alan T. Sherman", "Levi Gabasova", "Mehdi Bouhamidi", "Ryan Robucci"]
claim: "참가자 178명이 두 문자열이 같은지 판단한 온라인 실험 둘에서, 두 문자열을 겹쳐 보인 방식은 나란히 보인 방식보다 대부분 2~3배 빨랐고 긴 문자열에서 더 정확했지만, 오류율은 대부분의 문항에서 4% 이상이었다."
checked: 2026-12-28
---
# 겹쳐 보이기로 사람이 하는 문자열 대조(Blanchard)

> 한 줄 요약: 사람이 두 문자열(5~15자, 짧은 문단)의 일치를 확인할 때 겹쳐 보이기(Overlay)와 나란히 보이기(Adjacent), 가로·세로 배치를 견준 사용자 실험의 사전 인쇄본이다.

## 출처
- 서지: Enka Blanchard, Ted Selker, Alan T. Sherman, Levi Gabasova, Mehdi Bouhamidi, Ryan Robucci, Usable String Matching by Humans through Overlaid Presentation: Turning Syntactic Tasks into Perceptual Tasks, arXiv:2610.39084v1 [cs.CR], 2026-10-29 (17쪽과 부록). DOI 없음(같은 제목의 SSRN 사전 인쇄본 doi:10.2139/ssrn.6218183이 Crossref에 있다)
- 읽은 곳: https://arxiv.org/pdf/2610.39084 (v1, 본문 1~7절 전체. 참고문헌과 부록 A·B는 읽지 않음)

## 핵심
1. 설계(4.1절): 파일럿 76명과 본실험 102명, 모두 무급 자원자다(4.2절). 한 사람이 20문항을 풀었다. 문자열은 같거나, 한 글자가 무작위로 바뀌거나, 비슷하게 생긴 글자로 바뀌었다(예: 1과 l). Overlay는 파랑·빨강 두 줄이 움직여 몇 픽셀 어긋나게 겹친다. 제한 시간은 30초다.
2. 정확도(5.2절, 표 1·2): 오류율은 최소 1.3%, 최대 60.5%였다. 5자 문자열은 6%를 넘지 않았고, 문단 길이는 17.4~60.5%였다. 긴 문자열(15자와 문단)에서 Overlay가 더 정확했으나, 보정 뒤에도 유의한 쌍 비교는 문단 길이에서 하나였다.
3. 속도(5.3절, 표 4): Overlay는 5자를 뺀 비교에서 Adjacent보다 약 1.4~3.5배 빨랐다. 같은지 확인하기(Match)는 차이 찾기보다 1.23~1.82배 오래 걸렸다. 세로 배치는 가로보다 최대 27% 빨랐으나 효과가 약하다.
4. 혼합 모형(5.4절, 표 6·7): 정확도에 유의한 예측 변수는 길이뿐이었고 Overlay의 정확도 효과는 유의하지 않았다(문단 포함 p=0.649). 속도에서는 Overlay 효과가 가장 컸다.
5. 한계(4.3절, 6.3절): 서버·코딩 문제로 자료 일부를 잃었고 응답 27개 미만 문항은 버렸다. 문항 순서 자료도 잃어 학습·피로 분석을 하지 못했다. 참가자에게 정확하거나 빠를 유인이 없었고, 한 화면만 썼다.
6. 동기(1절): 종단 간 검증 투표(Scantegrity II), IBAN 송금, 암호 키 지문 확인처럼 기계를 완전히 믿을 수 없는 상황에서 사람이 문자열을 비교하는 일을 다룬다.

## 주의
- 심사 전 사전 인쇄본이다. arXiv 설명란은 짧은 판이 International Journal of Human-Computer Studies에 조건부 채택되었다고 적지만 게재판은 찾지 못했다.
- 정확도에서 Overlay의 우위는 쌍 비교와 표 2에 기대며 혼합 모형에서는 유의하지 않았다. 표 2에서 10자 문자열은 Overlay 평균 오류(7.2%)가 Adjacent(4.5%)보다 높다.
- Overlay에는 애니메이션과 색이 함께 들어가 변수가 섞였다(6.3절). 대상은 법률 문서가 아니라 무작위 문자열과 의미 없는 문단이다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
