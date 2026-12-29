---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["conditional statement(Python)", "연쇄 조건문(Python)", "chained conditional", "중첩 조건문(Python)", "nested conditional"]
en_label: "conditional statement"
definition: "어떤 조건에 따라 실행 흐름을 제어하는 문이다."
scope_note: "Python의 조건문. 같은 책 5.4절은 조건을 검사해 프로그램의 동작을 바꾸는 능력을 조건문이 주며, 가장 단순한 꼴이 if 문이라고 설명한다. 조건문의 분기를 정하는 불리언 식을 조건(condition)이라 부른다."
broader_generic: ["[[구문]]"]
derives_from: ["[[Think Python 3판(Downey)]]"]
---
# 조건문(Python)

> 한 줄 요약: 조건에 따라 어느 코드를 실행할지 정하는 Python의 문이다.

## 정의
- 어떤 조건에 따라 실행 흐름을 제어하는 문이다. [[Think Python 3판(Downey)]]의 「5.13 Glossary: conditional statement」 설명에서 정리함(https://allendowney.github.io/ThinkPython/chap05.html#glossary).

## 헷갈리는 것·비교
- Python의 조건문. 같은 책 5.4절은 조건을 검사해 프로그램의 동작을 바꾸는 능력을 조건문이 주며, 가장 단순한 꼴이 if 문이라고 설명한다. 조건문의 분기를 정하는 불리언 식을 조건(condition)이라 부른다.
- Java의 if 문, switch 문(Java) 같은 다른 언어의 조건문은 이 노트에 두지 않는다(언어를 넘어 묶는 자료가 없다).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| 연쇄 조건문(Python) | chained conditional | 여러 개의 대안 분기를 차례로 가진 조건문이다. | [[Think Python 3판(Downey)]] 「5.13 Glossary: chained conditional」 https://allendowney.github.io/ThinkPython/chap05.html#glossary |  |
| 중첩 조건문(Python) | nested conditional | 다른 조건문의 분기 하나 안에 들어 있는 조건문이다. | [[Think Python 3판(Downey)]] 「5.13 Glossary: nested conditional」 https://allendowney.github.io/ThinkPython/chap05.html#glossary |  |

## 관계
- 상위(종류): [[구문]]. 정의 견줌: 정의가 「…제어하는 문이다」로 끝나 상위어가 문(statement)이다. 구문 노트는 Python 용어집의 statement로, if 같은 키워드가 붙은 구성을 문으로 든다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `conditional-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
