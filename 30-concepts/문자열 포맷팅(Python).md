---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["string formatting(Python)", "문자열 서식화(Python)"]
en_label: "string formatting"
definition: "Python 문자열 서식 연산으로, 두 갈래가 있다. str.format()은 문자열 안의 치환 필드(중괄호로 둘러싼 자리)를 대응하는 인자의 문자열 값으로 바꾼 사본을 돌려주며 융통성이 크다. C printf 방식은 다룰 수 있는 형이 좁고 바르게 쓰기 조금 더 어렵지만 흔히 더 빠르다."
scope_note: "Python의 str에 한정한다. 설명은 Built-in Types 문서의 String Methods 절과 str.format 항목, printf-style String Formatting 절(% 연산자를 「string formatting or interpolation operator」라 부름)에서 왔다. f-문자열은 같은 문서가 서식 있는 문자열 출력 방법으로 따로 안내한다."
broader_generic: ["[[연산(프로그래밍)]]"]
related: ["[[문자열(Python)]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# 문자열 포맷팅(Python)

> 한 줄 요약: 문자열의 빈자리에 값을 채워 새 문자열을 만드는 일이다.

## 정의
- Python 문자열 서식 연산으로, 두 갈래가 있다. str.format()은 문자열 안의 치환 필드(중괄호로 둘러싼 자리)를 대응하는 인자의 문자열 값으로 바꾼 사본을 돌려주며 융통성이 크다. C printf 방식은 다룰 수 있는 형이 좁고 바르게 쓰기 조금 더 어렵지만 흔히 더 빠르다. [[Python 표준 라이브러리 문서(Python)]]의 「Built-in Types, String Methods(str.format 포함)」 설명에서 정리함(https://docs.python.org/3/library/stdtypes.html#string-methods).

## 관계
- 관련: [[문자열(Python)]]. 자료: String Methods 절이 문자열(str)이 두 방식의 문자열 포맷팅을 지원한다고 적는다.
- 상위(종류): [[연산(프로그래밍)]]. 정의 견줌: 정의가 「Python 문자열 서식 연산으로」 시작해 상위어가 연산이다.

## 헷갈리는 것·비교
- Python의 str에 한정한다. 설명은 Built-in Types 문서의 String Methods 절과 str.format 항목, printf-style String Formatting 절(% 연산자를 「string formatting or interpolation operator」라 부름)에서 왔다. f-문자열은 같은 문서가 서식 있는 문자열 출력 방법으로 따로 안내한다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `string-formatting`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
