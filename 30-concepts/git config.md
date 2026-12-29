---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "git config"
definition: "저장소 옵션이나 전역 옵션을 읽고 설정하는 Git 명령이다. 옵션은 Git 명령의 동작에 영향을 주는 설정 파일의 변수로 저장된다."
scope_note: "설정 파일은 저장소마다의 .git/config와 사용자별 $HOME/.gitconfig 등이 있다. 키워드 \"Git 환경 설정\"은 이 명령으로 다루는 설정을 가리킨다."
broader_instantial: ["[[명령]]"]
related: ["[[저장소(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# git config

> 한 줄 요약: Git의 동작을 바꾸는 설정 값을 읽고 쓰는 명령.

## 정의
- 저장소 옵션이나 전역 옵션을 읽고 설정하는 Git 명령이다. 옵션은 Git 명령의 동작에 영향을 주는 설정 파일의 변수로 저장된다. [[Git 참조 설명서(Git)]]의 「git-config NAME, CONFIGURATION FILE」 항목을 우리말로 옮겼다(https://git-scm.com/docs/git-config#_configuration_file).

## 헷갈리는 것·비교
- 설정 파일은 저장소마다의 .git/config와 사용자별 $HOME/.gitconfig 등이 있다. 키워드 "Git 환경 설정"은 이 명령으로 다루는 설정을 가리킨다.

## 관계
- 관련: [[저장소(Git)]]. 자료: 설명서가 .git/config는 그 저장소의 설정을, $HOME/.gitconfig는 사용자별 설정을 저장한다고 쓴다.
- 상위(사례): [[명령]]. 정의 견줌: 정의가 「…Git 명령이다」로 끝나며, 이름 붙은 명령 하나라 명령의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `git-config`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
