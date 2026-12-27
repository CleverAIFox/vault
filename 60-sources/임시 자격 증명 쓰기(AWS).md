---
type: source
created: 2026-12-26
area: [security, architecture]
subject: [ccs/security-and-privacy]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec02-bp02.html
creator: ["Amazon Web Services"]
claim: 장기 자격 증명은 지울 때까지 살아 있어 한 번 새면 계속 쓰이므로, 사람과 기계 모두 가능한 곳에서는 저절로 만료되는 임시 자격 증명을 쓰고, 남는 장기 자격 증명은 좁히고 감시하고 주기적으로 바꾼다.
checked: 2026-12-26
---
# 임시 자격 증명 쓰기(AWS)

> 한 줄 요약: AWS Well-Architected Framework 보안 기둥의 SEC02-BP02 「Use temporary credentials」다. 위험 수준은 High다.

## 출처
- 저자·기관: Amazon Web Services, AWS Well-Architected Framework
- 원제: SEC02-BP02 Use temporary credentials
- 읽은 곳: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec02-bp02.html, 공식 문서. 페이지 전체를 읽었다(2026-12-26). Framework 첫 페이지의 마지막 수정일은 2026-11-16이다(SEC02-BP02 페이지 자체에는 날짜가 없다).
- 판 주의: 예전 주소인 보안 기둥 백서(https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_identities_unique.html)에도 같은 번호·제목의 글이 있지만, 그 페이지 머리에 "This whitepaper is for historical reference only and will be deprecated in the future"라고 적혀 있다. 그래서 Framework 판을 근거로 쓴다. 두 판은 문장이 다르다. 새 판의 SEC02 목록은 BP01 「Identify principals and identity use-cases」부터 BP05 「Audit and rotate credentials periodically」까지다.

## 핵심
1. 까닭: "Long-term credentials persist until someone removes them, which gives an unauthorized party durable access if the credentials are inadvertently disclosed. Temporary credentials expire automatically, which shrinks the window in which exposed credentials are useful."
2. 바라는 결과: 사람은 연동으로 임시 자격 증명을 받고, 기계는 맡은 역할에서 단기 자격 증명을 받는다. 남는 장기 자격 증명은 목록을 만들고, 좁히고, 감시하고, 정한 주기로 바꾼다. 코드·모바일 앱·저장소에 장기 액세스 키가 없다.
3. 흔한 잘못: 장기 액세스 키를 소스 코드에 넣어 공개 저장소에 올리기, 모바일 앱에 넣어 배포하기, 사람끼리 나눠 쓰거나 퇴사 뒤에도 쥐고 있기, 임시 자격 증명이 되는 기계에 장기 키 쓰기.

## 절별 요약
- 구현 안내: 장기 키의 위험은 얼마나 오래 살고 얼마나 멀리 퍼지느냐에 비례한다. AWS 밖 작업 부하는 AWS 실행 환경이 역할을 주지 못하므로 인증서 기반 신뢰나 외부 공급자의 토큰 교환으로 임시 자격 증명을 받는다.
- 피할 수 없는 예외(정적 키만 받는 외부 도구, 옛 DB 로그인)는 보완 통제와 함께 둔다. 가장 좁은 동작으로 묶고, 쓸 수 있는 출발 네트워크를 제한하고, 사용을 감시하고, 주기적으로 바꾼다.
- 구현 단계 여섯: 사람을 중앙 ID 공급자로 연동, 외부 업체는 교차 계정 역할로, 외부 앱 사용자에게는 Cognito 자격 증명 풀로, 기계에는 역할(EC2 역할, Lambda 실행 역할, IoT 자격 증명 공급자, IAM Roles Anywhere), 남는 장기 자격 증명은 가둬 두기(최소 권한, 신뢰 정책의 출발 네트워크 제한, 경보), 남는 비밀값은 Secrets Manager로 모아 교체. 다중 클라우드 호출자는 `AssumeRoleWithWebIdentity`로 원래 공급자의 자격 증명을 AWS 임시 자격 증명으로 바꾼다.

## 내 생각
- 같은 원칙을 IAM 문서 쪽에서 적은 것이 [[IAM 보안 모범 사례(AWS)]]다. CI에서 장기 키 대신 토큰 교환을 쓰는 구체적인 방법은 [[GitHub Actions OIDC 연동(GitHub)]]이다.
