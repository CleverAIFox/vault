---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["object.__del__", "파이널라이저(Python)", "finalizer", "소멸자(Python)"]
en_label: "object.__del__"
definition: "인스턴스가 곧 파괴되려 할 때 불리는 메서드로, 파이널라이저라고도 하고 (부정확하게) 소멸자라고도 한다."
broader_generic: ["[[특별 메서드]]"]
derives_from: ["[[Python 언어 레퍼런스(Python)]]"]
---
# __del__(Python)

> 한 줄 요약: 객체가 없어지기 직전에 Python이 부르는 특별 메서드.

## 정의
- 인스턴스가 곧 파괴되려 할 때 불리는 메서드로, 파이널라이저라고도 하고 (부정확하게) 소멸자라고도 한다. [[Python 언어 레퍼런스(Python)]]의 「3.3.1. Basic customization: object.__del__」 항목을 우리말로 옮겼다(https://docs.python.org/3/reference/datamodel.html#object.__del__).

## 헷갈리는 것·비교
- Python 문서는 소멸자라는 이름을 부정확하다(improperly)고 적는다.

## 관계
- 상위(종류): [[특별 메서드]]. 자료: Python 언어 레퍼런스가 __del__을 3.3절 Special method names 아래에 둔다.

## 키워드 출처
- vault#36 교안 키워드 `destructor`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
