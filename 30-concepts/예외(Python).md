---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["exception"]
en_label: "exception"
definition: "오류나 그 밖의 예외적 조건을 처리하려고 코드 블록의 정상 제어 흐름에서 빠져나오는 수단이다. 예외는 오류가 발견된 곳에서 발생하며, 둘러싼 코드 블록이나 그 블록을 직접 또는 간접으로 부른 코드 블록이 처리할 수 있다."
scope_note: "Python 인터프리터가 실행 중 오류를 발견할 때 내기도 하고, 프로그램이 raise 문으로 직접 내기도 한다. 처리기는 try … except 문으로 정한다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「수단」에 해당하는 개념 노트가 없다."
derives_from: ["[[Python 언어 레퍼런스(Python)]]"]
---
# 예외(Python)

> 한 줄 요약: 오류를 처리하려고 정상 흐름에서 빠져나오는 Python의 수단이다.

## 정의
- 오류나 그 밖의 예외적 조건을 처리하려고 코드 블록의 정상 제어 흐름에서 빠져나오는 수단이다. 예외는 오류가 발견된 곳에서 발생하며, 둘러싼 코드 블록이나 그 블록을 직접 또는 간접으로 부른 코드 블록이 처리할 수 있다. [[Python 언어 레퍼런스(Python)]]의 「4.3. Exceptions」 항목을 우리말로 옮겼다(https://docs.python.org/3/reference/executionmodel.html#exceptions).

## 헷갈리는 것·비교
- Python 인터프리터가 실행 중 오류를 발견할 때 내기도 하고, 프로그램이 raise 문으로 직접 내기도 한다. 처리기는 try … except 문으로 정한다.

## 관계
- 하위(종류): [[HTTPException(FastAPI)]]. 자료: FastAPI 문서가 HTTPException을 「a normal Python exception」이라 적는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「수단」에 해당하는 개념 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `exception`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
