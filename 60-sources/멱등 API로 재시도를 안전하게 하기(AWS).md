---
type: source
created: 2026-12-29
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: vendor
url: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
creator: ["Malcolm Featonby", "Amazon Web Services"]
claim: AWS는 호출자가 주는 고유한 클라이언트 요청 식별자를 API 계약에 넣어 중복 요청을 알아보고, 같은 식별자의 재시도에는 의미가 같은 응답을 돌려주어 재시도를 안전하게 한다.
checked: 2026-12-29
---
# 멱등 API로 재시도를 안전하게 하기(AWS)

> 한 줄 요약: AWS가 EC2 같은 자기 API에서 클라이언트 요청 식별자(ClientToken)로 재시도를 한 번 한 것처럼 만드는 방식을 적은 글이다.

## 출처
- 저자·기관: Malcolm Featonby(AWS Principal Engineer), Amazon Builders' Library.
- 원제: Making retries safe with idempotent APIs.
- 판/날짜: 글의 발행일은 쪽에 보이지 않는다(확인 필요). 쪽 머리 정보의 갱신 시각은 2026-12-16이다.
- 읽은 곳: 위 URL의 본문 전체(Introduction, Retrying and side effects, Reducing client complexity, Retries and semantic equivalence, Late arriving requests, Same client request ID different intent, Conclusion)(2026-12-29 읽음).
- 종류: 회사의 자기 사례 글(vendor). AWS가 자기 API를 어떻게 만들었는지의 근거로만 쓴다. 멱등성이나 멱등 키라는 일반 개념의 정의 근거로 쓰지 않는다. 더 좋은 자료: 일반 개념은 [[Idempotency-Key HTTP 헤더 필드(IETF 초안)]]와 [[멱등성을 통한 내결함성(Ramalingam·Vaswani)]]를 쓴다.

## 핵심
1. AWS는 일부 SDK에 기본 재시도를 넣었다. 네트워크 입출력 문제, 서버 쪽 결함, 요청 제한으로 실패한 요청을 자동으로 다시 보낸다(Introduction).
2. 재시도는 부작용 없이 다시 해도 된다는 가정 위에 있다. 예: EC2 인스턴스 시작 흐름이 EBS 볼륨 만들기를 다시 시도해 볼륨이 둘 생기면 안 된다(Introduction).
3. 응답을 못 받으면 호출자는 일이 됐는지 모른다. 그냥 다시 보내면 작업이 여럿 생길 수 있고, 맞춰 보기(reconciliation)를 해도 불확실함이 남을 수 있다(Retrying and side effects).
4. 글은 멱등 연산을 요청을 다시 보내거나 재시도해도 추가 부작용이 없는 연산이라고 적는다(Reducing client complexity).
5. 매개변수 해시로 중복을 짐작하는 방식은 모든 경우에 맞지 않았다. AWS가 고른 방식은 호출자가 주는 고유한 클라이언트 요청 식별자를 API 계약에 넣는 것이다. EC2 API에서는 이것을 ClientToken이라 부른다(Reducing client complexity).
6. 서비스는 먼저 이 식별자를 본 적이 있는지 본다. 식별자를 기록하는 일과 요청의 모든 변경 작업은 하나의 ACID 연산이어야 한다. 그래야 식별자만 기록하고 자원을 못 만들거나, 자원만 만들고 식별자를 못 기록하는 일을 피한다(Reducing client complexity).
7. 재시도에 ResourceAlreadyExists를 돌려주면 서비스 쪽 부작용은 없지만, 호출자는 이번 요청으로 생겼는지 앞 요청으로 생겼는지 모른다. 그래서 AWS는 같은 식별자에 대해 처음 성공한 응답과 뜻이 같은 응답을 돌려준다(Retries and semantic equivalence).
8. AWS SDK와 CLI는 멱등 계약을 지원하는 연산을 알고, 호출자가 식별자를 주지 않으면 만들어 넣고 재시도에 다시 쓴다(Retries and semantic equivalence).
9. 늦게 온 재시도: EC2 RunInstances는 그 사이 인스턴스가 지워졌어도 처음 멱등 계약을 지켜 뜻이 같은 응답(지금 상태는 terminated)을 돌려준다(Late arriving requests).
10. 식별자 기록을 영원히 둘 수는 없다. EC2 인스턴스의 경우 자원의 수명에 더해, 늦은 요청이 도착했거나 더는 유효하지 않다고 볼 만한 기간까지 둔다(Late arriving requests).
11. 같은 식별자에 매개변수 조합이 다르면 다른 의도로 보고, 매개변수 불일치 검증 오류를 돌려준다. 이를 위해 처음 요청의 매개변수도 식별자와 함께 저장한다(Same client request ID, different intent).

## 어디에 쓸까
- vault#239 「멱등 키」 노트의 사례(AWS의 ClientToken). 정의 근거는 아니다.
- 함께 볼 것: [[시간 제한·재시도·백오프(AWS)]](글이 앞 글로 이어 부른다), [[멱등 소비자(Richardson)]].
