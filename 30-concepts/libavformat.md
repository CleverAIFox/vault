---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "libavformat"
definition: "오디오·비디오·자막 스트림을 먹스·디먹스하는 일반 프레임워크를 주고, 멀티미디어 컨테이너 형식의 먹서와 디먹서 여럿을 담는 FFmpeg의 라이브러리다."
scope_note: "mp3 먹서는 ID3v2 머리말(기본 켬), Xing/LAME 프레임(기본 켬, write_xing), ID3v1(기본 끔)을 쓴다(ffmpeg-formats 4.67절). mp3 디먹서는 Xing/Info 머리말의 LAME 태그에 담긴 인코더 지연을 이름표가 LAME, Lavf, Lavc로 시작할 때만 쓴다(mp3dec.c 307~322줄)."
broader_partitive: ["[[FFmpeg]]"]
related: ["[[VBR 태그(LAME)]]"]
derives_from: ["[[FFmpeg 문서(FFmpeg)]]"]
---
# libavformat

> 한 줄 요약: FFmpeg에서 파일 형식(먹스·디먹스)을 맡는 라이브러리다. mp3의 태그와 Xing 프레임도 여기서 쓰고 읽는다.

## 정의
- 오디오·비디오·자막 스트림을 먹스·디먹스하는 일반 프레임워크를 주고, 멀티미디어 컨테이너 형식의 먹서와 디먹서 여럿을 담는 FFmpeg의 라이브러리다. [[FFmpeg 문서(FFmpeg)]]의 「Libavformat Documentation 1 Description」 항목을 우리말로 옮겼다(https://ffmpeg.org/libavformat.html).

## 헷갈리는 것·비교
- mp3 먹서는 ID3v2 머리말(기본 켬), Xing/LAME 프레임(기본 켬, write_xing), ID3v1(기본 끔)을 쓴다(ffmpeg-formats 4.67절). mp3 디먹서는 Xing/Info 머리말의 LAME 태그에 담긴 인코더 지연을 이름표가 LAME, Lavf, Lavc로 시작할 때만 쓴다(mp3dec.c 307~322줄).
- [[libavcodec]]은 소리 자체를 인코딩·디코딩한다.

## 관계
- 상위(부분): [[FFmpeg]]. 자료: FFmpeg about: 「It contains libavcodec, libavutil, libavformat, …」.
- 관련: [[VBR 태그(LAME)]]. 자료: ffmpeg-formats 4.67절: mp3 먹서가 「A Xing/LAME frame right after the ID3v2 header」를 쓴다. LAME이 0번 프레임에 넣는 VBR 태그와 같은 자리다.
