---
type: source
created: 2026-12-29
area: [security, design]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://owasp.org/Top10/2025/A06_2025-Insecure_Design/
creator: [OWASP Top 10 프로젝트]
claim: OWASP Top 10:2025는 안전하지 않은 설계를 통제가 없거나 효과 없게 설계된 약점의 범주로 정의하고, 질문·답변으로 자격 증명을 복구하는 흐름을 그 첫 공격 시나리오로 들어 없애라고 한다.
checked: 2026-12-29
---
# 안전하지 않은 설계(OWASP Top 10 2025 A06)

> 한 줄 요약: 구현을 잘해도 고칠 수 없는 설계의 빈틈을 다룬 OWASP Top 10:2025의 여섯째 범주다.

## 출처
- 원제: A06:2025 Insecure Design
- 저자·기관: OWASP Top 10 프로젝트
- 판/날짜: OWASP Top 10:2025(쪽에 날짜가 없다, 확인 필요)
- 읽은 곳: 영어 원문 https://owasp.org/Top10/2025/A06_2025-Insecure_Design/ 본문 전체. 한국어판 https://owasp.org/Top10/2025/ko/A06_2025-Insecure_Design/ 은 시나리오 1을 견주어 보았다(2026-12-29 읽음). 인용은 영어 원문을 따른다.
- 종류: 공식 문서(OWASP 인식 제고 문서). 더 좋은 자료: 질문·답변 금지의 원자료는 [[NIST SP 800-63B-4]]와 [[OWASP ASVS]]이고 두 원문을 다시 읽었다. 이 문서는 「설계 결함」이라는 분류의 근거로 쓴다.

## 핵심
1. 2021년에 생긴 범주로, 2025년에는 4위에서 6위로 내려왔다. 설계와 아키텍처의 결함을 다루며 위협 모델링, 안전한 설계 패턴, 참조 아키텍처를 더 쓰라고 한다(Background).
2. 안전하지 않은 설계는 「없거나 효과 없는 통제 설계」로 표현되는 여러 약점의 넓은 범주다. 안전하지 않은 구현과 다르다. 필요한 통제가 처음부터 없으면 완벽한 구현으로도 고칠 수 없다(Description).
3. 대응 CWE 39개, 최대 발생률 22.18%, 평균 발생률 1.86%, 총 발생 729,882건, CVE 7,647건이다(Score table).
4. 인증, 접근 제어, 업무 논리, 핵심 흐름 같은 중요한 부분에 위협 모델링을 쓴다(How to prevent).
5. 시나리오 1: 자격 증명 복구 흐름에 「질문과 답변」이 들어갈 수 있는데, 이는 NIST 800-63b, OWASP ASVS, OWASP Top 10이 금지한다. 답을 둘 이상이 알 수 있어 신원의 증거로 믿을 수 없다. 이 기능은 없애고 더 안전한 설계로 바꿔야 한다(Example attack scenarios).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 계정 복구 설계에서 질문·답변을 빼는 근거와, 그것이 구현이 아니라 설계의 문제라는 분류.
- [[보안 질문]]
