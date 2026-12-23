---
type: source
created: 2026-12-23
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
url: https://github.blog/engineering/scripts-to-rule-them-all/
creator: ["Jon Maddox", "GitHub"]
part_of: []
claim: GitHub은 모든 프로젝트에 같은 이름의 진입 스크립트(bootstrap, setup, update, server, test, cibuild, console)를 두어, 어느 저장소든 같은 방법으로 시작하게 했다.
checked: 2026-12-23
archive:
---
# Scripts to Rule Them All(GitHub)

> 한 줄 요약: 저장소마다 다른 준비 절차를 같은 이름의 스크립트 묶음으로 통일한 GitHub 사내 관례. aind just 레시피 이름의 근거다.

## 출처
- 저자·기관: Jon Maddox, GitHub Blog(Engineering). 2015-06-30

## 핵심 세 줄
1. 스크립트 이름을 모든 프로젝트에 같게 맞췄다: script/bootstrap, setup, update, server, test, cibuild, console.
2. 목적은 준비 경험을 같게 해 마찰을 줄이고 기여를 늘리는 것이다.
3. GitHub 사내 관례를 소개한 글이다. 모든 저장소가 따라야 한다는 일반 주장은 아니다.

## 절별 요약
-

## 내 생각
- aind의 `just setup`·`just check`·`just ship`이 같은 생각이다. 도구는 just로 바꾸고, 저장소마다 이름을 같게 둔다.

## 어디에 쓸까
- aind justfile 레시피 이름 규칙
