---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["MPEG audio frame"]
en_label: "MPEG audio frame"
definition: "MPEG-1·MPEG-2 오디오(layer I·II·III)로 압축한 오디오를 나눈 작은 데이터 단위로, 프레임 머리말과 압축 오디오 데이터를 담는다."
scope_note: "MPEG 디코딩 소프트웨어는 오디오 스트림에 든 동기 신호(sync signal)로 오디오를 잡는다(ID3v2.3.0 3절). 프레임의 CRC는 선택 사항이다(RFC 3003 2절). layer III 프레임은 MPEG1에서 1,152샘플, MPEG2에서 576샘플을 나타내고, 프레임당 비트 수는 frame_size × bit_rate / sample_rate이며 패딩 비트가 서면 1바이트 커진다. 한 프레임의 데이터는 비트 저장소 때문에 앞 프레임들에 걸쳐 있을 수 있어(최대 4,088비트), 프레임 경계에서 자르면 그 프레임이 거의 언제나 깨진다(LAME 기술 FAQ 4·5번)."
no_broader: "정의의 상위어 「데이터 단위」(RFC 3003의 data frame)는 [[데이터]]의 제목이나 별명이 아니고, 00-hierarchy도 프레임·데이터 단위를 데이터에 모으지 않는다. 억지로 잇지 않는다."
related: ["[[MP3]]"]
derives_from: ["[[MPEG 오디오 미디어 타입(RFC 3003)]]"]
---
# MPEG 오디오 프레임

> 한 줄 요약: mp3 소리를 담는 작은 칸 하나다. 칸마다 머리말이 있다.

## 정의
- MPEG-1·MPEG-2 오디오(layer I·II·III)로 압축한 오디오를 나눈 작은 데이터 단위로, 프레임 머리말과 압축 오디오 데이터를 담는다. [[MPEG 오디오 미디어 타입(RFC 3003)]]의 「1. MPEG audio」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc3003.html#section-1).

## 관계
- 상위 없음: 정의의 상위어 「데이터 단위」(RFC 3003의 data frame)는 [[데이터]]의 제목이나 별명이 아니고, 00-hierarchy도 프레임·데이터 단위를 데이터에 모으지 않는다. 억지로 잇지 않는다.
- 관련: [[MP3]]. 자료: RFC 3003 1절: 「The compressed audio is split into several small data frames」.
- 하위(부분): [[VBR 태그(LAME)]]. 자료: LAME USAGE -t: 「This tag is embedded by default in the frame 0 of the MP3 file.」 LAME VbrTag.c 243줄 주석: 「Xing VBR pretends to be a 48kbs layer III frame」.

## 헷갈리는 것·비교
- MPEG 디코딩 소프트웨어는 오디오 스트림에 든 동기 신호(sync signal)로 오디오를 잡는다(ID3v2.3.0 3절). 프레임의 CRC는 선택 사항이다(RFC 3003 2절). layer III 프레임은 MPEG1에서 1,152샘플, MPEG2에서 576샘플을 나타내고, 프레임당 비트 수는 frame_size × bit_rate / sample_rate이며 패딩 비트가 서면 1바이트 커진다. 한 프레임의 데이터는 비트 저장소 때문에 앞 프레임들에 걸쳐 있을 수 있어(최대 4,088비트), 프레임 경계에서 자르면 그 프레임이 거의 언제나 깨진다(LAME 기술 FAQ 4·5번).
- [[ID3v2 태그]]의 「프레임」은 태그 안의 정보 블록(TIT2 등)으로 소리 프레임과 다르다. Apple Core Audio의 「프레임」은 같은 순간의 샘플 묶음이고, [[FLAC]]의 프레임은 FLAC 블록을 인코딩한 단위다.
