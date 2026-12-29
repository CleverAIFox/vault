---
type: source
created: 2026-12-29
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://systemd.io/TEMPORARY_DIRECTORIES/
creator: ["systemd"]
claim: systemd-tmpfiles는 기본으로 /tmp/와 /var/tmp/에서 정해진 기간 동안 바뀌지도 읽히지도 않은 파일을 지우므로, 오래 도는 프로그램은 잠금이나 열린 파일 기술자로 지울 대상에서 빠져야 한다.
checked: 2026-12-29
---
# 임시 폴더를 안전하게 쓰는 법(systemd)

> 한 줄 요약: /tmp/와 /var/tmp/는 모든 프로그램이 함께 쓰고 시간이 지나면 저절로 비워지는 곳이므로, 이름은 추측할 수 없게 짓고 지워지면 안 되는 파일은 잠그라는 systemd의 공식 안내다.

## 출처
- 저자·기관: systemd 프로젝트
- 판/날짜: systemd.io 「Using /tmp/ and /var/tmp/ Safely」는 쪽에 날짜가 없다(확인 필요). tmpfiles.d(5) 설명서는 systemd 263 판이다.
- 읽은 곳: https://systemd.io/TEMPORARY_DIRECTORIES/ (Common Namespace, Automatic Clean-Up, Disk Quota, Early Boot Considerations 절), https://www.freedesktop.org/software/systemd/man/latest/tmpfiles.d.html (Age 절, x·X 줄) (2026-12-29 읽음)
- 종류: 공식 문서. 더 좋은 자료: 원자료다(systemd-tmpfiles를 만든 프로젝트의 문서와 설명서).

## 핵심
1. /tmp/는 보통 tmpfs라 RAM·스왑에 있고 켤 때마다 비워진다. /var/tmp/는 보통 디스크에 있다. 다시 켠 뒤에도 남아야 할 데이터는 /tmp/에 두지 않는다. $TMPDIR가 있으면 그 경로를 쓴다(첫 절).
2. 두 폴더는 모든 지역 소프트웨어가 함께 쓰는 이름 공간이다. 추측할 수 있는 이름은 서비스 거부 취약점이 된다. mkstemp(), mkdtemp(), O_TMPFILE, memfd_create()를 쓴다(Common Namespace).
3. 서비스에 PrivateTmp=를 켜면 /tmp/와 /var/tmp/가 서비스 전용 하위 폴더로 바뀌고, 서비스가 끝나면 지워진다. 이것만 믿고 추측할 수 있는 이름을 쓰면 안 된다(Common Namespace).
4. systemd-tmpfiles는 기본으로 /tmp/와 /var/tmp/의 파일과 폴더에 「에이징」을 적용한다. 정해진 기간 동안 바뀌지도 읽히지도 않은 파일은 주기적으로 저절로 지워진다. 기본값은 /tmp/가 10일, /var/tmp가 30일이다(Automatic Clean-Up).
5. 이 자동 정리는 프로그램이 뜻밖에 멈추거나 만든 임시 파일을 치우지 않아도 디스크 사용량이 끝없이 늘지 않게 한다. 반대로, 다루던 임시 파일이 갑자기 지워질 것을 예상하지 못한 오래 도는 프로그램에는 문제가 된다(Automatic Clean-Up).
6. 피하는 법으로 열린 파일 기술자로만 다루기, memfd_create()나 O_TMPFILE, BSD 파일 잠금(flock()), 접근 시각 갱신, 일반 파일의 sticky 비트, /run/·$XDG_RUNTIME_DIR·/var/lib/ 같은 자기 폴더, tmpfiles.d의 x·X 줄로 빼기를 든다. 그 가운데 O_TMPFILE류(파일만 다룰 때)와 flock(파일과 폴더를 함께 다룰 때)을 가장 권한다(Automatic Clean-Up).
7. flock으로 잠긴 폴더와 그 아래 전부, 잠긴 파일은 에이징이 건너뛴다. 잠금은 기술자가 닫히면 풀리고 프로세스가 끝나면 모든 기술자가 닫히므로, 주인 프로그램이 살아 있는 동안은 지워지지 않고 죽으면 에이징 대상이 된다(Automatic Clean-Up).
8. 자동 정리에서 빠지는 길(자기 폴더, x·X 줄)을 고르면, 프로그램이 뜻밖에 죽었을 때를 포함해 만든 파일을 스스로 치워야 한다(Automatic Clean-Up).
9. 잘 쓴 프로그램은 이런 정리가 필요한 파일을 처음부터 만들지 않는다. 만든 직후 unlink()하고 기술자만 쥐는 것도 그 방법이다(Automatic Clean-Up).
10. /tmp/는 공간이 적으니 ENOSPC에 대비하고, 쓸모 있는 오류 글을 낸다(Disk Quota).
11. tmpfiles.d의 Age 칸: 파일이나 폴더가 「지금 − Age」보다 오래되면 지운다. 0이면 조건 없이 지우고, 비우거나 "-"면 자동 정리를 하지 않는다. 기본으로는 mtime, atime, ctime(폴더는 ctime 제외) 가운데 하나라도 기준보다 새로우면 지우지 않는다(Age 절).
12. 에이징은 지우려는 파일·폴더마다 배타 BSD 잠금을 건다. 이미 잠금이 걸려 있으면 그것과 그 아래 전부를 건너뛴다. Age를 0으로 둔 자리에 프로세스가 폴더를 만들고 곧바로 잠그면, 프로세스가 죽어도 잠금이 풀려 systemd-tmpfiles가 치우므로 정리가 보장된다(Age 절).
13. x 줄은 경로(와 그 내용)를 정리에서 빼고, X 줄은 폴더 자체만 뺀다(Type 절의 x, X).

## 어디에 쓸까
- vault#239 자료 노트(systemd의 임시 폴더 안내). 개념 [[에이징(systemd-tmpfiles)]]의 정의 근거.
- 실패 기록 「진행 기록을 비워지는 폴더(Caches)에 둠」: 비워지는 폴더에 둔 파일은 언제든 사라질 수 있다는 근거(리눅스의 경우).
