---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "libavcodec"
definition: "일반적인 인코딩·디코딩 프레임워크를 주고, 오디오·비디오·자막 스트림의 디코더와 인코더 여럿과 비트스트림 필터 몇을 담는 FFmpeg의 라이브러리다."
scope_note: "ffmpeg-codecs 문서가 libavcodec이 주는 코덱(디코더와 인코더)을 적는다. 코덱 공통 선택 사항 b(비트 전송률, 기본 200K)가 여기 속한다."
broader_partitive: ["[[FFmpeg]]"]
related: ["[[코덱]]"]
derives_from: ["[[FFmpeg 문서(FFmpeg)]]"]
---
# libavcodec

> 한 줄 요약: FFmpeg에서 코덱(인코더와 디코더)을 맡는 라이브러리다.

## 정의
- 일반적인 인코딩·디코딩 프레임워크를 주고, 오디오·비디오·자막 스트림의 디코더와 인코더 여럿과 비트스트림 필터 몇을 담는 FFmpeg의 라이브러리다. [[FFmpeg 문서(FFmpeg)]]의 「Libavcodec Documentation 1 Description」 항목을 우리말로 옮겼다(https://ffmpeg.org/libavcodec.html).

## 헷갈리는 것·비교
- ffmpeg-codecs 문서가 libavcodec이 주는 코덱(디코더와 인코더)을 적는다. 코덱 공통 선택 사항 b(비트 전송률, 기본 200K)가 여기 속한다.
- [[libavformat]]은 먹스·디먹스(컨테이너)를 맡는다. 같은 mp3라도 소리 압축은 libavcodec, 파일에 태그와 Xing 프레임을 쓰는 것은 libavformat의 mp3 먹서다.

## 관계
- 상위(부분): [[FFmpeg]]. 자료: FFmpeg about: 「It contains libavcodec, libavutil, libavformat, …」.
- 관련: [[코덱]]. 자료: ffmpeg-codecs 1절: 「the codecs (decoders and encoders) provided by the libavcodec library」.
