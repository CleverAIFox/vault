---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["멤버 변수", "field"]
en_label: "field"
definition: "필드 선언으로 도입되는 클래스의 변수다."
scope_note: "static으로 선언한 필드는 클래스 변수, 그렇지 않은 필드는 인스턴스 변수라 한다(§8.3.1.1). 인터페이스도 필드(상수)를 선언할 수 있다(§9.3)."
related: ["[[클래스]]", "[[기본값(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 필드(Java)

> 한 줄 요약: 클래스에 선언한 변수다.

## 정의
- 필드 선언으로 도입되는 클래스의 변수다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.3. Field Declarations」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.3).

## 헷갈리는 것·비교
- static으로 선언한 필드는 클래스 변수, 그렇지 않은 필드는 인스턴스 변수라 한다(§8.3.1.1). 인터페이스도 필드(상수)를 선언할 수 있다(§9.3).
- [[속성(Python)]]은 Python에서 객체에 딸린 값을 가리키는 더 넓은 말이다.

## 관계
- 관련: [[기본값(Java)]]. 자료: §4.12.5가 클래스 변수와 인스턴스 변수는 만들어질 때 기본값으로 초기화된다고 정한다.
- 관련: [[클래스]]. 자료: §8.3이 필드를 클래스의 변수로 정한다.

## 키워드 출처
- vault#36 교안 키워드 `field`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
