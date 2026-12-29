---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["컬렉션(Python)", "collections.abc.Collection"]
en_label: "Collection (collections.abc)"
definition: "크기를 알 수 있고 반복할 수 있는 컨테이너 클래스를 위한 추상 기반 클래스(ABC)다."
scope_note: "Python의 collections.abc.Collection에 한정한다. 같은 문서의 Collections Abstract Base Classes 표(https://docs.python.org/3/library/collections.abc.html#collections-abstract-base-classes)에 따르면 Collection은 Sized, Iterable, Container를 상속하고 __len__, __iter__, __contains__를 추상 메서드로 가지며, Sequence, Set, Mapping이 Collection을 상속한다."
broader_generic: ["[[클래스]]"]
related: ["[[이터러블]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# Collection(Python)

> 한 줄 요약: 크기가 있고 반복할 수 있는 컨테이너의 추상 기반 클래스다.

## 정의
- 크기를 알 수 있고 반복할 수 있는 컨테이너 클래스를 위한 추상 기반 클래스(ABC)다. [[Python 표준 라이브러리 문서(Python)]]의 「collections.abc — Abstract Base Classes for Containers, class collections.abc.Collection」 항목을 우리말로 옮겼다(https://docs.python.org/3/library/collections.abc.html#collections.abc.Collection).

## 헷갈리는 것·비교
- Python의 collections.abc.Collection에 한정한다. 같은 문서의 Collections Abstract Base Classes 표(https://docs.python.org/3/library/collections.abc.html#collections-abstract-base-classes)에 따르면 Collection은 Sized, Iterable, Container를 상속하고 __len__, __iter__, __contains__를 추상 메서드로 가지며, Sequence, Set, Mapping이 Collection을 상속한다.

## 관계
- 상위(종류): [[클래스]]. 정의 견줌: 정의의 상위어가 추상 기반 클래스(ABC)이고, 추상 기반 클래스는 클래스다.
- 관련: [[이터러블]]. 자료: Collections Abstract Base Classes 표가 Collection이 Iterable을 상속한다고 적는다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `collection`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
