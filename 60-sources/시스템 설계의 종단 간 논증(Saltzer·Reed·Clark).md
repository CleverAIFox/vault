---
type: source
created: 2026-12-29
area: [architecture]
subject: [ccs/networks]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf
creator: ["J. H. Saltzer", "D. P. Reed", "D. D. Clark"]
claim: 어떤 기능은 통신 양 끝의 응용이 알고 도와야만 완전하고 올바르게 구현할 수 있으므로, 그 기능을 낮은 층에 두는 것은 성능 개선으로만 정당화된다.
checked: 2026-12-29
---
# 시스템 설계의 종단 간 논증(Saltzer·Reed·Clark)

> 한 줄 요약: 신뢰할 전송, 중복 억제, 크래시 복구, 배달 확인 같은 기능은 끝의 응용이 해야 하며 낮은 층의 장치는 성능을 위한 보탬일 뿐이라는 설계 원칙을 밝힌 논문이다.

## 출처
- 저자: J. H. Saltzer, D. D. Clark(MIT Laboratory for Computer Science), D. P. Reed(Software Arts).
- 원제: End-to-End Arguments in System Design.
- 판/날짜: ACM Transactions on Computer Systems 2(4), 1984-11, 277–288쪽. 1981년 제2회 분산 컴퓨팅 시스템 국제 학회 논문의 고친 판이다(PDF 1쪽 각주).
- 읽은 곳: 저자 Saltzer의 MIT 출판물 쪽에 있는 PDF(위 URL). 초록, Introduction, End-to-end caretaking, Delivery guarantees, Duplicate message suppression, Transaction management, Conclusions(2026-12-29 읽음).
- 종류: 심사 받은 학술지 논문(저자가 올린 판). 더 좋은 자료: ACM 디지털 도서관 판은 이번 작업에서 다른 논문 PDF가 403으로 막혀 시도하지 않았다. 저자 판의 쪽 번호는 TOCS 판과 다르다.

## 핵심
1. 이 논문은 분산 컴퓨터 시스템의 모듈 사이에 기능을 어디 둘지 정하는 설계 원칙, 곧 종단 간 논증을 내놓는다. 낮은 층에 둔 기능은 그 비용에 견주어 군더더기이거나 쓸모가 적을 수 있다. 예로 비트 오류 복구, 암호화를 쓴 보안, 중복 메시지 억제, 시스템 크래시 복구, 배달 확인을 다룬다. 낮은 층의 장치는 성능 개선으로만 정당화된다(초록).
2. 논증: 그 기능은 통신 시스템의 끝점에 선 응용의 지식과 도움이 있어야만 완전하고 올바르게 구현할 수 있다. 그러므로 그 기능을 통신 시스템 자체의 기능으로 주는 것은 불가능하다. 통신 시스템이 주는 불완전한 판은 성능 개선으로 쓸모 있을 수 있다(Introduction).
3. 신중한 파일 전송의 위협 가운데 하나는 어느 쪽 호스트가 전송 도중, 알 수 없는 만큼(어쩌면 전부) 일을 한 뒤 크래시하는 것이다(End-to-end caretaking, 위협 5).
4. 끝에서 끝으로 확인하고 다시 하기: 받는 쪽이 디스크에서 다시 읽어 체크섬을 계산해 보내고, 보낸 쪽 체크섬과 맞을 때만 전송을 커밋한다. 맞지 않으면 처음부터 다시 한다. 통신 시스템이 따로 신뢰성을 높여도 재시도 횟수만 줄일 뿐 결과의 정확성에는 영향이 없다(End-to-end caretaking).
5. 응용이 바라는 확인은 메시지가 배달됐다는 것이 아니라 상대 응용이 그 메시지대로 했는지(「했다」 또는 「안 했다」)이며, 이것은 상대 응용만 낼 수 있다(Delivery guarantees).
6. 네트워크가 중복을 억제해도 응용이 자기 실패·재시도 절차에서 중복 요청을 낼 수 있고, 이것은 통신 시스템에는 다른 메시지로 보여 억제할 수 없다. 크래시를 믿을 만하게 알아내기도 어렵다. 잃었거나 늦은 확인일 수 있어서, 다시 낸 요청이 중복이 되고 이것은 응용만 알아낸다. 응용 수준에 중복 억제 장치가 어차피 있어야 하므로 낮은 층의 기능은 뺄 수 있다(Duplicate message suppression).
7. SWALLOW 저장 시스템은 객체 식별자와 판 정보로 중복 쓰기를 알아내므로, 밑의 통신 시스템은 중복 메시지를 억제하지 않는다(Transaction management).

## 어디에 쓸까
- vault#239 「멱등 키」를 응용 끝에서 둬야 하는 까닭의 근거(핵심 6). 「종단 간 논증」 개념 노트의 정의 근거(초록, Introduction).
