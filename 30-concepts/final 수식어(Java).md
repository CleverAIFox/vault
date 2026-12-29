---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["final modifier", "final 예약어", "final", "final 클래스(Java)", "final class", "final 메서드(Java)", "final method"]
en_label: "final modifier"
definition: "클래스, 메서드, 변수의 선언에 붙이는 Java 수식어로, 클래스에는 정의가 완성되어 하위 클래스가 필요 없을 때 붙이고, 메서드에 붙이면 하위 클래스가 재정의하거나 숨기지 못하며, 변수에 붙이면 한 번만 대입받는다."
scope_note: "JLS는 final을 ClassModifier, FieldModifier, MethodModifier 문법에 두고 대상마다 뜻을 따로 정한다(8.1.1.2, 8.4.3.3, 4.12.4). final과 abstract를 함께 선언한 클래스는 컴파일 오류다(8.1.1.2). final 메서드를 재정의하거나 숨기려 하면 컴파일 오류다(8.4.3.3)."
no_broader: "Java 수식어(modifier)를 정의한 노트가 없고, JLS도 수식어 일반을 정의하지 않는다."
related: ["[[final 변수(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# final 수식어(Java)

> 한 줄 요약: 클래스·메서드·변수를 더 바꾸지 못하게 묶는 Java 수식어다.

## 정의
- 클래스, 메서드, 변수의 선언에 붙이는 Java 수식어로, 클래스에는 정의가 완성되어 하위 클래스가 필요 없을 때 붙이고, 메서드에 붙이면 하위 클래스가 재정의하거나 숨기지 못하며, 변수에 붙이면 한 번만 대입받는다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.1.1.2 final Classes; 8.4.3.3 final Methods; 4.12.4 final Variables」 설명에서 정리함(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.2).

## 관계
- 상위 없음: Java 수식어(modifier)를 정의한 노트가 없고, JLS도 수식어 일반을 정의하지 않는다.
- 관련: [[final 변수(Java)]]. 자료: JLS 4.12.4가 변수를 final로 선언할 수 있다고 적어, final 변수는 이 수식어를 붙인 변수다.

## 헷갈리는 것·비교
- JLS는 final을 ClassModifier, FieldModifier, MethodModifier 문법에 두고 대상마다 뜻을 따로 정한다(8.1.1.2, 8.4.3.3, 4.12.4). final과 abstract를 함께 선언한 클래스는 컴파일 오류다(8.1.1.2). final 메서드를 재정의하거나 숨기려 하면 컴파일 오류다(8.4.3.3).
- 변수에 붙은 경우는 기존 노트 [[final 변수(Java)]]가 다룬다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| final 클래스(Java) | final class | 정의가 완성되었고 하위 클래스가 필요 없을 때 final로 선언한 클래스다. | [[Java 언어 명세 SE 21(Oracle)]] 「8.1.1.2 final Classes」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.2 |  |
| final 메서드(Java) | final method | 하위 클래스가 재정의하거나 숨기지 못하게 final로 선언한 메서드다. | [[Java 언어 명세 SE 21(Oracle)]] 「8.4.3.3 final Methods」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.3 |  |

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `final-modifier`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
