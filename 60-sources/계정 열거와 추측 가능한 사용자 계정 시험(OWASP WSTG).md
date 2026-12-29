---
type: source
created: 2026-12-29
area: [security, testing]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://wstg.owasp.org/latest/07-Identity_Management/04-Account_Enumeration_and_Guessable_User_Account/
creator: [OWASP Web Security Testing Guide]
claim: 웹 앱은 유효한 사용자 이름과 무효한 사용자 이름에 다르게 답할 때가 많고, 공격자는 그 차이로 시스템의 사용자 목록을 만들어 무차별 대입 같은 공격에 쓸 수 있다.
checked: 2026-12-29
---
# 계정 열거와 추측 가능한 사용자 계정 시험(OWASP WSTG)

> 한 줄 요약: 애플리케이션의 응답 차이로 유효한 사용자 이름을 모을 수 있는지 시험하는 법을 다룬 OWASP 웹 보안 시험 지침의 한 항목(WSTG-IDNT-04)이다.

## 출처
- 원제: Account Enumeration and Guessable User Account(WSTG-IDNT-04), OWASP Web Security Testing Guide, latest
- 저자·기관: OWASP Web Security Testing Guide 프로젝트(OWASP Flagship Project)
- 판/날짜: 「latest」판이다. 쪽은 이 내용이 최신 기여를 담아 자주 바뀔 수 있다고 적는다. 날짜는 없다(확인 필요).
- 읽은 곳: https://wstg.owasp.org/latest/07-Identity_Management/04-Account_Enumeration_and_Guessable_User_Account/ 「Summary」, 「Test Objectives」(2026-12-29 읽음). owasp.org의 예전 주소(https://owasp.org/www-project-web-security-testing-guide/latest/4-Testing_Web_Application_Security/03-Identity_Management_Testing/04-Testing_for_Account_Enumeration_and_Guessable_User_Account)는 https://wstg.owasp.org/latest/ 첫 쪽으로 넘어가서, 그 쪽의 목차 링크를 따라 읽었다.
- 종류: 공식 문서(OWASP의 시험 지침). 더 좋은 자료: 사용자 열거를 표준이나 용어집이 정의한 것은 찾지 못했다. [[인증 치트 시트(OWASP)]]는 막는 법만 적고 정의 문장이 없어 이 시험 지침을 정의의 근거로 쓴다.

## 핵심
1. 이 시험은 애플리케이션의 인증 메커니즘과 상호작용해 유효한 사용자 이름 모음을 모을 수 있는지 본다. 유효한 사용자 이름이 있으면 그에 맞는 비밀번호를 찾는 무차별 대입 시험에 쓸 수 있다(Summary).
2. 웹 앱은 잘못된 설정이나 설계 결정으로 사용자 이름이 시스템에 있는지 드러낼 때가 많다. 예로 틀린 자격 증명을 넣으면 사용자 이름이 있다거나 비밀번호가 틀렸다고 알려 준다(Summary).
3. 공격자는 이 정보로 시스템의 사용자 목록을 만들 수 있고, 그 목록을 무차별 대입이나 기본 사용자 이름·비밀번호 공격에 쓸 수 있다(Summary).
4. 이 문제는 사용자가 유효한 사용자 이름을 낼 때와 무효한 것을 낼 때 웹 앱이나 웹 서버가 내놓는 정보가 달라서 생긴다(Summary).
5. 어떤 앱은 사용자 이름을 민감하게 여기지 않고 목록을 바로 보여 주기도 하므로, 보고하기 전에 앱의 보안 요구를 먼저 이해한다(Summary의 Note).
6. 시험 목표는 가입과 로그인 같은 사용자 식별 과정을 살피고, 응답 분석으로 사용자를 열거하며, 비슷해 보이거나 정규화가 다른 식별자로 기존 계정을 흉내 내거나 중복하거나 빼앗을 수 있는지 보는 것이다(Test Objectives).

## 어디에 쓸까
- aind#188: 공격 시험의 「계정 존재 알아내기」 항목.
- [[계정 열거]]
