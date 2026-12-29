---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["MPEG Audio Layer III", "layer III", "mp3"]
en_label: "MP3"
definition: "MPEG-1(ISO/IEC 11172-3)과 MPEG-2(ISO/IEC 13818-3) 표준이 layer III로 정한, 품질 손실이 적게 오디오를 압축하는 방법이다. 압축한 오디오는 프레임 머리말과 압축 오디오 데이터를 담은 작은 프레임들로 나뉜다."
scope_note: "RFC 3003은 layer I·II·III을 함께 말하며, 이 노트는 그 가운데 layer III만 다룬다. MP3가 MPEG Audio Layer III라는 이름은 LAME 첫 쪽(「MPEG Audio Layer III (MP3) encoder」)에서 가져왔다. 표준 본문(ISO/IEC 11172-3, 13818-3)은 유료라 읽지 못했다. MPEG 오디오는 파일 형식이 아니라 오디오 스트림을 전송하는 형식으로 설계되었고, 메타데이터는 ID3(끝 128바이트)나 ID3v2(앞의 길이가 바뀌는 블록)로 이어 붙인다(RFC 3003). 미디어 타입은 audio/mpeg, 확장자는 .mp1, .mp2, .mp3다. MPEG1 layer III 프레임은 1,152샘플, MPEG2는 576샘플이다(LAME 기술 FAQ 5번)."
broader_generic: ["[[방법]]"]
related: ["[[손실 압축]]", "[[미디어 타입]]", "[[MPEG 오디오 프레임]]", "[[ID3v2 태그]]", "[[인코더 패딩(LAME)]]", "[[LAME]]"]
derives_from: ["[[MPEG 오디오 미디어 타입(RFC 3003)]]"]
---
# MP3

> 한 줄 요약: MPEG 오디오의 layer III 압축이다. 흔히 .mp3 파일이라 부른다.

## 정의
- MPEG-1(ISO/IEC 11172-3)과 MPEG-2(ISO/IEC 13818-3) 표준이 layer III로 정한, 품질 손실이 적게 오디오를 압축하는 방법이다. 압축한 오디오는 프레임 머리말과 압축 오디오 데이터를 담은 작은 프레임들로 나뉜다. [[MPEG 오디오 미디어 타입(RFC 3003)]]의 「1. MPEG audio」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc3003.html#section-1).

## 헷갈리는 것·비교
- RFC 3003은 layer I·II·III을 함께 말하며, 이 노트는 그 가운데 layer III만 다룬다. MP3가 MPEG Audio Layer III라는 이름은 LAME 첫 쪽(「MPEG Audio Layer III (MP3) encoder」)에서 가져왔다. 표준 본문(ISO/IEC 11172-3, 13818-3)은 유료라 읽지 못했다. MPEG 오디오는 파일 형식이 아니라 오디오 스트림을 전송하는 형식으로 설계되었고, 메타데이터는 ID3(끝 128바이트)나 ID3v2(앞의 길이가 바뀌는 블록)로 이어 붙인다(RFC 3003). 미디어 타입은 audio/mpeg, 확장자는 .mp1, .mp2, .mp3다. MPEG1 layer III 프레임은 1,152샘플, MPEG2는 576샘플이다(LAME 기술 FAQ 5번).
- mp3 파일에는 스트림 앞에 [[ID3v2 태그]]가 붙을 수 있고(RFC 3003), LAME은 기본으로 0번 프레임에 [[VBR 태그(LAME)]]를 넣으며(LAME USAGE), 소리는 [[MPEG 오디오 프레임]]에 담긴다. 태그는 MP3 표준의 부분이 아니라 따로 정한 것이다.

## 관계
- 상위(종류): [[방법]]. 자료: RFC 3003 1절: 「is a popular method of compressing audio with a low quality loss」.
- 관련: [[손실 압축]]. 자료: LAME USAGE --mp3input: 「Since MP3 is a lossy format, this is not recommended in general.」
- 관련: [[미디어 타입]]. 자료: RFC 3003 초록: 「define the media type audio/mpeg to refer to this kind of contents」.
- 관련: [[MPEG 오디오 프레임]]. 자료: RFC 3003 1절: 「The compressed audio is split into several small data frames」.
- 관련: [[ID3v2 태그]]. 자료: RFC 3003 1절: 「ID3v2 [ID3V2] prepends a data block of variable size to the stream」.
- 관련: [[인코더 패딩(LAME)]]. 자료: LAME 기술 FAQ 1번이 디코딩한 MP3가 원래 .wav보다 긴 까닭으로 든다.
- 관련: [[LAME]]. 자료: 「LAME is a high quality MPEG Audio Layer III (MP3) encoder」(LAME 첫 쪽).
