---
type: concept
created: 2026-12-28
area: ["security", "operations"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["비밀 값", "secret", "GitHub Actions secret"]
en_label: "secret"
definition: "조직, 저장소, 저장소 환경에 민감한 정보를 저장해 GitHub Actions 워크플로에서 쓰도록 만드는 변수이다. GitHub Actions는 워크플로에 명시적으로 넣은 시크릿만 읽을 수 있다."
scope_note: "GitHub에 닿기 전에 Libsodium sealed box로 암호화되고, 워크플로 로그에 찍히면 자동으로 가려진다. 다만 값이 변형되면 가림이 보장되지 않는다."
no_broader: "정의의 상위어 「변수」는 GitHub Actions 설정 값의 뜻이라, 변수 노트(프로그램 실행 중에 값이 바뀔 수 있는 데이터 항목)와 뜻이 달라 잇지 않는다."
prerequisites: ["[[워크플로(GitHub Actions)]]"]
related: ["[[워크플로 환경 변수]]", "[[배포 환경(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 시크릿(GitHub)]]"]
---
# 시크릿(GitHub Actions)

> 한 줄 요약: 워크플로에서 쓰도록 GitHub에 암호화해 맡겨 두는 민감한 값.

## 정의
- 조직, 저장소, 저장소 환경에 민감한 정보를 저장해 GitHub Actions 워크플로에서 쓰도록 만드는 변수이다. GitHub Actions는 워크플로에 명시적으로 넣은 시크릿만 읽을 수 있다. [[GitHub Actions 시크릿(GitHub)]]의 「About secrets」 항목을 우리말로 옮겼다(https://docs.github.com/en/actions/concepts/security/secrets#about-secrets).

## 헷갈리는 것·비교
- GitHub에 닿기 전에 Libsodium sealed box로 암호화되고, 워크플로 로그에 찍히면 자동으로 가려진다. 다만 값이 변형되면 가림이 보장되지 않는다.

## 관계
- 먼저 알 것: [[워크플로(GitHub Actions)]]. 자료: 문서가 시크릿을 "variables that you create to use in GitHub Actions workflows"라고 정의한다.
- 관련: [[배포 환경(GitHub Actions)]]. 자료: 문서가 환경으로 시크릿 접근을 제한할 수 있고, 잡은 러너로 보내진 뒤에만 환경의 시크릿에 접근한다고 쓴다.
- 관련: [[워크플로 환경 변수]]. 자료: 같은 문서가 변수는 마스킹 없이 출력되므로 비밀번호 같은 민감 정보에는 시크릿을 쓰라고 경고한다.
- 상위 없음: 정의의 상위어 「변수」는 GitHub Actions 설정 값의 뜻이라, 변수 노트(프로그램 실행 중에 값이 바뀔 수 있는 데이터 항목)와 뜻이 달라 잇지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `secret`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
