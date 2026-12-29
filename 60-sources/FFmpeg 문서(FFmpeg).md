---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/information-systems, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://ffmpeg.org/ffmpeg.html
creator: ["The FFmpeg developers"]
claim: FFmpeg 공식 문서는 트랜스코딩을 스트림을 디코딩한 뒤 다시 인코딩하는 과정으로 정의하고, 인코딩은 대개 손실이 있어 품질을 떨어뜨리므로 필요할 때만 트랜스코딩하고 그 밖에는 스트림 복사를 하라고 적으며, mp3 먹서는 기본으로 ID3v2 머리말 뒤에 오디오 길이와 인코더 지연을 담은 Xing/LAME 프레임을 쓴다고 적는다.
checked: 2026-12-29
---
# FFmpeg 문서(FFmpeg)

> 한 줄 요약: ffmpeg.org의 공식 설명서다. 트랜스코딩·스트림 복사의 뜻, libavcodec·libavformat의 역할, mp3 먹서와 libmp3lame 인코더의 선택 사항을 적는다.

## 출처
- 저자·기관: The FFmpeg developers.
- 판/날짜: 쪽에 판이 적혀 있지 않다(확인 필요). 서버가 알린 마지막 수정은 ffmpeg.html 2026-12-28, ffmpeg-formats.html 2026-12-28이다.
- 읽은 곳(2026-12-29 읽음):
  - https://ffmpeg.org/about.html
  - https://ffmpeg.org/ffmpeg.html 의 「3 Detailed description」, 「3.1 Streamcopy」, 「3.2 Transcoding」
  - https://ffmpeg.org/libavcodec.html 「1 Description」, https://ffmpeg.org/libavformat.html 「1 Description」
  - https://ffmpeg.org/ffmpeg-codecs.html 「1 Description」, 「2 Codec Options」의 b, 「8.9 libmp3lame」
  - https://ffmpeg.org/ffmpeg-formats.html 「4.67 mp3」
- 종류: 공식 문서(제품 설명서). FFmpeg가 어떻게 동작하는지의 근거로만 쓴다. 더 좋은 자료: 트랜스코딩에서 품질이 떨어진다는 일반 주장은 표준 쪽 자료로 [[디지털 전송·PCM 용어(ITU-T G.701)]]의 탠덤 인코딩 항목을 함께 본다. mp3 자체의 표준(ISO/IEC 11172-3)은 유료라 못 찾음.

## 핵심
1. FFmpeg는 사람과 기계가 만든 거의 모든 것을 디코딩, 인코딩, 트랜스코딩, 먹스, 디먹스, 스트리밍, 필터, 재생할 수 있는 멀티미디어 프레임워크라고 스스로 소개한다. libavcodec, libavutil, libavformat, libavfilter, libavdevice, libswscale, libswresample 라이브러리와 ffmpeg, ffplay, ffprobe 도구를 담는다(about).
2. ffmpeg는 디먹서, 디코더, 필터그래프, 인코더, 먹서로 트랜스코딩 파이프라인을 짓는다(3절).
3. 디코더는 인코딩된(압축된) 패킷을 받아 날 프레임(비디오는 픽셀 배열, 오디오는 PCM)으로 디코딩한다(3절).
4. 인코더는 날 오디오·비디오·자막 프레임을 받아 인코딩된 패킷으로 인코딩한다. 인코딩(압축) 과정은 대개 손실이 있다. 출력을 작게 하려고 스트림 품질을 떨어뜨린다. 무손실 인코더도 있지만 출력이 훨씬 커진다(3절).
5. 스트림 복사는 입력 기본 스트림의 패킷을 디코딩·필터·인코딩 없이 복사한다. 디코딩과 인코딩이 없으므로 매우 빠르고 품질 손실이 없다(3.1절).
6. 트랜스코딩은 스트림을 디코딩한 뒤 다시 인코딩하는 과정이다. 인코딩은 계산이 많이 들고 대부분 스트림 품질을 떨어뜨리므로(즉 손실이 있으므로), 필요할 때만 트랜스코딩하고 그 밖에는 스트림 복사를 하라고 적는다. -c copy를 주지 않으면 ffmpeg는 모든 스트림을 트랜스코딩한다(3.2절).
7. libavcodec은 일반적인 인코딩·디코딩 프레임워크를 주며, 오디오·비디오·자막 스트림의 디코더와 인코더 여럿과 비트스트림 필터 몇을 담는다(libavcodec 1절). ffmpeg-codecs 문서는 「코덱(디코더와 인코더)」이라고 적는다.
8. libavformat은 오디오·비디오·자막 스트림을 먹스·디먹스하는 일반 프레임워크를 주며, 멀티미디어 컨테이너 형식의 먹서와 디먹서 여럿을 담는다(libavformat 1절).
9. 코덱 공통 선택 사항 b는 비트 전송률을 bits/s로 정한다. 기본값은 200K다(ffmpeg-codecs 2절).
10. libmp3lame은 LAME MP3 인코더를 감싼 것이다. b는 CBR이나 ABR의 비트 전송률(bits/s), q는 VBR의 품질(LAME의 -V)이다(ffmpeg-codecs 8.9절).
11. mp3 먹서는 날 MP3 스트림을 쓰며, 선택해서 다음을 붙인다(ffmpeg-formats 4.67절).
    - 맨 앞의 ID3v2 메타데이터 머리말(기본으로 켬). 2.3과 2.4판을 쓰고 id3v2_version(3 또는 4)으로 고른다. 0이면 ID3v2를 쓰지 않는다.
    - ID3v2 머리말 바로 뒤의 Xing/LAME 프레임(기본으로 켬). 출력이 탐색 가능할 때만 쓴다. write_xing으로 끌 수 있다. 이 프레임은 오디오 길이나 인코더 지연처럼 디코더에 쓸모 있는 여러 정보를 담는다.
    - 파일 끝의 옛 ID3v1 태그(기본으로 끔). write_id3v1으로 켤 수 있으나 권하지 않는다.
    - 「깨끗한」 MP3의 예: `ffmpeg -i input.wav -write_xing 0 -id3v2_version 0 out.mp3`.

## 어디에 쓸까
- vault#248의 [[트랜스코딩(FFmpeg)]], [[FFmpeg]], [[libavcodec]], [[libavformat]] 노트의 근거. [[코덱]], [[VBR 태그(LAME)]] 노트의 범위에 적은 FFmpeg 동작의 근거.
- 판단 기준 「손실 파일은 다시 인코딩하지 않는다」의 근거(6번).
- ptah ADR-0014: 이름표만 바꾸고 다시 인코딩하지 않는다는 결정은 6번의 스트림 복사와 같은 쪽이다.
