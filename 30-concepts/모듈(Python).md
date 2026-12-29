---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Python 모듈"]
en_label: module
definition: Python 코드를 조직하는 단위가 되는 객체. 모듈은 임의의 Python 객체를 담은 이름 공간을 가지며, 가져오기(import)로 불러온다.
scope_note: 소프트웨어 설계의 일반 개념인 모듈(교안 키워드 `software-module`)과는 따로 둔다.
broader_generic: ["[[객체]]"]
related: ["[[네임스페이스]]", "[[표준 라이브러리]]"]
derives_from: ["[[Python 용어집(Python)]]"]
---
# 모듈(Python)

> 한 줄 요약: Python 코드를 묶는 단위다.

## 정의
- Python 코드를 조직하는 단위가 되는 객체. 모듈은 임의의 Python 객체를 담은 이름 공간을 가지며, 가져오기(import)로 불러온다. [[Python 용어집(Python)]]의 「module」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- 소프트웨어 설계의 일반 개념인 모듈(교안 키워드 `software-module`)과는 따로 둔다.

## 관계
- 상위(종류): [[객체]]. 자료: 모듈을 코드를 조직하는 단위가 되는 「객체」로 정의한다
- 하위(종류): [[datetime 모듈]]. 자료: 문서가 'The datetime module supplies ...'라고 적는다.
- 하위(종류): [[math 모듈]]. 자료: 문서가 'This module provides ...'라고 적는다.
- 하위(종류): [[sys 모듈]]. 자료: 문서가 'This module provides ...'라고 적는다.
- 하위(종류): [[패키지(Python)]]. 자료: 패키지를 하위 모듈을 담을 수 있는 「모듈」로 정의한다
- 이것을 먼저 알아야 하는 것: [[__main__ 검사(Python)]]. 자료: 정의가 모듈과 import 문을 전제로 한다.
- 관련: [[네임스페이스]]. 자료: 모듈 정의가 모듈은 이름 공간을 가진다고 말한다
- 관련: [[표준 라이브러리]]. 자료: 표준 라이브러리를 패키지와 모듈의 모음으로 정의한다
- 하위(종류): [[decimal 모듈]]. 자료: 문서가 「The decimal module provides ...」라고 적는다.
- 하위(종류): [[pickle 모듈(Python)]]. 정의 견줌: 정의가 「…구현한 Python 모듈이다」로 끝나 상위어가 모듈(Python)의 별칭 「Python 모듈」이다.

## 키워드 출처
- vault#36 교안 키워드 `module`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
