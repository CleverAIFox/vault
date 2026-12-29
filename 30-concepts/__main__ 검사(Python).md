---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["if __name__ == '__main__'"]
en_label: "if __name__ == '__main__'"
definition: "모듈이 자기 __name__을 검사해 최상위 코드 환경에서 실행되는지 알아내고, import 문으로 초기화되지 않았을 때만 코드를 실행하게 하는 관용구다."
scope_note: "최상위 코드 환경은 대화형 프롬프트, 파일 인자나 -m, -c로 인터프리터에 넘긴 모듈 등이며, 이때 모듈의 __name__은 '__main__'이 된다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「관용구」 노트가 없다."
prerequisites: ["[[모듈(Python)]]", "[[구문]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# __main__ 검사(Python)

> 한 줄 요약: 모듈을 직접 실행할 때만 코드를 돌리는 Python 관용구다.

## 정의
- 모듈이 자기 __name__을 검사해 최상위 코드 환경에서 실행되는지 알아내고, import 문으로 초기화되지 않았을 때만 코드를 실행하게 하는 관용구다. [[Python 표준 라이브러리 문서(Python)]]의 「__main__ — __name__ == '__main__'」 항목을 우리말로 옮겼다(https://docs.python.org/3/library/__main__.html#name-equals-main).

## 헷갈리는 것·비교
- 최상위 코드 환경은 대화형 프롬프트, 파일 인자나 -m, -c로 인터프리터에 넘긴 모듈 등이며, 이때 모듈의 __name__은 '__main__'이 된다.

## 관계
- 먼저 알 것: [[구문]]. 정의 견줌: 관용구는 if 문으로 쓴다.
- 먼저 알 것: [[모듈(Python)]]. 자료: 정의가 모듈과 import 문을 전제로 한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「관용구」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `main-guard`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
