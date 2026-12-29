---
type: concept
created: 2026-12-28
area: ["security", "construction"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["언피클링 코드 실행"]
en_label: "arbitrary code execution during unpickling"
definition: "악의적으로 만든 pickle 데이터를 언피클링(역직렬화)하면 임의 코드가 실행될 수 있다는, pickle 모듈의 안전하지 않은 점이다. 그래서 믿는 데이터만 언피클링해야 한다."
no_broader: "정의는 pickle 모듈의 안전하지 않은 점(모듈의 성질)이라 [[pickle 모듈(Python)]]의 부분이나 종류가 아니어서 관련으로만 잇는다. Python 문서가 이것을 vulnerability라 부르지 않아 취약점 아래 두지 않았다."
related: ["[[모델 저장(scikit-learn)]]", "[[pickle 모듈(Python)]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# pickle 역직렬화 코드 실행(Python)

> 한 줄 요약: 악의적 pickle 데이터는 언피클링 중에 임의 코드를 실행할 수 있다.

## 정의
- 악의적으로 만든 pickle 데이터를 언피클링(역직렬화)하면 임의 코드가 실행될 수 있다는, pickle 모듈의 안전하지 않은 점이다. 그래서 믿는 데이터만 언피클링해야 한다. [[Python 표준 라이브러리 문서(Python)]]의 「pickle — Python object serialization (Warning; Security considerations)」 항목을 우리말로 옮겼다(https://docs.python.org/3/library/pickle.html#pickle-security).

## 헷갈리는 것·비교
- Python 문서는 「원격」이라는 말을 쓰지 않는다. 데이터가 원격에서 오면 원격 코드 실행이 될 수 있다는 것은 이 자료의 내용이 아니다.

## 관계
- 관련: [[모델 저장(scikit-learn)]]. 자료: 같은 쪽의 저장 방법 비교표가 pickle 형식에 대해 'Loading can execute arbitrary code'라고 적는다.
- 상위 없음: 정의는 pickle 모듈의 안전하지 않은 점(모듈의 성질)이라 [[pickle 모듈(Python)]]의 부분이나 종류가 아니어서 관련으로만 잇는다. Python 문서가 이것을 vulnerability라 부르지 않아 취약점 아래 두지 않았다.
- 관련: [[pickle 모듈(Python)]]. 자료: Python 문서 pickle 절의 경고 「The pickle module is not secure. Only unpickle data you trust.」가 이 모듈의 성질로 적는다.

## 키워드 출처
- vault#36 교안 키워드 `pickle-deserialization-rce`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
