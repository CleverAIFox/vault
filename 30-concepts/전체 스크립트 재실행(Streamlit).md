---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["full-script rerun"]
en_label: "full-script rerun (Streamlit)"
definition: "화면의 무언가를 갱신해야 할 때 Streamlit이 Python 스크립트를 처음부터 끝까지 다시 실행하는 일로, 기본으로 앱의 소스 코드를 고칠 때와 사용자가 앱의 위젯과 상호작용할 때 일어난다."
scope_note: "같은 절은 폼, 프래그먼트, on_change=\"ignore\" 같은 선택 기능으로 재실행 범위를 줄일 수 있다고 적는다."
broader_generic: ["[[프로세스]]"]
derives_from: ["[[Streamlit 기본 개념(Streamlit)]]"]
---
# 전체 스크립트 재실행(Streamlit)

> 한 줄 요약: 화면을 갱신할 때 Streamlit이 스크립트를 처음부터 다시 실행하는 것.

## 정의
- 화면의 무언가를 갱신해야 할 때 Streamlit이 Python 스크립트를 처음부터 끝까지 다시 실행하는 일로, 기본으로 앱의 소스 코드를 고칠 때와 사용자가 앱의 위젯과 상호작용할 때 일어난다. [[Streamlit 기본 개념(Streamlit)]]의 「Basic concepts of Streamlit, Data flow」 항목을 우리말로 옮겼다(https://docs.streamlit.io/get-started/fundamentals/main-concepts#data-flow).

## 헷갈리는 것·비교
- 같은 절은 폼, 프래그먼트, on_change="ignore" 같은 선택 기능으로 재실행 범위를 줄일 수 있다고 적는다.

## 관계
- 상위(종류): [[프로세스]]. 정의 견줌: 뼈대가 「~하는 과정」「~하는 일」로 정의된 노트를 프로세스의 종류로 모으며, 정의가 「…일이다」로 끝나 상위어가 프로세스다.

## 키워드 출처
- vault#36 교안 키워드 `rerun-execution-model`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
