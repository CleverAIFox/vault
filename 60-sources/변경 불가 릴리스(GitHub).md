---
type: source
created: 2026-12-29
area: ["configuration", "security"]
subject: ["ccs/software-and-its-engineering", "ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases
creator: ["GitHub"]
claim: "GitHub의 변경 불가 릴리스는 게시 뒤 릴리스 자산과 연결된 Git 태그를 바꾸거나 지울 수 없게 잠그며, 저장소나 조직 설정에서 켜야 하고 켠 뒤의 릴리스에만 적용된다."
checked: 2026-12-29
---
# 변경 불가 릴리스(GitHub)

> 한 줄 요약: GitHub에서 켜 두면 게시한 릴리스의 자산과 Git 태그가 잠겨 옮기거나 지우거나 고칠 수 없다.

## 출처
- 저자·기관: GitHub(GitHub Docs)
- 판/날짜: 쪽에 고친 날짜가 나오지 않는다(확인 필요). 쪽 아래에 「GitHub Inc. © 2026」.
- 읽은 곳: https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases 의 머리말, What immutable releases protect, Best practices for publishing immutable releases; https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/prevent-release-changes 의 Enforcing immutable releases for your repository, for your organization (2026-12-29 읽음). 맡긴 주소(…/supply-chain-security/understanding-your-software-supply-chain/immutable-releases)는 첫 주소로 넘어간다.
- 종류: 공식 문서(제품 동작의 근거). 더 좋은 자료: 원자료다. GitHub 기능의 동작은 GitHub 문서가 정한다.

## 핵심
1. 변경 불가 릴리스는 게시한 뒤 자산과 연결된 Git 태그를 바꿀 수 없는 릴리스다. 공격자가 현재 릴리스에 취약점이나 악성 코드를 넣거나, 개발자의 작업 흐름을 깨뜨릴 자산·태그 변경을 하지 못하게 해 공급망 공격을 막는다고 문서는 설명한다(머리말).
2. Git 태그를 옮길 수 없다. 변경 불가 릴리스를 게시하면 연결된 Git 태그는 특정 커밋에 잠기고, 릴리스가 있는 동안 바꾸거나 지울 수 없다. 릴리스를 지우면 태그를 지울 수 있으나 같은 태그 이름을 다시 쓸 수 없다(What immutable releases protect).
3. 릴리스에 붙은 모든 파일(바이너리, 압축 파일 등)은 고치거나 지울 수 없다(What immutable releases protect).
4. 잠기는 것은 자산과 태그뿐이다. 게시한 변경 불가 릴리스의 제목과 릴리스 노트는 고칠 수 있고, 사전 릴리스·최신 릴리스 표시도 바꿀 수 있다(What immutable releases protect).
5. 변경 불가 릴리스를 만들면 릴리스 증명(release attestation)이 자동으로 생긴다. 이는 릴리스 태그, 커밋 SHA, 릴리스 자산을 담은, 암호로 검증할 수 있는 기록이다(What immutable releases protect).
6. 저장소를 지우고 같은 이름으로 새로 만들어도, 원래 저장소에서 변경 불가 릴리스에 연결됐던 태그는 다시 쓸 수 없다(저장소 부활 공격 방지, What immutable releases protect의 Note).
7. 권하는 게시 순서는 릴리스를 초안으로 만들고, 모든 자산을 초안에 붙인 뒤, 초안을 게시하는 것이다. 그래야 변경 불가가 되기 전에 자산이 다 갖춰진다(Best practices for publishing immutable releases).
8. 저장소에서는 Settings의 Releases 절에서 Enable release immutability를 고른다. 조직에서는 Settings > Repository > General의 Releases 절에서 No policy를 All repositories나 Selected repositories로 바꾼다. 어느 쪽이든 변경 불가는 앞으로 낼 릴리스에만 적용된다(Preventing changes to your releases).

## 어디에 쓸까
- 릴리스 태그를 바꾸지 않는 규칙의 근거(aind·ptah 릴리스): 규칙을 GitHub 설정으로 강제하는 방법과 그 한계(켜기 전 릴리스에는 적용되지 않음).
- 개념 [[릴리스]], [[커밋 해시]]에서 이을 수 있다.
