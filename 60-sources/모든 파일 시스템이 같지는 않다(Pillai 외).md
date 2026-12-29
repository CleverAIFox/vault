---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://www.usenix.org/system/files/conference/osdi14/osdi14-paper-pillai.pdf
creator: ["Thanumalayan Sankaranarayana Pillai", "Vijay Chidambaram", "Ramnatthan Alagappan", "Samer Al-Kiswany", "Andrea C. Arpaci-Dusseau", "Remzi H. Arpaci-Dusseau"]
claim: 널리 쓰는 응용 11개의 크래시 일관성 갱신 절차를 분석하니 파일 시스템의 특정 지속 성질에 기대는 크래시 취약점이 모두 60개 나왔다.
checked: 2026-12-29
---
# 모든 파일 시스템이 같지는 않다(Pillai 외)

> 한 줄 요약: 응용이 크래시 뒤에도 맞게 되살아나는지는 파일 시스템이 쓰기와 이름 바꾸기를 어떤 순서·단위로 내리느냐에 달려 있고, 유명한 응용에도 그런 취약점이 많음을 보인 논문이다.

## 출처
- 저자: T. S. Pillai, V. Chidambaram, R. Alagappan, S. Al-Kiswany, A. C. Arpaci-Dusseau, R. H. Arpaci-Dusseau(University of Wisconsin–Madison).
- 원제: All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications.
- 판/날짜: OSDI '14(11th USENIX Symposium on Operating Systems Design and Implementation), 2014-10-06~08, 433–448쪽.
- 읽은 곳: 위 URL의 USENIX 논문집 PDF. 초록, 1절, 그림 1, 4.3절 Vulnerabilities Found(2026-12-29 읽음).
- 종류: 심사 받은 학회 논문. 더 좋은 자료: 원논문이다(발행처 USENIX의 공개 PDF).

## 핵심
1. 응용은 상태를 남기려고 복잡한 갱신 절차를 쓰고, 그 절차가 맞는지는 밑의 파일 시스템의 미묘한 동작(지속 성질, persistence properties)에 크게 달려 있다. 지속 성질은 연산의 원자성과 연산의 순서 두 갈래다(초록, 1절).
2. 도구 BOB로 리눅스 파일 시스템 6개(ext2, ext3, ext4, reiserfs, btrfs, xfs)를 보니 지속 성질이 크게 달랐다. 예: 파일 A에 덧붙인 뒤 파일 B의 이름을 바꾸면, ext3 ordered 모드는 덧붙이기를 먼저 내리지만 같은 모드의 ext4는 특별한 옵션 없이는 그렇지 않다(1절).
3. Git(그림 1): 덧붙인 내용이 이름 바꾸기보다 먼저 디스크에 내려가지 않으면 그 저장소의 이후 커밋이 모두 실패한다. 이 절차가 취약한지는 같은 파일 시스템의 설정끼리도 다르다. ext3 ordered 모드 같은 흔한 설정은 순서대로 내려 개발자에게 잘못된 안심을 준다(1절, 그림 1).
4. 도구 ALICE로 응용 11개(LevelDB, GDBM, LMDB, SQLite, PostgreSQL, HSQLDB, Git, Mercurial, HDFS, ZooKeeper, VMWare Player)를 보니 취약점이 모두 60개였다. 데이터 손실이나 응용을 쓸 수 없게 되는 심각한 결과가 여럿이고, 대략 절반이 ext3, ext4, btrfs 같은 지금 파일 시스템에서 드러난다(초록, 1절).
5. 11개 가운데 7개는 시스템 호출 사이의 순서가 지켜지지 않으면 크래시에서 제대로 복구하지 못했다. 10개는 파일 시스템 갱신의 원자성을 기대했다(1절).
6. 60개의 결과: 조용한 실패 5, 지속성 손실 12, 응용에 접근할 수 없게 됨 25, 특정 데이터를 읽을 때 오류 17이다(4.3절 Summary).
7. 개발자가 조치한 취약점은 다섯이다. LevelDB-1.10의 하나는 고쳐졌고, LevelDB-1.15의 하나는 이 연구와 나란히 고쳐졌고, 셋(HDFS 하나, ZooKeeper 둘)은 검토 중이었다(4.3절). 「고친 다섯」이 아니라 「조치한 다섯」이다.
8. 조치한 다섯 가운데 셋은 파일을 만들고 fsync()한 뒤 부모 디렉터리에 fsync()를 하지 않은 것이다. 개발자들이 이것을 고치려 한 까닭은 리눅스 문서가 파일을 만든 뒤 fsync()를 하라고 분명히 권하기 때문이라고 저자들은 본다(4.3절).
9. 디렉터리에 fsync()를 할 수 있는 운영체제가 일부뿐이라는 점이 자주 언급되었고, HDFS와 ZooKeeper 개발자들은 Java로는 그런 fsync()가 쉽지 않다고 했다(4.3절).

## 어디에 쓸까
- vault#239 실패 기록과 aind#182(ADR-0022)의 「저장은 이름 바꾸기와 fsync 순서까지 맞춰야 끊겨도 맞다」는 근거.
- 이슈 댓글의 「고친 취약점 다섯 중 셋」은 원문대로 「개발자가 조치한 다섯 가운데 셋」으로 고쳐 쓴다(핵심 7, 8).
