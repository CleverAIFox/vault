---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["access control", "public 접근(Java)", "public", "public access", "private 접근(Java)", "private", "private access", "패키지 접근(Java)", "default 접근", "package-private", "package access"]
en_label: "access control"
definition: "패키지나 클래스의 사용자가 그 구현의 불필요한 세부에 의존하지 않게 하는 Java 언어의 장치다. 접근이 허용되면 그 대상을 접근 가능하다고 한다."
scope_note: "접근 수준의 목록은 §6.6.1에 있다. protected 접근은 패키지 밖의 규칙(§6.6.2)이 따로 있어 노트를 따로 두었다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「Java 언어의 장치」(mechanism)에 해당하는 노트가 없다."
related: ["[[인터페이스(Java)]]", "[[클래스]]", "[[protected 접근(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 접근 제어(Java)

> 한 줄 요약: Java에서 누가 어떤 이름에 접근할 수 있는지 정하는 장치다.

## 정의
- 패키지나 클래스의 사용자가 그 구현의 불필요한 세부에 의존하지 않게 하는 Java 언어의 장치다. 접근이 허용되면 그 대상을 접근 가능하다고 한다. [[Java 언어 명세 SE 21(Oracle)]]의 「6.6. Access Control」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6).

## 헷갈리는 것·비교
- 접근 수준의 목록은 §6.6.1에 있다. protected 접근은 패키지 밖의 규칙(§6.6.2)이 따로 있어 노트를 따로 두었다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 비고 |
| --- | --- | --- | --- | --- |
| public 접근(Java) | public access | public으로 선언한 멤버나 생성자에 접근을 허용하는 Java의 접근 수준이다. 접근 제어자가 없는 인터페이스 멤버는 모두 암묵적으로 public이다. | [[Java 언어 명세 SE 21(Oracle)]] 「6.6.1. Determining Accessibility」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1 | 멤버 접근은 그 멤버를 가진 클래스나 인터페이스 자체에 접근할 수 있을 때만 성립한다(§6.6.1). 최상위 public 클래스를 다른 모듈에서 쓰려면 그 패키지가 내보내져야 한다(§6.6.1). |
| private 접근(Java) | private access | private으로 선언한 멤버나 생성자에 대해, 그 선언을 둘러싼 최상위 클래스나 인터페이스의 본문 안에서의 접근만 허용하는 Java의 접근 수준이다. | [[Java 언어 명세 SE 21(Oracle)]] 「6.6.1. Determining Accessibility」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1 | 허용되는 경우는 이 밖에 그 최상위 클래스의 permits 절, 최상위 레코드 클래스의 레코드 구성 요소 목록이 있다(§6.6.1). private 멤버는 하위 클래스에 상속되지 않는다(§8.2). |
| 패키지 접근(Java) | package access | 멤버나 생성자에 대한 접근을 그것을 선언한 클래스나 인터페이스가 속한 패키지 안에서만 허용하는 Java의 접근 수준이다. 클래스 멤버나 생성자에 접근 수식어를 붙이지 않으면 이 수준이 된다. | [[Java 언어 명세 SE 21(Oracle)]] 「6.6.1. Determining Accessibility」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1 | 접근 수식어 없이 선언한 최상위 클래스나 인터페이스도 패키지 접근을 가진다(§6.6.1). 인터페이스 멤버는 접근 수식어가 없으면 public이 된다(§6.6.1). |

## 관계
- 관련: [[인터페이스(Java)]]. 자료: §6.6.1이 접근 수식어가 없는 인터페이스 멤버는 모두 암묵적으로 public이라고 정한다. (옛 「public 접근(Java)」에서 옮김)
- 관련: [[클래스]]. 자료: §6.6.1이 private 멤버 접근을 그 선언을 둘러싼 최상위 클래스나 인터페이스 본문 안으로 한정한다. (옛 「private 접근(Java)」에서 옮김)
- 관련: [[protected 접근(Java)]]. 자료: §6.6.1이 protected 멤버는 같은 패키지 안에서도 접근할 수 있다고 정해, 패키지 접근보다 넓다. (옛 「패키지 접근(Java)」에서 옮김)
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「Java 언어의 장치」(mechanism)에 해당하는 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `public-modifier`, `private-modifier`, `package-private-access`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
