---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["GitHub Environment", "deployment environment", "환경(GitHub Actions)"]
en_label: "environment (GitHub Actions)"
definition: "운영, 스테이징, 개발처럼 일반적인 배포 대상을 나타내는 GitHub Actions의 구성 요소이다. 잡 진행 전에 승인을 요구하거나, 워크플로를 일으킬 수 있는 브랜치를 제한하거나, 사용자 지정 배포 보호 규칙으로 배포를 막거나, 시크릿 접근을 제한하는 데 쓴다."
related: ["[[잡(GitHub Actions)]]", "[[시크릿(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 배포 환경(GitHub)]]"]
---
# 배포 환경(GitHub Actions)

> 한 줄 요약: 운영·스테이징 같은 배포 대상을 이름 붙여 두고 승인과 시크릿을 묶는 GitHub 설정.

## 정의
- 운영, 스테이징, 개발처럼 일반적인 배포 대상을 나타내는 GitHub Actions의 구성 요소이다. 잡 진행 전에 승인을 요구하거나, 워크플로를 일으킬 수 있는 브랜치를 제한하거나, 사용자 지정 배포 보호 규칙으로 배포를 막거나, 시크릿 접근을 제한하는 데 쓴다. [[GitHub Actions 배포 환경(GitHub)]]의 「Deployment environments」 항목을 우리말로 옮겼다(https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments).

## 헷갈리는 것·비교
- 런타임 환경이나 환경 변수와는 다른 것이다.

## 관계
- 관련: [[시크릿(GitHub Actions)]]. 자료: 문서가 환경으로 시크릿 접근을 제한할 수 있고, 잡은 러너로 보내진 뒤에만 환경의 시크릿에 접근한다고 쓴다.
- 관련: [[잡(GitHub Actions)]]. 자료: 문서가 워크플로의 잡마다 환경 하나를 참조할 수 있고, 보호 규칙을 통과해야 잡이 러너로 간다고 쓴다.

## 키워드 출처
- vault#36 교안 키워드 `deployment-environment`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
