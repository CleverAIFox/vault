---
type: source
created: 2026-12-29
area: ["computing"]
subject: ["ccs/general-and-reference", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: peer-reviewed
url: https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html
creator: ["David Goldberg"]
claim: "부동소수점 수를 ± d.dd…d × β^e로 나타내고 d.dd…d를 가수(significand)라 부르며, IEEE 754 형식의 가수·지수 배치와 지수의 치우친 표현을 설명한다."
checked: 2026-12-29
---
# 부동소수점 산술에 대해 컴퓨터 과학자가 알아야 할 것(Goldberg)

> 한 줄 요약: 부동소수점 수를 ± d.dd…d × β^e로 나타내고 d.dd…d를 가수(significand)라 부르며, IEEE 754 형식의 가수·지수 배치와 지수의 치우친 표현을 설명한다.

## 출처
- David Goldberg, "What Every Computer Scientist Should Know About Floating-Point Arithmetic", ACM Computing Surveys 23(1), 1991. Oracle Numerical Computation Guide 부록 D에 ACM 허락을 받아 다시 실음.
- 읽은 곳: https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html (Floating-point Formats #683, IEEE 754 형식 #809, Exponent #862), 2026-12-29 (2026-12-29 읽음)

## 핵심
1. Floating-point Formats(https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html#683): 부동소수점 수를 ± d.dd…d × β^e 꼴로 나타낼 때, p자리 숫자로 된 d.dd…d 부분이다.
2. Floating-point Formats; Exponent(https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html#683): 부동소수점 수를 ± d.dd…d × β^e 꼴로 나타낼 때 밑 β에 붙는 e로, 표현마다 허용되는 가장 큰 값 emax와 가장 작은 값 emin이 정해진다.
3. Floating-point Formats(https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html#683): 실수를 나타내는 표현의 하나로, 밑 β와 정밀도 p를 가지고 수를 ± d.dd…d × β^e 꼴로 나타내며, 허용되는 가장 큰 지수 emax와 가장 작은 지수 emin을 함께 정한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 5단계, 미룬 키워드).
- [[가수(부동소수점)]], [[지수(부동소수점)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[부동소수점 표현]]
