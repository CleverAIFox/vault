---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/software-and-its-engineering", "ccs/applied-computing"]
tags: []
en_label: "FFmpeg"
definition: "미디어를 디코딩, 인코딩, 트랜스코딩, 먹스, 디먹스, 스트리밍, 필터, 재생하는 멀티미디어 프레임워크로, 응용 프로그램이 쓰는 라이브러리(libavcodec, libavformat 등)와 사용자가 쓰는 도구(ffmpeg, ffplay, ffprobe)로 이루어진다."
scope_note: "FFmpeg 스스로의 소개(about)다. ffmpeg 도구는 디먹서, 디코더, 필터그래프, 인코더, 먹서로 트랜스코딩 파이프라인을 짓는다. ptah는 FFmpeg 6.1.1과 9.1로 시험했다(CleverAIFox/ptah#72)."
no_broader: "정의의 상위어 「멀티미디어 프레임워크」에 맞는 노트가 없다. [[소프트웨어 프레임워크]]는 클래스 집합으로 정의되어 뜻이 달라 잇지 않는다."
related: ["[[LAME]]", "[[트랜스코딩(FFmpeg)]]"]
derives_from: ["[[FFmpeg 문서(FFmpeg)]]"]
---
# FFmpeg

> 한 줄 요약: 소리와 영상을 풀고, 만들고, 바꾸는 공개 도구 모음이다.

## 정의
- 미디어를 디코딩, 인코딩, 트랜스코딩, 먹스, 디먹스, 스트리밍, 필터, 재생하는 멀티미디어 프레임워크로, 응용 프로그램이 쓰는 라이브러리(libavcodec, libavformat 등)와 사용자가 쓰는 도구(ffmpeg, ffplay, ffprobe)로 이루어진다. [[FFmpeg 문서(FFmpeg)]]의 「About FFmpeg」 항목을 우리말로 옮겼다(https://ffmpeg.org/about.html).

## 관계
- 상위 없음: 정의의 상위어 「멀티미디어 프레임워크」에 맞는 노트가 없다. [[소프트웨어 프레임워크]]는 클래스 집합으로 정의되어 뜻이 달라 잇지 않는다.
- 관련: [[LAME]]. 자료: ffmpeg-codecs 8.9절: 「LAME (Lame Ain’t an MP3 Encoder) MP3 encoder wrapper.」
- 관련: [[트랜스코딩(FFmpeg)]]. 자료: about: 「able to decode, encode, transcode …」.
- 하위(부분): [[libavcodec]]. 자료: FFmpeg about: 「It contains libavcodec, libavutil, libavformat, …」.
- 하위(부분): [[libavformat]]. 자료: FFmpeg about: 「It contains libavcodec, libavutil, libavformat, …」.

## 헷갈리는 것·비교
- FFmpeg 스스로의 소개(about)다. ffmpeg 도구는 디먹서, 디코더, 필터그래프, 인코더, 먹서로 트랜스코딩 파이프라인을 짓는다. ptah는 FFmpeg 6.1.1과 9.1로 시험했다(CleverAIFox/ptah#72).
- FFmpeg가 말하는 「framework」는 라이브러리와 도구의 묶음이고, [[소프트웨어 프레임워크]](클래스 집합)와 뜻이 다르다.
