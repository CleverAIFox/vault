---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: originator
url: https://martinfowler.com/bliki/ContinuousDelivery.html
creator: ["Martin Fowler"]
claim: 지속적 전달은 소프트웨어를 언제든 운영에 내보낼 수 있게 만드는 개발 규율이다. 모든 변경이 자동으로 운영에 나가는 것은 지속적 배포라 따로 부른다.
checked: 2026-12-27
---
# 지속적 전달(Fowler)

> 한 줄 요약: Martin Fowler의 bliki 「ContinuousDelivery」. 언제든 운영에 내보낼 수 있는 상태를 지키는 것이 지속적 전달이고, 실제로 매번 내보내는 것은 지속적 배포다.

## 출처
- 저자·기관: Martin Fowler, 2013-05-30. 2014-08-12에 이점과 일부 사용자 배포 내용을 더했다.
- 읽은 곳: 글 전체(2026-12-27).

## 핵심
1. 정의: 소프트웨어를 언제든 운영에 내보낼 수 있게 만드는 개발 규율.
2. 하고 있다고 볼 때: 전 주기 동안 배포할 수 있다, 새 기능보다 배포 가능한 상태를 앞세운다, 운영 준비 상태를 빠르고 자동으로 알려 준다, 어느 판이든 어느 환경에나 버튼 하나로 배포한다.
3. 지속적 배포와 다르다: 지속적 배포는 모든 변경이 파이프라인을 지나 자동으로 운영에 나간다. 지속적 전달은 자주 배포할 수 있지만 안 할 수도 있다. 지속적 배포를 하려면 지속적 전달을 해야 한다.
4. 지속적 통합과 다르다: 지속적 통합은 개발 환경에서 합치고 빌드하고 시험하는 일이고, 지속적 전달은 그 위에서 운영 배포의 마지막 단계를 다룬다.
5. 함께 일하는 관계(DevOps 문화)와 배포 과정의 폭넓은 자동화가 필요하다. 이름은 devops지만 시험·DB 팀 등까지 넓혀야 한다고 각주에 적는다.

## 어디에 쓸까
- [[CI·CD]]
