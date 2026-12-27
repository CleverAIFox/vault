---
type: source
created: 2026-12-26
area: [security, operations]
subject: [ccs/security-and-privacy, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.github.com/en/actions/concepts/security/openid-connect
creator: ["GitHub"]
claim: GitHub Actions 작업은 실행마다 GitHub OIDC 공급자가 만든 JWT를 클라우드에 내고, 클라우드는 신뢰 조건과 맞으면 그 작업 동안만 쓰는 단기 토큰을 주므로, 클라우드 자격 증명을 GitHub 비밀값으로 오래 보관하지 않아도 된다.
checked: 2026-12-26
---
# GitHub Actions OIDC 연동(GitHub)

> 한 줄 요약: GitHub Actions 워크플로가 저장해 둔 비밀값 대신 OpenID Connect 토큰으로 클라우드의 단기 접근 토큰을 받는 방법을 설명한 GitHub 공식 문서다.

## 출처
- 저자·기관: GitHub, GitHub Docs
- 읽은 곳(둘 다 공식 문서, 2026-12-26):
  - 개념: https://docs.github.com/en/actions/concepts/security/openid-connect. 예전 주소 `.../security-hardening-your-deployments/about-security-hardening-with-openid-connect`는 이리로 넘어간다. 페이지 전체를 읽었다.
  - AWS 설정: https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws. 개요부터 「Adding permissions settings」까지 읽었다. 「Requesting the access token」 이후(워크플로 예시)는 읽지 않았다.
- 「OpenID Connect reference」 문서는 읽지 않았다.

## 핵심
1. 문제: 클라우드 자격 증명을 GitHub 비밀값으로 두면 "gives you another credential to manage, can make the credential more widely accessible than you would like, and may require duplicating credentials across a cloud provider and GitHub."(개념 문서, Overview)
2. 흐름: 클라우드에 OIDC 신뢰 관계를 만든다 → 작업마다 GitHub OIDC 공급자가 토큰을 만든다 → 작업이 그 토큰을 클라우드에 낸다 → 클라우드가 토큰의 주장(claim)을 확인하면 "a short-lived cloud access token that is available only for the duration of the job"을 준다(How OIDC integrates with GitHub Actions).
3. 조건을 꼭 건다: "you must define at least one condition, so that untrusted repositories can't request access tokens for your cloud resources." AWS는 신뢰 정책에서 `token.actions.githubusercontent.com:sub` 조건 키를 평가하라고 권한다(AWS 설정 문서, Prerequisites·Configuring the role and trust policy).

## 절별 요약
- 토큰(개념 문서): 작업마다 고유한 JWT다. 발급자(`iss`)는 `https://token.actions.githubusercontent.com`. `sub`가 저장소와 환경·브랜치를 가리킨다(예: `repo:octo-org/octo-repo:environment:prod`). 2026-07-15 뒤에 만든 저장소는 소유자·저장소 ID가 들어간 바뀌지 않는 `sub` 형식을 쓴다(GitHub Enterprise Server 제외).
- 이점(개념 문서): 클라우드 비밀값이 없고, 클라우드의 인증·인가 도구로 더 잘게 통제하며, 토큰이 한 작업만 유효하고 저절로 만료된다.
- 저장소 사용자 지정 속성을 `repo_property_` 접두사 주장으로 토큰에 넣어 속성 기반 접근 통제를 할 수 있다(조직·엔터프라이즈 관리자). Dependabot도 OIDC로 사설 레지스트리에 인증할 수 있다.
- AWS 설정: 공급자 URL은 `https://token.actions.githubusercontent.com`, 공식 액션을 쓰면 대상(audience)은 `sts.amazonaws.com`. 신뢰 정책 예시는 `aud`와 `sub`를 `StringEquals`로 묶는다. 환경을 쓰면 `sub`가 환경 이름을 가리켜야 하고, 환경에 보호 규칙을 더하라고 권한다. Dependabot 작업의 토큰은 `event_name`이 `dynamic`이라, 워크플로만 허용하려면 `event_name` 조건을 걸라고 적는다. AWS는 사용자 지정 OIDC 주장을 지원하지 않는다.
- 권한: 작업에 `permissions: id-token: write`가 있어야 한다. 이 권한은 자원을 고칠 권한을 주지 않고, OIDC 토큰을 받아 쓰게만 한다.

## 내 생각
- `sub` 조건을 `repo:octo-org/octo-repo:*`처럼 넓히면 그 저장소의 모든 브랜치·PR 병합 브랜치가 역할을 맡을 수 있다(AWS 설정 문서의 `StringLike` 예시 설명). 배포 역할은 브랜치나 환경까지 좁히는 쪽이 문서의 권고와 맞는다.
- AWS 쪽 근거는 [[IAM 보안 모범 사례(AWS)]](2번 항목)와 [[임시 자격 증명 쓰기(AWS)]]다.
