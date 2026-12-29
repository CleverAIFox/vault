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
checked: 2026-12-29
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
- 읽은 곳: https://pascal.computer.org/sev_display/search.action 이 돌려준 SEVOCAB 전체 용어 쪽에서 아래 용어를 찾아 읽음(2026-12-29). 각 줄의 term= 주소는 기존 줄의 표기를 따른 것이다.

## 핵심
1. 최신 발행 판은 2017년 2판이다. IEEE SA에는 개정 초안 P24765가 "Active PAR"(개정 작업 승인 상태)로 올라 있다. 새 판의 발행일은 나와 있지 않다.
2. 표준 원문은 유료다. IEEE 페이지에 구매 단추가 있고, SEVOCAB 첫 화면에도 출처 표준 구매 안내(ISO/IEC, IEEE, PMI)가 있다.
3. SEVOCAB 검색은 로그인 없이 된다. 용어 하나에 여러 표준의 정의를 번호를 붙여 보여 주고, 정의마다 출처 표준과 절 번호를 단다. 출처를 밝히면 정의를 옮겨 쓸 수 있다(첫 화면의 저작권 안내).
4. data model (1), ISO/IEC 16350:2015, 4.15(https://pascal.computer.org/sev_display/search.action (term=data model)): 데이터의 성질, 구조, 상호 관계를 지정하는, 데이터의 그래픽 또는 어휘적 표현이다.
5. cardinality (1), ISO/IEC 15474-1:2002, 4.2(https://pascal.computer.org/sev_display/search.action (term=cardinality)): 대상 개체와 관계를 통해 이어지는 개체 인스턴스의 수에 대한 제약이다.
6. derived property (1), ISO/IEC/IEEE 31320-2:2012, 3.1.50(https://pascal.computer.org/sev_display/search.action (term=derived attribute)): 값이 계산으로 정해지는 특성에 붙이는 지정이다.
7. 개념 모델(https://pascal.computer.org/sev_display/search.action (term=conceptual model; ISO/IEC/IEEE 31320-2:2012, 3.1.39)): 어떤 일에 관련된 개념들의 모델이다.
8. 논리 데이터 모델(https://pascal.computer.org/sev_display/search.action (term=data model, Note)): 조직의 데이터를 개체와 관계로 짜서 나타낸 표현으로, 특정 데이터 관리 기술에 매이지 않는 데이터 모델이다.
9. 기술 데이터 모델(https://pascal.computer.org/sev_display/search.action (term=data model, Note)): 데이터가 데이터베이스에 어떤 형태로 기록되고 어떤 방식으로 접근되는지를 정하는 데이터 모델이다.
10. 일대다 관계(https://pascal.computer.org/sev_display/search.action (term=one-to-many; ISO/IEC/IEEE 31320-2:2012, 3.1.131)): 자식 클래스라 부르는 한 클래스의 각 인스턴스가, 부모 클래스라 부르는 두 번째 클래스의 인스턴스 많아야 하나와만 이어지도록 제약된, 두 상태 클래스 사이의 관계다.
11. 다대다 관계(https://pascal.computer.org/sev_display/search.action (term=many-to-many; ISO/IEC/IEEE 31320-2:2012, 3.1.106)): 한 클래스의 각 인스턴스가 두 번째 클래스의 인스턴스 몇 개(없을 수도 있음)와도 이어질 수 있고, 두 번째 클래스의 각 인스턴스도 첫 클래스의 인스턴스 몇 개(없을 수도 있음)와도 이어질 수 있는, 두 상태 클래스(서로 같을 수도 있음) 사이의 관계다.
12. 연관 개체(https://pascal.computer.org/sev_display/search.action (term=associative entity; ISO/IEC 15474-1:2002, 4.2)): 다른 개체들 사이의 관계를 나타내는 데 쓰는 개체다.
13. 제2정규형(https://pascal.computer.org/sev_display/search.action (term=second normal form; ISO/IEC/IEEE 24765a:2011)): 키가 아닌 각 속성이 그 데이터 묶음의 키 속성과 키 속성의 모든 부분에 종속하도록 데이터 묶음을 바꾸는 정규화 과정의 결과다.
14. 제3정규형(https://pascal.computer.org/sev_display/search.action (term=third normal form; ISO/IEC/IEEE 24765a:2011)): 키가 아닌 각 속성이 키가 아닌 다른 어떤 속성에도 종속하지 않도록 데이터 묶음을 바꾸는 정규화 과정의 결과다.
15. application programming interface (API) (1), ISO/IEC/IEEE 26514:2022, 3.1.6(https://pascal.computer.org/sev_display/search.action?term=application%20programming%20interface): 외부 시스템이나 서비스의 기능 또는 데이터와 맞물리는 소프트웨어를 만드는 데 쓰는, 여러 형식의 함수, 프로토콜, 매개변수, 객체의 집합이다.
16. software testing (2), ISO/IEC TR 19759:2016 (SWEBOK), 4(https://pascal.computer.org/sev_display/search.action?term=software%20testing): 보통 무한한 실행 영역에서 알맞게 고른 유한한 테스트 케이스로 프로그램이 기대한 동작을 하는지 동적으로 확인하는 일이다.
17. code review (2), ISO/IEC TR 7052:2023, 3.9(https://pascal.computer.org/sev_display/search.action?term=code%20review): 개발자 한 명 이상이 소스 코드를 훑어 그 품질을 판정하는 활동이다.
18. safety (1), ISO/IEC/IEEE 12207:2026, 3.1.48(https://pascal.computer.org/sev_display/search.action?term=safety): 정해진 조건에서 시스템이 사람의 생명, 건강, 재산, 환경을 위험에 빠뜨리는 상태로 이어지지 않으리라는 기대다.
19. variable (3), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=variable): 프로그램 실행 중에 값이 바뀔 수 있는 데이터 항목이다.
20. constant (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=constant): 값이 바뀔 수 없는 양 또는 데이터 항목이다.
21. operator (4), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=operator): 연산에서 수행할 동작을 나타내는 수학적 또는 논리적 기호다.
22. reinforcement learning (1), ISO/IEC TR 29119-11:2020, 3.1.64(https://pascal.computer.org/sev_display/search.action?term=reinforcement%20learning): 목표를 이루려고 시행과 보상의 과정을 써서 기계학습 모델을 만드는 과제다.
23. interpreter (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=interpreter): 컴퓨터 프로그램의 각 문장이나 구성 요소를 번역하고 실행한 뒤에 다음 것을 번역하고 실행하는 컴퓨터 프로그램이다.
24. inheritance (ISO/IEC/IEEE 31320-2:2012, 3.1.86)(https://pascal.computer.org/sev_display/search.action?term=inheritance): 하위 클래스의 책임(속성과 제약)이 자기가 따로 선언한 책임에 더해 상위 클래스의 책임까지 포함한다고 보는 의미 개념이다.
25. integrated development environment (IDE)(https://pascal.computer.org/sev_display/search.action?term=integrated%20development%20environment): 소프트웨어 개발에 필요한 기능을 포괄적으로 제공하는 소프트웨어 도구나 응용 프로그램의 집합이다.
26. encapsulation (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=encapsulation): 시스템 기능 하나, 또는 데이터와 그 데이터에 대한 연산의 묶음을 모듈 안에 격리하고 그 모듈의 정확한 명세를 제공하는 소프트웨어 개발 기법이다.
27. abstraction (2), ISO/IEC 10746-2:2009 6.3(https://pascal.computer.org/sev_display/search.action?term=abstraction): 관련 없는 세부를 감추어 단순화한 모형을 세우는 과정, 또는 그 과정의 결과다.
28. data (1)(https://pascal.computer.org/sev_display/search.action?term=data): 사실, 개념, 지시를 사람이나 자동 수단이 전달, 해석, 처리하기에 알맞은 방식으로 나타낸 표현이다.
29. information (2)(https://pascal.computer.org/sev_display/search.action?term=information): 정보 처리에서, 개념을 포함해 사실, 사건, 사물, 과정, 생각 같은 대상에 관한 지식으로, 일정한 맥락에서 특정한 의미를 가진다.
30. assertion (1)(https://pascal.computer.org/sev_display/search.action?term=assertion): 프로그램 실행 중 특정 지점에서 존재하는 프로그램 상태, 또는 프로그램 변수들이 만족하는 조건의 집합을 지정하는 논리식이다.
31. source code (1)(https://pascal.computer.org/sev_display/search.action?term=source%20code): 어셈블러, 컴파일러, 그 밖의 번역기에 입력하기에 알맞은 꼴로 표현한 컴퓨터 명령과 데이터 정의다.
32. entry point (1)(https://pascal.computer.org/sev_display/search.action?term=entry%20point): 소프트웨어 모듈에서 그 모듈의 실행이 시작될 수 있는 지점이다.
33. composition (1)(https://pascal.computer.org/sev_display/search.action?term=composition): 둘 이상의 객체를 결합해 다른 추상화 수준의 새 객체를 내는 것이다.
34. initialize (1)(https://pascal.computer.org/sev_display/search.action?term=initialize): 변수, 레지스터, 그 밖의 저장 위치를 시작 값으로 정하는 일이다.
35. compiler (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=compiler): 고급 언어로 표현된 프로그램을 그에 해당하는 기계어로 번역하는 컴퓨터 프로그램이다.
36. compile (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=compile): 고급 언어로 표현된 컴퓨터 프로그램을 그에 해당하는 기계어로 번역하는 일이다.
37. software tool (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=software%20tool): 프로그램이나 그 문서를 개발, 시험, 분석, 유지보수하는 데 쓰는 컴퓨터 프로그램이다.
38. programming (ISO/IEC 2382:2015)(https://pascal.computer.org/sev_display/search.action?term=programming): 프로그램을 설계하고, 작성하고, 수정하고, 시험하는 일이다.
39. queue (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=queue): 항목을 리스트의 마지막 자리에 덧붙이고 리스트의 첫 자리에서 꺼내는 리스트다.
40. mask (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=mask): 알지 못하는 데이터 항목과 논리적으로 결합해 그 데이터 항목의 일부를 남기거나 지우도록 설계한 비트나 문자의 패턴이다.
41. monitoring (ISO/IEC 19770-1:2017, 3.35)(https://pascal.computer.org/sev_display/search.action?term=monitoring): 시스템, 프로세스, 활동의 상태를 판정하는 일이다.
42. byte (3) (ISO/IEC 2382:2015)(https://pascal.computer.org/sev_display/search.action?term=byte): 여러 비트로 이루어진 열로, 한 단위로 다뤄지며 보통 문자 하나나 문자의 일부를 나타낸다.
43. use case (1) (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=use%20case): UML에서, 액터에게 측정할 수 있는 가치 있는 결과를 주는 시스템의 완결된 작업이다.
44. unit test (1) (ISO/IEC TR 7052:2023, 3.48)(https://pascal.computer.org/sev_display/search.action?term=unit%20test): 개발자나 독립된 시험자가 개별 루틴과 모듈을 시험하는 일이다.
45. requirements analysis (1) (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=requirements%20analysis): 사용자의 요구를 연구해 시스템, 하드웨어, 소프트웨어 요구사항의 정의에 이르는 과정이다.
46. acceptance criteria (1)(https://pascal.computer.org/sev_display/search.action?term=acceptance%20criteria): 시스템이나 구성 요소가 사용자, 고객, 그 밖의 권한 있는 주체에게 받아들여지려면 충족해야 하는 기준이다.
47. user interface (1)(https://pascal.computer.org/sev_display/search.action?term=user%20interface): 사용자가 대화형 시스템으로 특정 과업을 이루도록 정보와 조작 수단을 제공하는, 그 대화형 시스템의 구성 요소(소프트웨어나 하드웨어)다.
48. metadata (1)(https://pascal.computer.org/sev_display/search.action?term=metadata): 다른 데이터를 기술하는 데이터다.
49. runtime environment (1)(https://pascal.computer.org/sev_display/search.action?term=runtime%20environment): 특정 운영 환경에 맞춰 갖춘 하드웨어와 소프트웨어 구성의 구체적인 한 사례로, 설치된 관심 대상 시스템이 그 위에서 돌아간다.
50. language (1)(https://pascal.computer.org/sev_display/search.action?term=language): 관례로 정해진 기호, 소리, 몸짓, 표시와 허용되는 표현을 만드는 규칙을 써서 생각을 전달하는 체계적인 수단이다.
51. probability (2)(https://pascal.computer.org/sev_display/search.action?term=probability): 수학적으로, 무작위 사건에 붙는 0부터 1까지 척도의 실수로, 장기적인 상대 발생 빈도나 사건이 일어나리라는 믿음의 정도와 관련된다.
52. software engineering (2) (ISO/IEC TR 19759:2016; ISO/IEC/IEEE 12207:2026, 3.1.52)(https://pascal.computer.org/sev_display/search.action?term=software%20engineering): 소프트웨어의 개발, 운영, 유지보수에 체계적이고 규율 있으며 정량화할 수 있는 접근법을 적용하는 일, 곧 소프트웨어에 공학을 적용하는 일이다.
53. data structure (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=data%20structure): 특정한 데이터 조작 기능을 지원하도록 설계한, 데이터 요소 사이의 물리적 또는 논리적 관계다.
54. natural language (1) (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=natural%20language): 규칙이 그 언어를 쓰기 전에 미리 정해지지 않고 쓰임에 바탕을 두는 언어다.
55. syntax (1) (ISO/IEC/IEEE 31320-2:2012, 3.1.195)(https://pascal.computer.org/sev_display/search.action?term=syntax): 언어의 구조적 구성 요소나 특징, 그리고 언어 구성 요소를 조립해 문장을 이루는 방식을 정하는 규칙이다.
56. flowchart (3) (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=flowchart): 알맞게 주석을 단 기하 도형으로 연산, 데이터, 장비를 나타내고 화살표로 그 사이의 순차적 흐름을 나타내는 제어 흐름도다.
57. technical standard (ISO/IEC/IEEE 24765:2017)(https://pascal.computer.org/sev_display/search.action?term=technical%20standard): 제품을 만들거나 서비스를 수행할 때 축적된 기술적·관리적 기량과 방법을 적용하는 특성을 기술하는 표준이다.
58. user experience (ISO TR 25060:2023, 3.1.15)(https://pascal.computer.org/sev_display/search.action?term=user%20experience): 제품, 시스템, 서비스를 사용하거나 사용을 예상하는 데서 생기는 사용자의 지각과 반응이다.
59. computer science (1), ISO/IEC 2382:2015(https://pascal.computer.org/sev_display/search.action?term=computer%20science): 컴퓨터로 하는 정보 처리를 다루는 과학 기술의 한 분야다.
60. computer network (1), ISO/IEC 2382:2015(https://pascal.computer.org/sev_display/search.action?term=computer%20network): 데이터 통신을 목적으로 하는 데이터 처리 노드들과 그 상호 연결이다.
61. information technology (1), ISO/IEC/IEEE 24765c:2014(https://pascal.computer.org/sev_display/search.action?term=information%20technology): 정보를 얻고 처리하고 저장하고 퍼뜨리는 데 필요한 자원이다.
62. product management (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=product%20management): 개발 주기 동안 제품의 특성을 정의하고 조정하고 통제하는 일이다.
63. persona (2), ISO/IEC 25063:2014(https://pascal.computer.org/sev_display/search.action?term=persona): 설계에 가장 많은 정보를 주거나 특정 사용자 요구사항을 잘 보여 주는 사용자 특성을 간결하게 요약해 담은, 한 사용자 유형의 표현이다.
64. process, ISO/IEC/IEEE 12207:2026, 3.1.45; ISO/IEC/IEEE 15288:2023, 3.27(https://pascal.computer.org/sev_display/search.action?term=process): 입력을 출력으로 바꾸는, 서로 관련되거나 상호작용하는 활동들의 집합이다.
65. method, A Guide to the Project Management Body of Knowledge (PMBOK Guide), 8th ed.(https://pascal.computer.org/sev_display/search.action?term=method): 성과, 산출물, 결과, 또는 프로젝트 인도물을 이루는 수단이다.
66. system, ISO/IEC/IEEE 12207:2026, 3.1.61; ISO/IEC 25000:2014, 4.38(https://pascal.computer.org/sev_display/search.action?term=system): 하나 이상의 정해진 목적을 이루도록 짜인, 상호작용하는 요소들의 조합이다.
67. attribute, ISO/IEC 25000:2014, 4.1(https://pascal.computer.org/sev_display/search.action?term=attribute): 사람이나 자동 수단으로 양적 또는 질적으로 구별할 수 있는, 실체의 고유한 성질이나 특성이다.
68. measure (noun), ISO/IEC 25000:2014, 4.18; ISO/IEC/IEEE 15939:2017, 3.15(https://pascal.computer.org/sev_display/search.action?term=measure): 측정의 결과로 값이 매겨지는 변수다.
69. function, ISO/IEC/IEEE 31320-2:2012, 3.1.65(https://pascal.computer.org/sev_display/search.action?term=function): 값이 하나로 정해지는 사상이다.
70. algorithm, ISO/IEC 2382:2015(https://pascal.computer.org/sev_display/search.action?term=algorithm): 문제를 풀기 위한, 잘 정의된 규칙들의 유한하고 순서 있는 집합이다.
71. data type, ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=data%20type): 그 부류에 드는 원소들과 그 원소들에 적용할 수 있는 연산으로 특징지어지는, 데이터의 부류다.
72. state, ISO/IEC/IEEE 24641:2023, 3.1.33(https://pascal.computer.org/sev_display/search.action?term=state): 어느 한 시점에 시스템, 시스템 요소, 기능, 그 밖의 실체를 특징짓는 조건이다.
73. organization, ISO/IEC/IEEE 12207:2026, 3.1.41; ISO/IEC/IEEE 15288:2023, 3.25(https://pascal.computer.org/sev_display/search.action?term=organization): 목표를 이루려고 책임, 권한, 관계를 갖춘 자기 기능을 가진 사람이나 사람의 집단이다.
74. command, ISO/IEC/IEEE 26514:2022, 3.1.11(https://pascal.computer.org/sev_display/search.action?term=command): 컴퓨터 시스템에 입력해 동작을 시작하게 하거나 컴퓨터 프로그램의 실행에 영향을 줄 수 있는 표현이다.
75. identifier, ISO/IEC 10746-2:2009, 12.2(https://pascal.computer.org/sev_display/search.action?term=identifier): 주어진 이름 붙이기 맥락에서 모호하지 않은 이름이다.
76. data format, ISO/IEC/IEEE 24765d:2015(https://pascal.computer.org/sev_display/search.action?term=data%20format): 주고받거나 저장하고 다시 꺼낼 데이터를 위해 정해 둔 배치와 부호화다.
77. interface, ISO/IEC/IEEE 12207:2026, 3.1.33; ISO/IEC/IEEE 15288:2023, 3.20(https://pascal.computer.org/sev_display/search.action?term=interface): 논리적이거나 물리적인(또는 둘 다인) 시스템 요소나 소프트웨어 시스템 요소 둘 이상이 만나 서로 작용하거나 통신하는 지점이다.
78. service, ISO/IEC TS 25011:2017, 3.3.1; ISO/IEC 23531:2020, 3.5(https://pascal.computer.org/sev_display/search.action?term=service): 사용자가 이루려는 결과를 쉽게 해 사용자에게 가치를 전달하는 수단이다.
79. computer program, ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=computer%20program): 컴퓨터 하드웨어가 계산 기능이나 제어 기능을 수행하게 하는, 컴퓨터 명령과 데이터 정의의 조합이다.
80. module, ISO/IEC 19506:2012, 4(https://pascal.computer.org/sev_display/search.action?term=module): 프로그램에서 논리적으로 떼어 낼 수 있는 부분이다.
81. data item, ISO/IEC 25024:2015, 4.9(https://pascal.computer.org/sev_display/search.action?term=data%20item): 어떤 맥락 안에서 정의, 식별, 허용 값과 그 밖의 정보를 성질들의 집합으로 지정한, 데이터의 가장 작은 식별 단위다.
82. file, ISO/IEC 2382:2015(https://pascal.computer.org/sev_display/search.action?term=file): 한 단위로 저장되거나 처리되는, 이름 붙은 레코드들의 집합이다.
83. document, ISO/IEC/IEEE 15289:2019, 3.1.10(https://pascal.computer.org/sev_display/search.action?term=document): 사람이 쓰도록 고유하게 식별한 정보의 단위다.
84. standard, ISO/IEC/IEEE 24765h:2019(https://pascal.computer.org/sev_display/search.action?term=standard): 권위, 관습, 일반적 합의로 본보기나 예로 세운 문서다.
85. programming language, ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=programming%20language): 컴퓨터 프로그램을 표현하는 데 쓰는 언어다.
86. activity, ISO/IEC/IEEE 12207:2026, 3.1.3; ISO/IEC/IEEE 15288:2023, 3.3(https://pascal.computer.org/sev_display/search.action?term=activity): 한 프로세스를 이루는, 서로 밀접한 작업들의 집합이다.
87. fault tolerance (1), ISO/IEC 25010:2023(https://pascal.computer.org/sev_display/search.action?term=fault%20tolerance): 하드웨어나 소프트웨어 결함이 있어도 제품이 의도대로 동작하는 능력이다. SEVOCAB에 high availability 항목은 없다.
88. recovery (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=recovery): 시스템, 프로그램, 데이터베이스, 그 밖의 시스템 자원을 요구된 기능을 수행할 수 있는 상태로 되돌리는 일이다.
89. backward recovery (2), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=backward%20recovery): 시스템, 프로그램, 데이터베이스, 그 밖의 시스템 자원을 요구된 기능을 수행할 수 있었던 앞의 상태로 되돌리는 복구의 한 종류다. 뜻 (1)은 파일을 어떤 상태 이후의 모든 변경을 거꾸로 되돌려 그 상태로 다시 만드는 것이다.
90. forward recovery (2), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=forward%20recovery): 시스템, 프로그램, 데이터베이스, 그 밖의 시스템 자원을 앞서 있던 적이 없는 새 상태, 곧 요구된 기능을 수행할 수 있는 상태에 이르게 하는 복구의 한 종류다. 뜻 (1)은 변경을 시간 순서로 적은 기록을 써서 파일의 앞 판을 갱신해 어떤 상태로 다시 만드는 것이다.
91. checkpoint (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=checkpoint): 프로그램 상태, 상황, 결과를 검사하거나 기록하는 컴퓨터 프로그램 안의 지점이다.
92. restart (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=restart): 체크포인트에 기록한 상황과 결과를 써서, 실패 뒤에 컴퓨터 프로그램이 실행을 다시 이어 가게 하는 것이다.
93. crash (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=crash): 컴퓨터 시스템이나 구성 요소의 갑작스럽고 완전한 실패다.
94. restart point (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=restart%20point): 장애 뒤에 실행을 다시 시작할 수 있는 컴퓨터 프로그램 안의 지점이다. 동의어: rescue point.
95. 같은 날 orphan 검색은 orphan page(ISO/IEC/IEEE 23026:2023, 3.1.18, 다른 쪽에서 링크가 없는 웹 쪽)만 돌려주었고, in-doubt 검색은 결과가 없었다.
96. operation (2), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=operation): 프로그래밍에서, 컴퓨터 시스템이 수행할 수 있는 정해진 동작이다.
97. technique (1), ISO/IEC 25001:2014, 4.5(https://pascal.computer.org/sev_display/search.action?term=technique): 특정 활동을 해내는 데 필요한 방법과 기술(skill)이다.
98. practice (2), ISO/IEC 33202:2024, 3.20(https://pascal.computer.org/sev_display/search.action?term=practice): 특정 목적을 이루는 데 이바지하는, 활동을 일관되게 수행하는 방식이다.
99. control flow diagram (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=control%20flow%20diagram): 시스템이나 프로그램이 실행되는 동안 연산이 수행될 수 있는 모든 순서의 집합을 그린 도표다.
100. architectural style (2), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=architectural%20style): 구조적 성질과 의미적 성질을 함께 지녀 서로 관련된 시스템 부류를 특징지은 것이다. 파이프와 필터, 계층, 규칙 기반 시스템, 블랙보드가 그 예다.
101. release (4), IEEE 828-2012, 2.1(https://pascal.computer.org/sev_display/search.action?term=release): 더 넓은 공동체에 공식적으로 내놓은 소프트웨어 판이다.
102. server (1), ISO/IEC/IEEE 24765:2017(https://pascal.computer.org/sev_display/search.action?term=server): 클라이언트에 서비스를 제공하는 하드웨어 시스템이나 소프트웨어 프로그램이다.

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
- vault#224에서 정의 근거로 더 쓴 개념 노트: [[데이터 모델]], [[카디널리티(ER 모델)]], [[파생 속성]], [[연결 테이블]], [[정규형]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[API]], [[소프트웨어 테스트]], [[코드 리뷰]], [[안전(시스템)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[변수]], [[상수]], [[연산자]], [[강화학습]], [[인터프리터]], [[상속]], [[통합 개발 환경]], [[캡슐화]], [[추상화]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[데이터]], [[정보]], [[단언]], [[소스 코드]], [[진입점]], [[객체 합성]], [[초기화]], [[컴파일러]], [[컴파일]], [[소프트웨어 도구]], [[프로그래밍]], [[큐]], [[마스크(비트·문자 패턴)]], [[모니터링]], [[바이트(단위)]], [[유스케이스]], [[단위 테스트]], [[요구사항 분석]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[인수 기준]], [[사용자 인터페이스]], [[메타데이터]], [[실행 환경]], [[언어]], [[확률]], [[소프트웨어 공학]], [[자료구조]], [[자연어]], [[통사론]], [[순서도]], [[기술 표준]], [[사용자 경험]], [[컴퓨터 과학]], [[컴퓨터 네트워크]], [[정보 기술]], [[제품 관리]], [[페르소나]]
- vault#36 뼈대에서 정의 근거로 더 쓴 개념 노트: [[프로세스]], [[방법]], [[시스템]], [[속성]], [[척도]], [[함수(수학)]], [[알고리즘]], [[자료형]], [[상태]], [[조직]], [[명령]], [[식별자]], [[데이터 형식]], [[인터페이스]], [[서비스]], [[컴퓨터 프로그램]], [[소프트웨어 모듈]], [[데이터 항목]], [[파일]], [[문서]], [[표준]], [[프로그래밍 언어]], [[활동]]
- vault#239에서 정의 근거로 더 쓴 개념 노트: [[내결함성]], [[복구]], [[체크포인트]], [[재시작 지점]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[연산(프로그래밍)]], [[기법]], [[실무]], [[제어 흐름도]], [[아키텍처 스타일]], [[릴리스]], [[서버]]
