---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["git pull"]
en_label: pull
definition: 브랜치를 가져와(fetch) 병합하는 일.
scope_note: GitHub의 풀 리퀘스트와는 다른 말이다. Git 용어집은 가져와서 병합하는 것으로 정의한다. 리베이스로 합치는 설정은 이 정의 밖이다.
prerequisites: ["[[병합(Git)]]"]
related: ["[[원격 저장소]]", "[[푸시(Git)]]"]
derives_from: ["[[Git 용어집(Git)]]"]
---
# 풀(Git)

> 한 줄 요약: 원격의 변경을 가져와 지금 브랜치에 합친다.

## 정의
- 브랜치를 가져와(fetch) 병합하는 일. [[Git 용어집(Git)]]의 「pull」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- GitHub의 풀 리퀘스트와는 다른 말이다. Git 용어집은 가져와서 병합하는 것으로 정의한다. 리베이스로 합치는 설정은 이 정의 밖이다.

## 관계
- 먼저 알 것: [[병합(Git)]]. 자료: 풀을 「가져와(fetch) 병합하는 일」로 정의한다
- 관련: [[원격 저장소]]. 자료: 원격 저장소 정의가 가져오기로 주고받는다고 말한다
- 관련: [[푸시(Git)]]. 정의 견줌: 푸시는 로컬에서 원격으로, 풀은 원격에서 로컬로 보내는 반대 방향의 일이다

## 키워드 출처
- vault#36 교안 키워드 `git-pull`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
