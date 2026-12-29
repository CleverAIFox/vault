---
type: source
created: 2026-12-29
area: ["configuration", "security"]
subject: ["ccs/software-and-its-engineering", "ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2606.31354
creator: ["Solal Rapaport", "Laurent Pautet", "Samuel Tardieu", "Stefano Zacchiroli", "Théo Zimmermann"]
claim: "공개 저장소 3억 2,840만 개를 분석한 결과 Git 태그는 실제로 자주 지워지거나 옮겨지며(1,017만 1,046건, 저장소 18만 8,713개), 태그 이름만으로 의존 대상을 고정하면 재현 빌드와 공급망 무결성이 깨질 수 있다."
checked: 2026-12-29
---
# Git 태그 변경의 대규모 실증 연구(Rapaport 외)

> 한 줄 요약: Git 태그는 바뀌지 않는다고 여겨지지만 실제로는 천만 건 넘게 지워지거나 옮겨졌고, 그 때문에 실제 패키지 빌드가 깨진 사례가 있다.

## 출처
- 저자·기관: Solal Rapaport, Laurent Pautet, Samuel Tardieu, Stefano Zacchiroli, Théo Zimmermann(LTCI, Télécom Paris, Institut Polytechnique de Paris)
- 판/날짜: arXiv:2606.31354v1 [cs.SE], 2026-06-30 제출. 원제 「Mutating the "Immutable": A Large-Scale Study of Git Tag Alterations」.
- 읽은 곳: https://arxiv.org/abs/2606.31354 (초록 쪽), https://arxiv.org/html/2606.31354v1 의 Abstract, 1장, 2장, 3장, 4장(RQ1~RQ4), 5장, 6장, 7장 Version-control system alteration, 8장 (2026-12-29 읽음). PDF는 받았으나 글자를 뽑을 도구가 없어 HTML판을 읽었다.
- 종류: 심사 전 원고로 적는다(arXiv). arXiv 쪽의 Journal reference와 본문 머리에 「ACM Conference on Reproducibility and Replicability(ACM REP '26), 2026-07-20~22, Delft」와 DOI 10.1145/3820002.3828585가 적혀 있으나, ACM 게재본은 읽지 않아 심사 통과본과 같은지 확인 필요. 본문의 Data availability 절은 익명화 제약을 말해 심사용 원고일 수 있다. 더 좋은 자료: ACM 게재본(확인 필요). Git 태그의 동작 자체는 [[Git 참조 설명서(Git)]]의 git-tag가 원자료다.

## 핵심
1. 연구는 Software Heritage의 2025-10-08 그래프 스냅숏을 썼다. 스냅숏이 둘 이상인 저장소 3억 2,840만 개(한 번만 수집된 7,440만 개는 뺐다)에서 Git이 아니거나 불완전한 것을 빼고, 태그가 하나라도 있는 4,550만 개를 골랐다. 2016-02-23 전의 변경은 아카이브의 알려진 결함(거짓 양성 5,500만 건) 때문에 뺐다(3.1).
2. 연이은 두 스냅숏을 견주어, 같은 태그 이름이 다른 대상을 가리키면 이동(move), 앞 스냅숏에 있던 태그가 뒤에 없으면 삭제(deletion)로 셌다(3.2).
3. 태그 변경은 1,017만 1,046건이고 저장소 18만 8,713개에 걸쳤다. 스냅숏이 둘 이상이고 태그가 있는 저장소의 0.41%다. 이 가운데 이동이 62만 6,008건, 삭제가 954만 5,038건(93.85%)이다. 변경이 있는 저장소당 평균 53.9건, 중앙값 3건이다(4.1, 4.2).
4. 이동 62만 6,008건 가운데 소스 트리 내용이 바뀐 것이 42만 6,595건(68.15%), 내용은 같고 커밋 메타데이터만 바뀐 것이 18만 8,974건(30.19%), 커밋과 내용이 같고 태그 층만 바뀐 것(경량↔주석 태그 전환, 같은 대상으로 지웠다 다시 만들기)이 1만 439건(1.67%)이다(Table 1, 4.2).
5. 태그 층만 바뀐 1만 439건 가운데 경량 태그에서 주석 태그로 바뀐 것이 7,555건(72.37%), 주석에서 경량으로 바뀐 것이 2,724건(26.09%), 지웠다 다시 만든 것이 160건(1.53%)이다(Table 2).
6. 변경 건수는 별 0~1개 저장소가 755만 5,751건(74.29%)으로 가장 많지만, 변경이 하나라도 있는 저장소의 비율은 인기가 높을수록 커진다: 별 0~1개 0.0248%, 2~10개 0.1447%, 11~100개 0.3732%, 101~500개 0.5576%, 501개 이상 0.7488%(4.3).
7. tj-actions/changed-files의 포크(zendesk/changed-files)에서 2025-03-14에 태그 346개가 한꺼번에 같은 악성 커밋으로 옮겨진 것이 관측됐다. 옮겨지기 전 340개는 적어도 148일 동안 그대로였다(4.4).
8. Nixpkgs와 견주니 태그를 바꾼 적 있는 저장소를 소스로 쓰는 패키지가 2,407개, 바뀐 태그를 직접 가리키는 경우가 32개였다. NixOS 캐시를 끄고 빌드하면 7개가 실패했다. 4개는 태그가 지워져 소스를 못 받았고, 3개는 받은 내용이 저장해 둔 해시와 달랐다(4.4).
9. 저자들은 태그 이름만으로는 재현성이 중요한 의존 대상의 고정점이 되지 못한다고 결론짓는다. 빌드 도구와 패키지 관리자는 태그 이름과 함께 그 태그가 가리킨 커밋이나 내용의 해시를 기록하고, 코드 호스팅 플랫폼은 태그 생성·이동·삭제의 감사 기록을 보여 주라고 권한다(Abstract, 5장 Implications for tools, platforms, and package ecosystems, 8장).
10. 저자들은 GitHub의 변경 불가 릴리스를 플랫폼 수준의 대응 예로 들면서, GitHub 릴리스에만 적용되고 Git 태그 일반에는 적용되지 않으며 저장소마다 켜야 하고, Git 프로토콜이 아닌 플랫폼에서 강제하므로 다른 포지에는 미치지 않는다는 한계를 적는다(5장).
11. 관측은 Software Heritage 스냅숏 사이에서 보이는 것뿐이라 변경 건수와 태그가 유지된 기간은 하한값으로 읽어야 하고, 변경의 의도(정상 정비, 릴리스 정정, 악의)는 가려내지 못한다(6장 Construct validity, Internal validity).

## 어디에 쓸까
- 릴리스 태그를 바꾸지 않는 규칙의 근거(aind·ptah 릴리스): 태그는 Git에서 바꿀 수 있고, 실제로 바뀌며, 바뀌면 재현 빌드와 공급망이 깨진다는 실증.
- 개념 [[릴리스]], [[커밋 해시]], [[의존성 관리]]에서 이을 수 있다.
