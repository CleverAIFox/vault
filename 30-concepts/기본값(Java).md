---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["기본 초기값", "default value"]
en_label: "default value"
definition: "클래스 변수, 인스턴스 변수, 배열 원소가 만들어질 때 초기화되는 값이다."
scope_note: "수 자료형은 0(float·double은 양의 0), char는 '\\u0000', boolean은 false, 참조 자료형은 null이다(§4.12.5). 지역 변수에는 기본값이 없어 쓰기 전에 값을 주어야 한다(§4.12.5)."
broader_generic: ["[[값(Java)]]"]
related: ["[[필드(Java)]]", "[[배열(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 기본값(Java)

> 한 줄 요약: 변수를 만들 때 자료형에 따라 먼저 들어가는 값이다.

## 정의
- 클래스 변수, 인스턴스 변수, 배열 원소가 만들어질 때 초기화되는 값이다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.12.5. Initial Values of Variables」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.5).

## 헷갈리는 것·비교
- 수 자료형은 0(float·double은 양의 0), char는 '\u0000', boolean은 false, 참조 자료형은 null이다(§4.12.5). 지역 변수에는 기본값이 없어 쓰기 전에 값을 주어야 한다(§4.12.5).

## 관계
- 관련: [[배열(Java)]]. 자료: §4.12.5가 배열 원소도 만들어질 때 기본값으로 초기화된다고 정한다.
- 관련: [[필드(Java)]]. 자료: §4.12.5가 클래스 변수와 인스턴스 변수는 만들어질 때 기본값으로 초기화된다고 정한다.
- 상위(종류): [[값(Java)]]. 정의 견줌: 정의가 「…초기화되는 값이다」로 끝나며 JLS 4.12.5의 default value다. 상위어 「값」은 JLS의 값(값(Java))과 같은 뜻이다.

## 키워드 출처
- vault#36 교안 키워드 `default-initial-value`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
