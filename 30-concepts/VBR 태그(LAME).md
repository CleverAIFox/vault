---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["XING 태그(LAME)", "XING tag(LAME)"]
en_label: "VBR Tag (LAME)"
definition: "LAME이 기본으로 MP3 파일의 0번 프레임에 넣는 태그로, VBR을 아는 재생기가 VBR 파일에서 바르게 탐색하고 재생 시간을 셈하게 한다. XING 태그라고도 한다."
scope_note: "LAME USAGE의 설명에서 정리했다. LAME의 뜻이며, 여러 구현이 따르는 공통 규격 문서는 못 찾음(확인 필요). LAME 4.1 소스 문서(VbrTag.c)로 본 배치: 머리 태그 「Xing」 또는 「Info」 4바이트, 플래그, 프레임 수, 스트림 크기, TOC 100바이트, VBR 품질로 120바이트이고(44~54줄, 68~69줄), 그 뒤 인코더 판 문자열로 시작하는 36바이트 LAME 태그가 붙어 모두 156바이트다(56~61줄). LAME 태그에는 인코더 지연·패딩(12비트씩), 음악 길이, 음악 CRC, 태그 CRC가 있고(581~608줄), CRC 표는 다항식 x^16+x^15+x^2+1을 쓴다(74~76줄). LAME 소스 주석은 많은 디코더가 인코더 판 문자열이 LAME으로 시작할 때만 이 태그를 쓰는 것 같다고 적는다(370~378줄, 관찰이라 확인 필요). FFmpeg의 mp3 먹서도 ID3v2 머리말 바로 뒤에 오디오 길이나 인코더 지연을 담은 「Xing/LAME frame」을 기본으로 쓰고(ffmpeg-formats 4.67절), 그 CRC를 AV_CRC_16_ANSI_LE로 셈한다(mp3enc.c 393줄, 542줄). FFmpeg 디먹서는 인코더 이름표가 LAME, Lavf, Lavc로 시작할 때만 이 태그의 인코더 지연을 쓴다(mp3dec.c 307~322줄). 이것은 FFmpeg의 동작이다."
broader_partitive: ["[[MPEG 오디오 프레임]]"]
related: ["[[인코더 패딩(LAME)]]", "[[LAME]]", "[[libavformat]]"]
derives_from: ["[[LAME 문서(LAME)]]"]
---
# VBR 태그(LAME)

> 한 줄 요약: LAME이 mp3 첫 칸에 넣는 안내문이다. 곡 길이와 탐색 정보가 들어 있다.

## 정의
- LAME이 기본으로 MP3 파일의 0번 프레임에 넣는 태그로, VBR을 아는 재생기가 VBR 파일에서 바르게 탐색하고 재생 시간을 셈하게 한다. XING 태그라고도 한다. [[LAME 문서(LAME)]]의 「USAGE 「-t Disable VBR tag or disable WAV header」」 설명에서 정리함(https://svn.code.sf.net/p/lame/svn/trunk/lame/USAGE).

## 헷갈리는 것·비교
- LAME USAGE의 설명에서 정리했다. LAME의 뜻이며, 여러 구현이 따르는 공통 규격 문서는 못 찾음(확인 필요). LAME 4.1 소스 문서(VbrTag.c)로 본 배치: 머리 태그 「Xing」 또는 「Info」 4바이트, 플래그, 프레임 수, 스트림 크기, TOC 100바이트, VBR 품질로 120바이트이고(44~54줄, 68~69줄), 그 뒤 인코더 판 문자열로 시작하는 36바이트 LAME 태그가 붙어 모두 156바이트다(56~61줄). LAME 태그에는 인코더 지연·패딩(12비트씩), 음악 길이, 음악 CRC, 태그 CRC가 있고(581~608줄), CRC 표는 다항식 x^16+x^15+x^2+1을 쓴다(74~76줄). LAME 소스 주석은 많은 디코더가 인코더 판 문자열이 LAME으로 시작할 때만 이 태그를 쓰는 것 같다고 적는다(370~378줄, 관찰이라 확인 필요). FFmpeg의 mp3 먹서도 ID3v2 머리말 바로 뒤에 오디오 길이나 인코더 지연을 담은 「Xing/LAME frame」을 기본으로 쓰고(ffmpeg-formats 4.67절), 그 CRC를 AV_CRC_16_ANSI_LE로 셈한다(mp3enc.c 393줄, 542줄). FFmpeg 디먹서는 인코더 이름표가 LAME, Lavf, Lavc로 시작할 때만 이 태그의 인코더 지연을 쓴다(mp3dec.c 307~322줄). 이것은 FFmpeg의 동작이다.
- LAME 태그(-T)는 이 태그 뒤에 붙는 36바이트 부분으로 이 태그와 같은 것이 아니다(VbrTag.c 56~61줄). [[ID3v2 태그]]는 MPEG 프레임이 아닌 메타데이터 블록이다. 머리 태그 「Info」는 ID3v2의 정보 틀과 무관하다.

## 관계
- 상위(부분): [[MPEG 오디오 프레임]]. 자료: LAME USAGE -t: 「This tag is embedded by default in the frame 0 of the MP3 file.」 LAME VbrTag.c 243줄 주석: 「Xing VBR pretends to be a 48kbs layer III frame」.
- 관련: [[인코더 패딩(LAME)]]. 자료: LAME 기술 FAQ 1번: 「LAME embeds the amount of padding in the ancillary data of the first frame of the MP3 file. (LAME INFO tag)」
- 관련: [[LAME]]. 자료: LAME USAGE -t가 LAME이 기본으로 이 태그를 쓴다고 적는다.
- 관련: [[libavformat]]. 자료: ffmpeg-formats 4.67절: mp3 먹서가 「A Xing/LAME frame right after the ID3v2 header」를 쓴다. LAME이 0번 프레임에 넣는 VBR 태그와 같은 자리다.
