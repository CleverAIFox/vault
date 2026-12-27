---
type: source
created: 2026-12-26
area: [design]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://www.intechopen.com/chapters/10814
creator: ["J.A. Bargas-Avila", "O. Brenzikofer", "S.P. Roth", "A.N. Tuch", "S. Orsini", "K. Opwis"]
claim: 웹 폼의 오류 메시지는 폼을 다 채워 보낸 뒤에 한꺼번에, 해당 칸 옆에 붙여 보여야 한다. 칸을 떠나는 순간 띄운 오류(인라인 검증)는 무시되어 오류가 더 많았다는 저자들의 2007년 연구를 근거로 든다.
checked: 2026-12-26
---
# 웹 폼 설계 지침 20개(Bargas-Avila)

> 한 줄 요약: 바젤 대학 연구팀이 웹 폼 연구와 실무 지침을 훑어 지침 20개로 묶고, 지침마다 실험 근거가 있는지 표시한 문헌 정리다.

## 출처
- 원제: Simple but Crucial User Interfaces in the World Wide Web: Introducing 20 Guidelines for Usable Web Form Design
- 저자·기관: J.A. Bargas-Avila, O. Brenzikofer, S.P. Roth, A.N. Tuch, S. Orsini, K. Opwis(University of Basel, 인지심리·방법론 학과)
- 실린 곳: Rita Mátrai 엮음, 『User Interfaces』, InTech, 2010-05, 1~10쪽(1장). DOI 10.5772/9500(Crossref로 확인, 유형 book-chapter). 책의 동료 심사 여부는 확인 필요.
- 읽은 곳: 출판사 IntechOpen의 무료 장 PDF(https://www.intechopen.com/chapter/pdf-download/10814, CC BY-NC-SA 3.0 게재판). 2026-12-26에 본문, 표 1, 참고문헌까지 12쪽 전부 읽었다.
- 새 실험이 아니라 문헌 정리다. 오류 표시 시점의 근거인 Bargas-Avila 외(2007, Interacting with Computers 19(3), 330~341쪽)는 원문 못 읽음. 아래 2007년 연구 내용은 이 장이 요약한 것이다(2007년 연구는 옮긴 자료를 읽음).
- 자료 종류: 지침을 만든 저자들의 정리라 `source_kind: originator`로 둔다. 같은 지침 20개를 시선 추적 실험(N=65)으로 함께 적용해 본 심사 받은 논문은 Seckler, Heinz, Bargas-Avila, Opwis, Tuch, 「Designing usable web forms: empirical evaluation of web form improvement guidelines」, CHI 2014, 1275~1284쪽, DOI 10.1145/2556288.2557265다(2026-12-27, 보조 에이전트가 저자 사본 https://research.google.com/pubs/archive/42513.pdf 를 읽고 보고). 지침을 한꺼번에 적용한 효과만 보고 지침 하나하나의 효과는 따로 재지 않았다. 지침 16(오류는 보낸 뒤 한꺼번에 폼 안에 보인다)의 문구는 같고, 지침 17은 고쳐 썼다. 이 노트의 claim을 지침 하나로 받치려면 2007년 원 연구를 읽어야 한다(확인 필요).

## 핵심
1. 폼 연구를 내용, 배치, 입력 유형, 오류 처리, 제출의 다섯 갈래로 나눠 정리하고 지침 20개를 끌어낸다(2절, 2~5쪽, 3절, 6~7쪽).
2. 오류 표시 시점(5쪽, 2.4절): 2007년 연구는 오류 메시지를 보이는 방식 여섯 가지(인라인 검증, 팝업 창, 폼에 끼워 넣은 메시지 포함)를 견줬다. 보내기 단추를 누른 뒤 폼 안 해당 칸 옆에 넣거나 팝업으로 하나씩 보일 때 연이은 오류가 적었다. 칸을 떠나는 순간 띄우면(인라인 검증) 오류가 유의하게 많았고, 참가자는 메시지를 무시하거나 팝업을 읽지 않고 닫았다.
3. 지침 16(7쪽): "Always show error messages after the form has been filled and sent. Show them all together embedded in the form." 표 1은 이 지침을 실험 근거가 있는 것(Yes)으로 표시한다.
4. 형식 제한(5쪽, 지침 13): 형식 제한을 미리 알리면 오류와 시도 횟수가 유의하게 준다. 예시 없이 규칙만 적는 방식이 가장 효율적이다.
5. 오류 메시지(지침 14, 15, 17): 정중하고 익숙한 말로 무엇이 틀렸고 어떻게 고칠지 적는다. 이미 채운 칸을 지우지 않는다. 색, 아이콘, 글로 한눈에 띄게 한다. 지침 15와 17은 실험 근거 없음(No)으로 표시된다(표 1, 10쪽).

## 내 생각
- 2007년 실험은 칸을 떠날 때의 검증만 다룬 것으로 요약되어 있다. 입력 중 검증, 성공 표시(초록 체크), 지연 시간은 이 장에 나오지 않는다.
- 지침 20개 가운데 실험 근거 Yes는 10개, No는 10개다(표 1).

## 어디에 쓸까
- [[인라인 검증]]
