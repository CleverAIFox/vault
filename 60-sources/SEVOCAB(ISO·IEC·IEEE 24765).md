---
type: source
created: 2026-12-25
area: [methods]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Service
access: public
basis: claim
source_kind: standard
url: https://pascal.computer.org/
creator: ["IEEE Computer Society", "ISO/IEC JTC 1/SC 7"]
claim: 시스템·소프트웨어 공학 용어의 국제 표준 어휘는 ISO/IEC/IEEE 24765:2017이고, 그 정의는 SEVOCAB에서 로그인 없이 찾아볼 수 있다.
checked: 2026-12-25
---
# SEVOCAB(ISO·IEC·IEEE 24765)

> 한 줄 요약: 시스템·소프트웨어 공학 용어를 표준 출처와 함께 정의한 국제 어휘. 표준 원문은 유료이고, 같은 정의를 SEVOCAB 사이트에서 무료로 찾을 수 있다.

## 출처
- ISO/IEC/IEEE 24765:2017, *Systems and software engineering — Vocabulary*. 2판(Edition 2.0).
  - IEEE SA 페이지(https://standards.ieee.org/ieee/24765/6800/): 상태 Active Standard, 승인 2017-06-15, 발행 2017-08-28. 24765-2010을 대체. 담당 IEEE C/S2ESC(Software & Systems Engineering Standards Committee).
  - IEC 웹스토어(https://webstore.iec.ch/publication/61433): 발행일 2017-09-06, 2.0판, 522쪽.
  - ISO 페이지(https://www.iso.org/standard/71952.html)는 자동 접속이 막혀(403) 직접 읽지 못했다.
- SEVOCAB(Software and Systems Engineering Vocabulary): https://pascal.computer.org/ → https://pascal.computer.org/sev_display/index.action 로 넘어가며 열린다. 첫 화면에 IEEE Computer Society와 ISO/IEC JTC 1/SC7의 프로젝트라고 적혀 있다.
- 확인한 방법: 2026-12-25에 위 페이지를 직접 읽음. SEVOCAB에서 "requirement"를 실제로 검색해 결과를 받음.

## 핵심
1. 최신 발행 판은 2017년 2판이다. IEEE SA에는 개정 초안 P24765가 "Active PAR"(개정 작업 승인 상태)로 올라 있다. 새 판의 발행일은 나와 있지 않다.
2. 표준 원문은 유료다. IEEE 페이지에 구매 단추가 있고, SEVOCAB 첫 화면에도 출처 표준 구매 안내(ISO/IEC, IEEE, PMI)가 있다.
3. SEVOCAB 검색은 로그인 없이 된다. 용어 하나에 여러 표준의 정의를 번호를 붙여 보여 주고, 정의마다 출처 표준과 절 번호를 단다. 출처를 밝히면 정의를 옮겨 쓸 수 있다(첫 화면의 저작권 안내).

## 절별 요약
| 항목 | 확인한 값 | 어디서 |
| --- | --- | --- |
| 범위 | 시스템·소프트웨어 공학 전반의 공통 어휘. 용어 정의마다 출처 표준을 단다 | IEEE SA 초록, SC 7 프로젝트 페이지 |
| 빼는 용어 | 특정 조직 전용 용어, 상표, 구성 단어로 뜻이 나오는 복합어, 일상 영어 뜻 그대로인 용어 | IEEE P24765 초록 |
| SEVOCAB 검색 | 용어 검색, 출처 표준별 전체 검색. 3글자 이상 | SEVOCAB 첫 화면 |
| 갱신 | "requirement" 결과에 ISO/IEC/IEEE 12207:2026, 15288:2023 정의가 나온다. 2017년 이후 표준 정의도 들어간다 | SEVOCAB 검색 결과 |
| 미리 보기 | 24765-2017 앞부분 PDF(https://ieeecs-media.computer.org/media/education/sevocab/24765-2017-preview.pdf)가 열린다(내용은 읽지 않음) | SEVOCAB 첫 화면 링크 |

- ISO가 2022년에 이 판을 검토해 유지하기로 했다는 내용은 검색 결과 요약에서만 봤다. **확인 필요**

## 내 생각
- 용어의 뜻을 정할 때 [[ACM CCS 2012]]는 "어느 분야인가"(분류)를, SEVOCAB은 "이 말이 무슨 뜻인가"(정의)를 맡는다. 개념 노트의 정의 출처로 SEVOCAB의 표준 정의를 쓸 수 있다(추정).
- SEVOCAB은 표준 판이 바뀌면 정의도 바뀌므로, 인용할 때는 출처 표준과 절 번호, 확인 날짜를 같이 적는다.

## 어디에 쓸까
- [[ACM CCS 2012]]
- [[SWEBOK v4.0a]]
- [[ISO 704]]
- [[ISO 25964-1]]
- [[볼트 온톨로지 v1]]
- 쓸 곳: CleverAIFox/vault#85(강의 용어 대표 이름, vault 0.3.0). 대표 이름을 표준 용어와 맞출 때(2026-12-27 조사).
