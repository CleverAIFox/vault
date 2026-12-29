---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["앞뒤 무음(LAME)"]
en_label: "encoder padding (LAME)"
definition: "LAME이 각 곡의 앞과 끝에 더하는 채움 샘플로, 이 때문에 디코딩한 MP3가 원래 WAV보다 길어진다."
scope_note: "LAME 기술 FAQ의 설명에서 정리했다. LAME의 뜻이다. FAQ는 다른 모든 MDCT 기반 인코더도 패딩을 더한다고 적지만, 이는 LAME 문서의 말이라 인코더 일반의 근거로는 확인 필요다. 앞: 시험해 본 모든 디코더가 528샘플 지연을 더하고, LAME의 기본 인코더 지연(ENCDELAY)은 576이다(FAQ 2번). 끝: LAME은 288샘플을 덧붙이고, 샘플 수가 1,152의 배수가 아니면 마지막 프레임을 0으로 채운다(FAQ 3번). LAME은 그 양을 첫 프레임의 LAME 태그(LAME INFO tag)에 담는다(FAQ 1번, [[VBR 태그(LAME)]] 참고). FFmpeg 디먹서는 그 값(앞 패딩 + 디코더 지연 529샘플, 끝 패딩)으로 앞뒤 샘플을 버리되, 인코더 이름표가 LAME, Lavf, Lavc로 시작할 때만 그렇게 한다(mp3dec.c 307~322줄, FFmpeg의 동작). 갭리스(이어 재생)의 정의 문장은 찾지 못했다. LAME의 --nogap은 이어서 재생할 파일들을 앞뒤 파일의 샘플로 인코딩한다(LAME USAGE)."
no_broader: "정의의 상위어 「채움 샘플」을 다룬 개념 노트가 없다."
related: ["[[VBR 태그(LAME)]]", "[[MP3]]", "[[LAME]]"]
derives_from: ["[[LAME 문서(LAME)]]"]
---
# 인코더 패딩(LAME)

> 한 줄 요약: LAME이 곡 앞뒤에 덧붙이는 짧은 채움이다. 이 길이를 알아야 디코딩할 때 앞뒤를 덜어 낼 수 있다.

## 정의
- LAME이 각 곡의 앞과 끝에 더하는 채움 샘플로, 이 때문에 디코딩한 MP3가 원래 WAV보다 길어진다. [[LAME 문서(LAME)]]의 「Technical FAQ 1. Why is a decoded MP3 longer than the original .wav file?」 설명에서 정리함(https://lame.sourceforge.io/tech-FAQ.txt).

## 관계
- 상위 없음: 정의의 상위어 「채움 샘플」을 다룬 개념 노트가 없다.
- 관련: [[VBR 태그(LAME)]]. 자료: LAME 기술 FAQ 1번: 「LAME embeds the amount of padding in the ancillary data of the first frame of the MP3 file. (LAME INFO tag)」
- 관련: [[MP3]]. 자료: LAME 기술 FAQ 1번이 디코딩한 MP3가 원래 .wav보다 긴 까닭으로 든다.
- 관련: [[LAME]]. 자료: LAME 기술 FAQ 1번: 「Because LAME (and all other MDCT based encoders) add padding to the beginning and end of each song.」

## 헷갈리는 것·비교
- LAME 기술 FAQ의 설명에서 정리했다. LAME의 뜻이다. FAQ는 다른 모든 MDCT 기반 인코더도 패딩을 더한다고 적지만, 이는 LAME 문서의 말이라 인코더 일반의 근거로는 확인 필요다. 앞: 시험해 본 모든 디코더가 528샘플 지연을 더하고, LAME의 기본 인코더 지연(ENCDELAY)은 576이다(FAQ 2번). 끝: LAME은 288샘플을 덧붙이고, 샘플 수가 1,152의 배수가 아니면 마지막 프레임을 0으로 채운다(FAQ 3번). LAME은 그 양을 첫 프레임의 LAME 태그(LAME INFO tag)에 담는다(FAQ 1번, [[VBR 태그(LAME)]] 참고). FFmpeg 디먹서는 그 값(앞 패딩 + 디코더 지연 529샘플, 끝 패딩)으로 앞뒤 샘플을 버리되, 인코더 이름표가 LAME, Lavf, Lavc로 시작할 때만 그렇게 한다(mp3dec.c 307~322줄, FFmpeg의 동작). 갭리스(이어 재생)의 정의 문장은 찾지 못했다. LAME의 --nogap은 이어서 재생할 파일들을 앞뒤 파일의 샘플로 인코딩한다(LAME USAGE).
- ID3v2의 패딩(태그 뒤 빈 바이트)이나 MPEG 프레임 머리말의 패딩 비트(프레임을 1바이트 늘림)와 다르다. 이 노트는 소리 샘플의 채움이다. FFmpeg와 LAME은 인코더 지연(앞)과 패딩(끝)을 따로 적는다.
