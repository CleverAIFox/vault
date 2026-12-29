---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["Free Lossless Audio Codec", "flac"]
en_label: "FLAC"
definition: "디지털 오디오 신호를 저장하는 데 드는 컴퓨터 저장 공간을 정보를 잃지 않고 줄이도록 설계한 오디오 형식이다."
scope_note: "IETF RFC 9639(2024)가 정한다. 1~8채널, 1~1,048,575Hz, 4~32비트 PCM을 담고, PCM이 아닌 오디오에는 맞지 않는다. 비트스트림은 fLaC 표지, streaminfo(전체 샘플 수, 풀린 오디오의 MD5), 다른 메타데이터 블록, 오디오 프레임 순서다. 스펙과 참조 구현이 공개되어 있다."
related: ["[[코덱]]", "[[무손실 압축]]"]
broader_generic: ["[[데이터 형식]]"]
derives_from: ["[[FLAC 형식(RFC 9639)]]"]
---
# FLAC

> 한 줄 요약: 풀면 원래와 똑같은 소리가 돌아오는 공개 오디오 압축 형식이다.

## 정의
- 디지털 오디오 신호를 저장하는 데 드는 컴퓨터 저장 공간을 정보를 잃지 않고 줄이도록 설계한 오디오 형식이다. [[FLAC 형식(RFC 9639)]]의 「Abstract」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc9639.html).

## 헷갈리는 것·비교
- IETF RFC 9639(2024)가 정한다. 1~8채널, 1~1,048,575Hz, 4~32비트 PCM을 담고, PCM이 아닌 오디오에는 맞지 않는다. 비트스트림은 fLaC 표지, streaminfo(전체 샘플 수, 풀린 오디오의 MD5), 다른 메타데이터 블록, 오디오 프레임 순서다. 스펙과 참조 구현이 공개되어 있다.
- FLAC의 「프레임」은 FLAC 블록을 인코딩한 단위로 [[MPEG 오디오 프레임]]과 다르다. 이름에 codec이 들지만 RFC는 형식(format)을 정의한다([[코덱]] 참고).

## 관계
- 관련: [[코덱]]. 자료: RFC 9639의 이름이 「Free Lossless Audio Codec (FLAC)」이다.
- 상위(종류): [[데이터 형식]]. 정의 견줌: 정의의 상위어가 「형식」이고, 데이터 형식의 alt_labels에 「형식」이 있다(00-hierarchy: 정의의 상위어가 「형식」이면 데이터 형식).
- 관련: [[무손실 압축]]. 자료: RFC 9639 1절: 「FLAC is able to achieve lossless compression」.
