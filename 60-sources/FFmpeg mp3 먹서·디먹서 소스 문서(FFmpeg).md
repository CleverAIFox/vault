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
url: https://ffmpeg.org/doxygen/trunk/mp3dec_8c_source.html
creator: ["The FFmpeg developers"]
claim: FFmpeg의 mp3 디먹서는 Xing/Info 머리말의 9바이트 인코더 이름표가 LAME, Lavf, Lavc로 시작할 때만 그 안의 인코더 지연과 패딩을 읽어 앞뒤 샘플을 버리며, 머리말 끝의 CRC는 다항식 0xA001(반사) CRC-16으로 맞춰 본다.
checked: 2026-12-29
---
# FFmpeg mp3 먹서·디먹서 소스 문서(FFmpeg)

> 한 줄 요약: ffmpeg.org가 펴낸 libavformat의 mp3 디먹서(mp3dec.c)와 먹서(mp3enc.c) 소스 문서(Doxygen, trunk)다. Xing/Info 머리말을 어떻게 읽고 쓰는지가 코드로 적혀 있다.

## 출처
- 저자·기관: The FFmpeg developers. ffmpeg.org의 Doxygen 문서.
- 판/날짜: trunk(개발 줄기). 쪽 끝에 「Generated on Mon Dec 28 2026 19:21:40 for FFmpeg」라고 적혀 있다. 사용자의 FFmpeg 6.1.1과 ptah 세션의 9.1에서 같은 코드인지는 확인 필요.
- 읽은 곳(2026-12-29 읽음):
  - https://ffmpeg.org/doxygen/trunk/mp3dec_8c_source.html 의 mp3_parse_info_tag(소스 195~348줄), 인코더 지연을 쓰는 곳(427~428줄, 477줄, 496줄)
  - https://ffmpeg.org/doxygen/trunk/mp3enc_8c_source.html 의 mp3_write_xing(150~291줄), 지연과 패딩·CRC를 고쳐 쓰는 곳(393줄, 524~542줄)
  - https://ffmpeg.org/doxygen/trunk/mpegaudio_8h_source.html 46줄
- 종류: 공식 문서(제품 소스 문서). FFmpeg가 실제로 어떻게 동작하는지의 근거로만 쓴다. Xing/Info 머리말 자체의 규격 문서가 아니다. 더 좋은 자료: Xing/Info·LAME 머리말의 공식 규격 문서를 FFmpeg와 LAME 공식 쪽에서 찾았으나 못 찾음([[LAME VbrTag 소스 문서(LAME)]] 참고).

## 핵심
1. 디먹서는 첫 프레임에서 MPEG 판과 채널 수에 따른 자리(17, 32, 9바이트 등, xing_offtbl)를 건너뛴 뒤 4바이트가 「Xing」인지 「Info」인지 본다. 「Info」면 CBR로 본다. 둘 다 아니면 머리말이 없는 것으로 본다(211~221줄).
2. 플래그에 따라 프레임 수, 파일 크기, 100칸 TOC, VBR 품질을 읽고, 이어 9바이트 인코더 짧은 판 문자열을 읽는다(223~269줄).
3. 인코더 지연(24비트, 앞 12비트가 앞 패딩, 뒤 12비트가 끝 패딩)은 인코더 문자열의 첫 4바이트가 「LAME」, 「Lavf」, 「Lavc」 가운데 하나일 때만 쓴다. 그때 앞에서 버릴 샘플 수를 앞 패딩 + MP3_DECODER_DELAY로, 끝에서 버릴 자리를 프레임 수와 끝 패딩으로 정한다(307~322줄).
4. MP3_DECODER_DELAY는 「layer III 합성 필터뱅크의 지연(샘플)」으로 528 + 1이다(mpegaudio.h 46줄).
5. 머리말 끝의 Info Tag CRC를 읽어, 프레임 처음부터 셈한 검사합(ff_crcA001_update)과 같을 때만 ReplayGain과 「encoder」 메타데이터를 내보낸다(339~346줄, 446줄).
6. 먹서는 Xing 프레임을 layer III, CRC 없음 머리말로 짓고 「Xing」을 쓴다(194줄, 233~234줄). 인코더 문자열은 스트림 메타데이터 「encoder」의 앞 9바이트를 쓰고(값이 「Lavc libmp3lame」이면 「Lavf lame」), 그 메타데이터가 없으면 「Lavf」에 0바이트 다섯을 쓴다(253~264줄).
7. 먹서는 처음에 지연·패딩과 CRC를 0으로 써 두고(271~280줄), 끝에서 「LAME 태그는 인코더 지연만 담는다」며 디코더 지연을 빼서 지연을 고쳐 쓴다. 지연과 패딩은 각각 4095(2^12 − 1)를 넘지 못한다(524~537줄).
8. 먹서는 오디오 데이터의 CRC와 머리말 CRC를 AV_CRC_16_ANSI_LE 표로 셈하며, 머리말 CRC는 프레임 앞 190바이트로 셈한다(393줄, 542줄).

## 어디에 쓸까
- vault#248의 [[VBR 태그(LAME)]], [[인코더 패딩(LAME)]] 노트의 범위에 적은 FFmpeg 동작의 근거.
- ptah#72 실험 기록: 이름표를 비우면 FFmpeg가 앞뒤 패딩을 버리지 않는 까닭이 3번이다. ptah가 바꿀 이름표를 LAME, Lavf, Lavc로 정한 것도 3번과 같다.
- 「Xing/Info 머리말의 배치와 CRC 규칙」은 여전히 규격으로는 확인 필요다. 이 자료는 FFmpeg 한 구현의 동작만 말한다.
