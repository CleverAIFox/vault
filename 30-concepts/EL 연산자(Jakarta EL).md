---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["EL operators", "Jakarta EL 연산자"]
en_label: "EL operators"
definition: "Jakarta 표현 언어(EL)의 식에서 쓰는 연산자다. 맵·리스트·객체 배열과 JavaBeans 속성에 접근하고 메서드를 부르는 [] 연산자, Java 표준 관계 연산자로 비교하는 관계 연산자, 정수와 부동소수점 값을 계산하는 산술 연산자, 논리 연산자가 있다."
scope_note: "EL 6.0 명세에 한정한다. 명세는 이 밖에 empty 연산자(1.11), 조건 연산자 A ? B : C(1.12), 문자열 연결 +=(1.8), 대입 =(1.13), 세미콜론 ;(1.14)을 두고, 1.16절에 우선순위([] . 가 가장 높고 ; 가 가장 낮음)를 적는다. div, mod, lt, gt, eq, and, or, not 같은 낱말 연산자도 있다."
broader_generic: ["[[연산자]]"]
derives_from: ["[[Jakarta Expression Language 명세 6.0(Eclipse Foundation)]]"]
---
# EL 연산자(Jakarta EL)

> 한 줄 요약: EL 식 안에서 값에 접근하고 계산·비교하는 기호다.

## 정의
- Jakarta 표현 언어(EL)의 식에서 쓰는 연산자다. 맵·리스트·객체 배열과 JavaBeans 속성에 접근하고 메서드를 부르는 [] 연산자, Java 표준 관계 연산자로 비교하는 관계 연산자, 정수와 부동소수점 값을 계산하는 산술 연산자, 논리 연산자가 있다. [[Jakarta Expression Language 명세 6.0(Eclipse Foundation)]]의 「1.1.1 EL in a nutshell; 1.6~1.16」 설명에서 정리함(https://jakarta.ee/specifications/expression-language/6.0/jakarta-expression-language-spec-6.0.html#el-in-a-nutshell).

## 헷갈리는 것·비교
- EL 6.0 명세에 한정한다. 명세는 이 밖에 empty 연산자(1.11), 조건 연산자 A ? B : C(1.12), 문자열 연결 +=(1.8), 대입 =(1.13), 세미콜론 ;(1.14)을 두고, 1.16절에 우선순위([] . 가 가장 높고 ; 가 가장 낮음)를 적는다. div, mod, lt, gt, eq, and, or, not 같은 낱말 연산자도 있다.
- Java 언어의 연산자와 기호가 비슷하지만 EL은 값의 형 변환(coercion) 규칙이 따로 있다(1.7절 이하).

## 관계
- 상위(종류): [[연산자]]. 정의 견줌: 정의가 「…쓰는 연산자다」로 끝난다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `el-operators`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
