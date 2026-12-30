---
type: source
created: 2026-12-30
area: [math, methods]
subject: [ccs/mathematics-of-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: book
url: https://doi.org/10.1002/9780470377963
creator: [Gerald van Belle]
claim: n번 시도에서 사건이 한 번도 없었으면 그 사건의 발생률의 95% 상한은 대략 3/n이다(셋의 규칙). 이는 n개 표본의 합이 0일 확률 e^(-nλ)를 0.05로 놓고 풀어 nλ = -ln(0.05) ≈ 2.996 ≈ 3에서 나온다.
checked: 2026-12-30
---
# Statistical Rules of Thumb 2판 표본 크기 장(van Belle)

> 한 줄 요약: 통계 상담에서 쓰는 어림 규칙을 모은 책의 2장(표본 크기)이다. 2.12절이 「사건이 0번일 때 95% 상한은 3/n」인 셋의 규칙(rule of threes)과 그 근거를 적는다.

## 출처
- 원제: Statistical Rules of Thumb, Second Edition, Chapter 2 Sample Size
- 저자·기관: Gerald van Belle. 출판사 John Wiley & Sons
- 판/날짜: 2판, 2008(Crossref의 doi:10.1002/9780470377963 기록). 받은 PDF의 제목 정보도 SecondEditionSTRUTS이고, 2장은 책의 27~51쪽이다.
- 읽은 곳: 저자 누리집의 2장 PDF http://vanbelle.org/chapters/webchapter2.pdf 전체. 셋의 규칙은 2.12절, 49~50쪽(2026-12-30 읽음). 누리집 첫 쪽(http://vanbelle.org/)은 출판사 Wiley가 이 장을 올리도록 허락했고 개인 사용으로 내려받을 수 있다고 적는다. 누리집이 https로 열리지 않아 url 필드에는 책의 DOI를 적는다.
- 종류: 책(출판사 허락으로 저자가 무료로 공개한 장). 심사 받은 논문이 아니다. 개념의 설명에 쓴다.
- 더 좋은 자료를 찾아봤나: 찾아봤다. 아래 「원전과 다른 자료」를 본다.

## 핵심
1. 2.12절의 규칙: n번 시도에서 사건이 한 번도 관찰되지 않았으면, 발생률의 95% 상한은 3/n이다(식 2.44, 49쪽).
2. 보기: 20번의 수술에서 사망이 없었으면 95% 상한은 3/20 = 0.15다. 즉 사망률이 아직 15%까지일 수 있다(Illustration, 49쪽).
3. 근거: Y를 평균 λ인 포아송 변수로 두고 n개 표본을 쓴다. 독립인 포아송 변수의 합도 포아송이라 합은 평균 nλ인 포아송이다. 합이 0일 확률 e^(-nλ)를 0.05로 놓으면 nλ = -ln(0.05) = 2.996 ≈ 3이고, λ = 3/n이다. 저자는 이것을 셋의 규칙의 「한 가지 판」이라고 부른다(Basis of the Rule, 식 2.45~2.47, 49쪽).
4. 같은 식을 n에 대해 풀면 「적어도 하나를 95% 확실히 잡으려면 얼마나 많이 뽑아야 하나」에 답한다. 예: 1리터에 λ개 있는 미생물을 적어도 하나 잡으려면 3/λ리터를 뽑는다(Discussion and Extensions, 49~50쪽).
5. Louis(1981)가 이항 모형으로 이 규칙을 이끌었고, 이 값이 균등 사전분포를 쓴 95% 베이즈 예측 구간이기도 하다고 지적했다. 흥미로운 논의로 Hanley와 Lippman-Hand(1983)를 든다(50쪽).
6. 이 결과를 쓰는 열쇠는 사건 없이 지난 시도의 수를 안다는 것이다. 사건이 하나 이상일 때도 비슷한 규칙을 만들 수 있다(50쪽).
7. 이 절은 n이 얼마 이상이어야 하는지, 정확한 이항 상한과 얼마나 다른지는 적지 않는다.

## 원전과 다른 자료
- Hanley JA, Lippman-Hand A. If nothing goes wrong, is everything all right? Interpreting zero numerators. JAMA 1983;249(13):1743–1745. doi:10.1001/jama.1983.03330370053031, PMID 6827763. 있으나 열지 못함. https://doi.org/10.1001/jama.1983.03330370053031 은 jamanetwork.com으로 넘어가 HTTP 403을 받았다(2026-12-30). PubMed(efetch)에는 초록이 없고, Europe PMC는 「Subscription required」로 적는다. 그래서 이 노트는 원전 대신 위 책을 쓴다. 받을 주소: https://doi.org/10.1001/jama.1983.03330370053031
- Eypasch E, Lefering R, Kum CK, Troidl H. Probability of adverse events that have not yet occurred: a statistical reminder. BMJ 1995;311(7005):619–620. doi:10.1136/bmj.311.7005.619, PMC2550668. 있으나 본문을 열지 못함. PMC 쪽(https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668/)에서 초록만 읽었다. 본문은 스캔 PDF뿐이고, PMC의 PDF 주소는 자동 요청에 확인 절차(작업 증명) 쪽을 돌려주었으며, Europe PMC의 PDF 주소와 bmj.com 쪽은 HTTP 403이었다(2026-12-30). 초록은 Hanley의 식으로 95% 신뢰구간의 상한을 3/n(n > 30일 때)으로 적는다. 본문을 읽지 않았으므로 자료 노트를 따로 두지 않는다. 받을 주소: https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668/
- Turpin 외, A modified rule of three for the one-sided binomial confidence interval. Int J Biostat 2024. doi:10.1515/ijb-2022-0061. 있으나 열지 못함(Europe PMC 「Subscription required」). Europe PMC의 초록은 모든 시도가 성공했을 때 정확한 한쪽 하한이 α^(1/n)이고 보통의 셋의 규칙이 1 - 3/n이라고 적는다. 본문을 읽지 않았으므로 근거로 쓰지 않는다. 받을 주소: https://doi.org/10.1515/ijb-2022-0061
- 정확한 이항 신뢰구간의 계산법은 [[통계 방법 전자 편람(NIST·SEMATECH)]] 7.2.4.1절에 있다. 그 절은 3/n 규칙을 적지 않는다.

## 내 생각
- 아래는 내 계산이다(자료에 없는 숫자). 사건 0번, 한쪽 95% 정확 이항 상한은 (1 - p)^n = 0.05를 풀어 1 - 0.05^(1/n)이다. NIST 편람 7.2.4.1의 정확한 방법에서 결함 수를 0으로 두고 α/2 자리에 한쪽 수준 0.05를 넣은 것이다.

| n | 정확한 상한 1 - 0.05^(1/n) | 3/n | 두쪽 95% 정확 상한 1 - 0.025^(1/n) |
| --- | --- | --- | --- |
| 20 | 13.9% | 15.0% | 16.8% |
| 30 | 9.5% | 10.0% | 11.6% |
| 67 | 4.37% | 4.48% | 5.36% |
| 100 | 2.95% | 3.0% | 3.62% |
| 200 | 1.49% | 1.5% | 1.83% |

- 3/n은 정확한 한쪽 상한보다 조금 크다. 그래서 「0번이면 오류율은 3/n 아래」라고 쓰면 조금 보수적이다. 두쪽 95% 구간의 위끝을 쓰면 상한이 더 커진다(n = 67에서 약 5.4%). 어느 쪽 구간인지 적어야 한다.

## 어디에 쓸까
- aind ADR-0027(사람 판정 틀), aind#29, [[시험 재설계(네 층)]]: 「틀림이 0개일 때 95% 상한은 대략 3/n」의 근거. 최종 100개 가운데 진짜가 약 67개면 하나도 놓치지 않아도 상한은 약 4.4%다(내 계산).
