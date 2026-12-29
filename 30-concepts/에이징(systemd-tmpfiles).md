---
type: concept
created: 2026-12-29
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["ageing", "aging(systemd)", "시간 기준 정리"]
en_label: "ageing"
definition: "systemd-tmpfiles가 /tmp/와 /var/tmp/ 같은 폴더에서, 정해진 기간 동안 바뀌지도 읽히지도 않은 파일을 주기적으로 저절로 지우는 일이다."
scope_note: "기본 기간은 /tmp/ 10일, /var/tmp 30일이다. 프로그램이 뜻밖에 멈춰 임시 파일을 치우지 않아도 디스크가 끝없이 차지 않게 한다. BSD 잠금(flock)이 걸린 파일·폴더와 그 아래는 건너뛰므로, 주인 프로그램이 살아 있는 동안은 지워지지 않고 죽으면 지워진다. 기간은 tmpfiles.d의 Age 칸으로 정한다."
related: ["[[유예 기간(Git)]]"]
broader_generic: ["[[프로세스]]"]
derives_from: ["[[임시 폴더를 안전하게 쓰는 법(systemd)]]"]
---
# 에이징(systemd-tmpfiles)

> 한 줄 요약: 임시 폴더에서 오래 안 쓴 파일을 시스템이 때마다 저절로 지우는 일. 기본은 /tmp/ 10일, /var/tmp 30일.

## 정의
- systemd-tmpfiles가 /tmp/와 /var/tmp/ 같은 폴더에서, 정해진 기간 동안 바뀌지도 읽히지도 않은 파일을 주기적으로 저절로 지우는 일이다. [[임시 폴더를 안전하게 쓰는 법(systemd)]]의 「Automatic Clean-Up」 항목을 우리말로 옮겼다(https://systemd.io/TEMPORARY_DIRECTORIES/#automatic-clean-up).

## 헷갈리는 것·비교
- 기본 기간은 /tmp/ 10일, /var/tmp 30일이다. 프로그램이 뜻밖에 멈춰 임시 파일을 치우지 않아도 디스크가 끝없이 차지 않게 한다. BSD 잠금(flock)이 걸린 파일·폴더와 그 아래는 건너뛰므로, 주인 프로그램이 살아 있는 동안은 지워지지 않고 죽으면 지워진다. 기간은 tmpfiles.d의 Age 칸으로 정한다.
- [[유예 기간(Git)]]은 도달할 수 없는(unreachable) 객체를 지우기 전에 두는 기간이다. 에이징은 도달 여부를 보지 않고 시각을 보며, BSD 잠금이 걸린 파일·폴더와 sticky 비트가 걸린 일반 파일은 건너뛴다.

## 관계
- 관련: [[유예 기간(Git)]]. 정의 견줌: 두 정의 모두 정해진 기간보다 오래된 것만 지운다(Git: --prune date, systemd: within a specific time frame). 종류 관계는 아니다.
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…지우는 일이다」로 끝난다(뼈대: 「~하는 일·과정」은 프로세스).
