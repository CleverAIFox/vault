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
url: https://lame.sourceforge.io/
creator: ["The LAME Project"]
claim: LAME은 MP3(MPEG Audio Layer III) 인코더이며, MDCT 기반 인코더는 곡 앞뒤에 패딩을 더하므로 디코딩한 MP3가 원래 WAV보다 길고, LAME은 그 양을 첫 프레임의 LAME INFO 태그에 담으며, MP3는 손실 형식이라 MP3를 풀어 다시 인코딩하는 것은 일반적으로 권하지 않는다.
checked: 2026-12-29
---
# LAME 문서(LAME)

> 한 줄 요약: LAME 공식 쪽(lame.sourceforge.io)의 소개, 기술 FAQ, 명령줄 설명서(USAGE)다. 인코더 지연과 패딩, CBR·ABR·VBR, 다시 인코딩의 권고를 적는다.

## 출처
- 저자·기관: The LAME Project. 기술 FAQ는 Mark Taylor(2000-06).
- 판/날짜: 최신 배포는 LAME 4.1(2026-12-09, 첫 쪽). USAGE는 SVN trunk(2026-12-29에 본 저장소 판 7192)이며 doc/html/usage.html과 detailed.html에서 만든 것이라 적혀 있다. 기술 FAQ의 서버 마지막 수정은 2026-12-09다.
- 읽은 곳(2026-12-29 읽음):
  - https://lame.sourceforge.io/ (첫 쪽), https://lame.sourceforge.io/about.php, https://lame.sourceforge.io/using.php, https://lame.sourceforge.io/inside.php, https://lame.sourceforge.io/refs.php, https://lame.sourceforge.io/sitemap.php
  - https://lame.sourceforge.io/tech-FAQ.txt 1~5번 문답
  - https://svn.code.sf.net/p/lame/svn/trunk/lame/USAGE (Using LAME 쪽이 잇는 명령줄 설명서) 「Common settings」, 「Examples」, -b, --nogap, --mp3input, --decode-mp3delay, -t, -T
  - https://lame.sourceforge.io/API/public/index.html
- 종류: 공식 문서(제품 설명서). LAME의 동작과 LAME 개발자의 권고의 근거로만 쓴다. 더 좋은 자료: MP3 자체의 원자료는 ISO 참조 문서(References 쪽: 미국 ANSI에서 120달러)라 읽지 못했다(못 찾음). 다시 인코딩에서 품질이 떨어진다는 일반 근거는 [[디지털 전송·PCM 용어(ITU-T G.701)]]와 [[FFmpeg 문서(FFmpeg)]]를 함께 본다.

## 핵심
1. LAME은 LGPL로 배포하는 고품질 MPEG Audio Layer III(MP3) 인코더다(첫 쪽). API 문서는 LAME을 MP3 인코딩 라이브러리와 명령줄 프런트엔드라고 적는다(API 첫 쪽).
2. LAME은 MPEG1, MPEG2, MPEG2.5 layer III 인코딩과 CBR(고정 비트 전송률), 두 갈래의 가변 비트 전송률(VBR, ABR)을 지원한다(About, Inside).
3. 디코딩한 MP3가 원래 .wav보다 긴 까닭은 LAME과 다른 모든 MDCT 기반 인코더가 각 곡의 앞과 끝에 패딩을 더하기 때문이다. LAME은 그 양을 MP3 파일 첫 프레임의 보조 데이터(LAME INFO tag)에 담고, LAME 디코더는 이 정보로 앞 패딩을 없앤다(FAQ 1번).
4. 시험해 본 모든 디코더는 528샘플의 지연을 더한다. ISO 방식 인코더도 528샘플을 더해 인코딩·디코딩한 .wav는 1,056샘플(관찰은 1,057샘플) 늦어진다. LAME의 기본 인코더 지연(ENCDELAY)은 576이다(FAQ 2번).
5. 끝의 패딩: MDCT가 겹치므로 LAME은 입력에 288샘플을 덧붙이고, 샘플 수가 1,152의 배수가 아니면 마지막 프레임을 0으로 채운다(FAQ 3번).
6. 한 프레임의 데이터는 비트 저장소(bit reservoir) 때문에 앞 프레임들에 걸쳐 있을 수 있어(최대 4,088비트 앞), 프레임 경계에서 자르면 그 프레임이 거의 언제나 깨진다(FAQ 4번).
7. 프레임당 비트 수는 frame_size × bit_rate / sample_rate다. MPEG1은 프레임당 1,152샘플, MPEG2는 576샘플이다. 가장 큰 MPEG1 프레임은 1,440바이트다. 패딩 비트가 서면 프레임이 1바이트 커진다(FAQ 5번).
8. --mp3input: 입력을 MP1/2/3로 보고 디코딩한 뒤 다시 인코딩한다. MP3는 손실 형식이므로 일반적으로 권하지 않지만, 높은 비트 전송률 mp3에서 낮은 비트 전송률 mp3를 만들 때는 쓸모가 있다(USAGE).
9. -t: VBR로 인코딩할 때 VBR 태그(XING 태그라고도 한다)를 쓰지 않는다. 이 태그는 기본으로 MP3 파일의 0번 프레임에 들어가며, VBR을 아는 재생기가 그런 파일에서 바르게 탐색하고 재생 시간을 셈하게 한다. -T: LAME은 기본으로 LAME 태그를 더하며, -T는 -t를 이기고 --nogaptags를 함께 켠다(USAGE).
10. --nogap: 이어서 재생할(gaplessly) 여러 파일을 인코딩한다. 기본으로는 길이를 정확히 맞추지만, 페이드 없이 이어지는 신호에서는 첫·끝 프레임에 틀린 샘플이 조금 생길 수 있어, 앞뒤 파일의 샘플을 써서 이를 푼다(USAGE).
11. --decode-mp3delay: mp3를 디코딩할 때 LAME은 인코더가 넣은 시작 지연을 저절로 바로잡는다. 다른 인코더의 mp3를 위해 다른 지연을 줄 수 있다(USAGE).
12. -b: CBR 비트 전송률(kbps, 기본 128). MPEG-1 layer III(32, 44.1, 48kHz)의 비트 전송률은 32~320kbps의 14단계다(USAGE). Hydrogenaudio 권장 설정으로 VBR -V0(평균 245kbps)~-V3과 CBR -b 320을 들고, -b 320이 가장 높은 VBR보다 낫게 들린다는 ABX 결과를 아직 아무도 내지 못했다고 적는다(USAGE).

## 어디에 쓸까
- vault#248의 [[LAME]], [[MP3]], [[MPEG 오디오 프레임]], [[인코더 패딩(LAME)]], [[VBR 태그(LAME)]], [[비트 전송률]] 노트의 근거.
- 판단 기준 「손실 파일은 다시 인코딩하지 않는다」의 근거(8번).
- ptah#72 실험의 늘어난 샘플이 이 패딩과 지연이라는 해석의 근거(3~5번). 정확히 1,836샘플이 어떻게 나뉘는지는 확인 필요.
