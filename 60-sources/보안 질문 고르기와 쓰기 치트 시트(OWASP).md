---
type: source
created: 2026-12-29
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://cheatsheetseries.owasp.org/cheatsheets/Choosing_and_Using_Security_Questions_Cheat_Sheet.html
creator: [OWASP Cheat Sheet Series]
claim: 보안 질문은 NIST SP 800-63B-4에서 더는 인정되지 않는 인증 요소이고 보안 소프트웨어에 받아들일 쓰임이 없으며, 이 문서의 질문 고르기 지침은 레거시 용도로만 남아 있다.
checked: 2026-12-29
---
# 보안 질문 고르기와 쓰기 치트 시트(OWASP)

> 한 줄 요약: 「첫 애완동물 이름」 같은 보안 질문을 왜 더 쓰지 않는지, 레거시로 남은 질문은 어떻게 다룰지 적은 OWASP 치트 시트다.

## 출처
- 원제: Choosing and Using Security Questions Cheat Sheet
- 저자·기관: OWASP Cheat Sheet Series
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/Choosing_and_Using_Security_Questions_Cheat_Sheet.html 본문 전체(2026-12-29 읽음)
- 종류: 공식 문서(OWASP 지침). 더 좋은 자료: 금지 규정의 원자료는 [[NIST SP 800-63B-4]] 3.1.1.2와 [[OWASP ASVS]] 6.4.2이고 둘 다 원문을 다시 읽었다. 이 문서는 보안 질문의 종류와 레거시 운영 지침의 근거로 쓴다.

## 핵심
1. 머리 경고: 보안 질문은 NIST SP 800-63B-4에 따라 더는 받아들일 수 있는 인증 요소가 아니다. 계정 복구는 인증의 다른 길일 뿐이므로 평소 인증보다 약하면 안 된다(Introduction).
2. 보안 소프트웨어에서 보안 질문을 쓸 곳은 없고, 이 문서는 레거시 용도로만 강한 질문 고르기를 안내한다(Introduction, Please Note).
3. 보안 질문은 두 종류다. 사용자 정의 질문은 사용자가 목록에서 질문을 골라 답을 정한다. 시스템 정의 질문은 서비스가 이미 아는 사용자 정보로 만든다(Types of Security Questions).
4. 좋은 질문은 기억할 수 있고, 시간이 지나도 답이 같고, 누구나 답할 수 있고, 공격자가 알기 어렵고, 답이 분명해야 한다(Desired Characteristics). 이름, 주소, 생년월일 같은 개인 정보는 소셜 미디어에서 쉽게 얻을 수 있어 매우 약한 인증이다(System Defined Security Questions).
5. 비밀번호와 보안 질문을 함께 써도 다중 인증이 아니다. 둘 다 「아는 것」이기 때문이다. 보안 질문만으로 사용자를 인증하면 안 된다(When to Use Security Questions).
6. 비밀번호 찾기 흐름은 이메일 소유를 먼저 확인한 뒤에만 질문을 보여 준다. 이메일을 넣으면 「주소가 맞으면 메일을 보낸다」 같은 같은 답을 보이고, 무작위 일회용 링크를 보낸 뒤 질문을 낸다. 이렇게 해야 계정 존재를 알아내는 데 쓰이지 않는다(Forgotten Password or Lost MFA Token Flow).
7. 답은 개인 정보를 담을 수 있고 여러 사이트에서 돌려 쓰일 수 있으므로 비밀번호처럼 bcrypt 같은 해시로 저장한다. 답을 바꿀 때는 재인증을 요구한다(Storing Answers, Updating Answers).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 계정 복구에 질문·답변을 두지 않는 근거.
- [[보안 질문]] 정의의 근거(설명에서 정리).
