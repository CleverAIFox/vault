---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/software-and-its-engineering", "ccs/applied-computing"]
tags: []
alt_labels: ["LAME Ain't an MP3 Encoder", "LAME MP3 인코더"]
en_label: "LAME"
definition: "The LAME Project가 LGPL로 배포하는 MPEG Audio Layer III(MP3) 인코더로, MP3 인코딩 라이브러리(libmp3lame)와 명령줄 프런트엔드로 이루어진다."
scope_note: "최신 배포는 4.1(2026-12-09)이다. CBR, ABR, VBR을 지원하고 기본으로 LAME 태그를 쓴다(LAME USAGE -T). libmpg123으로 mp3를 디코딩할 수도 있다(--decode). FFmpeg의 libmp3lame 인코더는 LAME을 감싼 것이다(ffmpeg-codecs 8.9절)."
no_broader: "정의의 상위어 「인코더」(인코딩 라이브러리와 명령줄 프런트엔드)를 다룬 개념 노트가 없다. ITU-T G.701의 encoder는 PCM의 장치라 뜻이 달라 새로 두지 않았다."
related: ["[[VBR 태그(LAME)]]", "[[인코더 패딩(LAME)]]", "[[MP3]]", "[[FFmpeg]]", "[[코덱]]"]
derives_from: ["[[LAME 문서(LAME)]]"]
---
# LAME

> 한 줄 요약: 가장 널리 쓰이는 공개 mp3 인코더다. FFmpeg도 이것을 불러 mp3를 만든다.

## 정의
- The LAME Project가 LGPL로 배포하는 MPEG Audio Layer III(MP3) 인코더로, MP3 인코딩 라이브러리(libmp3lame)와 명령줄 프런트엔드로 이루어진다. [[LAME 문서(LAME)]]의 「첫 쪽 「The LAME Project」 / API 첫 쪽」 항목을 우리말로 옮겼다(https://lame.sourceforge.io/).

## 관계
- 상위 없음: 정의의 상위어 「인코더」(인코딩 라이브러리와 명령줄 프런트엔드)를 다룬 개념 노트가 없다. ITU-T G.701의 encoder는 PCM의 장치라 뜻이 달라 새로 두지 않았다.
- 관련: [[VBR 태그(LAME)]]. 자료: LAME USAGE -t가 LAME이 기본으로 이 태그를 쓴다고 적는다.
- 관련: [[인코더 패딩(LAME)]]. 자료: LAME 기술 FAQ 1번: 「Because LAME (and all other MDCT based encoders) add padding to the beginning and end of each song.」
- 관련: [[MP3]]. 자료: 「LAME is a high quality MPEG Audio Layer III (MP3) encoder」(LAME 첫 쪽).
- 관련: [[FFmpeg]]. 자료: ffmpeg-codecs 8.9절: 「LAME (Lame Ain’t an MP3 Encoder) MP3 encoder wrapper.」
- 관련: [[코덱]]. 자료: LAME API 첫 쪽: 「an MP3 encoding library」. LAME USAGE --decode는 libmpg123으로 mp3를 디코딩한다. 코덱은 인코더와 디코더의 조합이다(G.701 8032).

## 헷갈리는 것·비교
- 최신 배포는 4.1(2026-12-09)이다. CBR, ABR, VBR을 지원하고 기본으로 LAME 태그를 쓴다(LAME USAGE -T). libmpg123으로 mp3를 디코딩할 수도 있다(--decode). FFmpeg의 libmp3lame 인코더는 LAME을 감싼 것이다(ffmpeg-codecs 8.9절).
- FFmpeg가 libmp3lame으로 만든 mp3의 LAME 태그 이름표는 「Lavf」나 「Lavc」로 시작할 수 있고(FFmpeg mp3enc.c), LAME 명령줄이 만든 것은 「LAME」으로 시작한다. ptah#72가 이를 LAME으로 통일했다.
