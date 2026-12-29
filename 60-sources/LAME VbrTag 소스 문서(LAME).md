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
url: https://lame.sourceforge.io/API/internal/VbrTag_8c_source.html
creator: ["The LAME Project"]
claim: LAME 4.1은 첫 프레임에 120바이트 Xing/Info 머리말과 36바이트 LAME 태그를 쓰고, 태그 CRC를 다항식 x^16+x^15+x^2+1의 CRC-16으로 셈하며, 많은 디코더가 인코더 판 문자열이 LAME으로 시작할 때만 이 태그를 쓰는 것 같다고 소스 주석에 적는다.
checked: 2026-12-29
---
# LAME VbrTag 소스 문서(LAME)

> 한 줄 요약: LAME 공식 쪽이 펴낸 내부 문서(Doxygen, LAME 4.1)의 VbrTag.c·VbrTag.h 쪽이다. Xing/Info 머리말과 LAME 태그를 어떻게 쓰는지가 코드와 주석으로 있다.

## 출처
- 저자·기관: The LAME Project. 파일 머리의 저작권 표시는 A.L. Faber(1999), Jonathan Dee(2001)다.
- 판/날짜: LAME 4.1(2026-12-09 배포, LAME 첫 쪽). 문서 머리에 「LAME (internal) 4.1」.
- 읽은 곳(2026-12-29 읽음):
  - https://lame.sourceforge.io/API/internal/VbrTag_8c_source.html (소스 1~69줄, 74~76줄, 164~222줄, 243~251줄, 312~335줄, 345~380줄, 541~608줄)
  - https://lame.sourceforge.io/API/internal/VbrTag_8c.html, https://lame.sourceforge.io/API/internal/VbrTag_8h.html, https://lame.sourceforge.io/API/internal/VbrTagCrc_8h.html
  - https://lame.sourceforge.io/API/internal/index.html (내부 문서는 API가 아니며 판 사이에 바뀔 수 있다는 안내)
- 종류: 공식 문서(제품 내부 소스 문서). LAME가 실제로 무엇을 쓰는지의 근거로만 쓴다. 규격 문서가 아니다. 더 좋은 자료: 소스 주석이 「LAME VBR tag의 규격(specification)」을 말하지만, LAME 공식 쪽(첫 쪽, About, Using, Inside, References, Site Map, Technical FAQ, USAGE)에서 그 규격 문서를 찾지 못했다(못 찾음). References 쪽은 www.mp3-tech.org를 문서 모음으로 가리키지만 LAME 쪽이 아니라 쓰지 않았다.

## 핵심
1. Xing/Info 머리말은 머리 태그 4바이트, 플래그 4바이트, 프레임 수 4바이트, 스트림 크기 4바이트, TOC 100바이트, VBR 품질 4바이트(0이 가장 좋고 100이 가장 나쁨)로 120바이트다(44~54줄).
2. 그 뒤에 인코더 판 문자열로 시작하는 36바이트 LAME 태그가 붙어 모두 156바이트다(56~61줄). 머리 태그는 「Xing」 또는 「Info」다(68~69줄).
3. 태그를 담는 프레임의 비트 전송률은 CBR이면 그 스트림의 것이고, 아니면 MPEG 판마다 정한 값(MPEG-1 128, MPEG-2 64, MPEG-2.5 32kbps)이다(xing_frame_kbps, 63~66줄, 164~176줄).
4. 플래그는 FRAMES 0x0001, BYTES 0x0002, TOC 0x0004, VBR_SCALE 0x0008이고 TOC 칸은 100개다(VbrTag.h 46~51줄).
5. LAME 태그의 인코더 판 칸은 9바이트로 고정이며, 넘치면 strncpy가 말없이 자른다(548~555줄).
6. LAME 태그에는 인코더 지연과 패딩을 3바이트에 12비트씩 쓴다(581~585줄). 이어 음악 길이 4바이트, 음악 CRC 2바이트를 쓰고, 마지막에 그때까지의 태그 CRC 2바이트를 쓴다(596~608줄).
7. CRC 표는 다항식 x^16+x^15+x^2+1을 쓴다(74~76줄). 태그 CRC는 프레임 동기부터 셈한다(349줄 주석).
8. 주석(370~378줄): LAME VBR 태그 규격은 LAME 말고 다른 인코더도 분명히 언급했지만, 많은 소프트웨어·하드웨어 디코더가 인코더 판 문자열이 LAME으로 시작할 때만 이 태그를 쓸 수 있는 것 같다. 그런 디코더와 맞추려고 어떤 인코더든 가짜 LAME 판 문자열을 쓰게 되었고, 그래서 인코더 판 정보는 쓸모가 없어졌다.

## 어디에 쓸까
- vault#248의 [[VBR 태그(LAME)]], [[인코더 패딩(LAME)]] 노트의 근거.
- ptah#72 실험 기록: 「이름표를 LAME으로 둔다」는 결정이 8번의 관행과 같다. 다만 8번은 「~것 같다(seem)」로 적은 관찰이라 디코더 일반의 동작 근거로는 약하다(확인 필요). FFmpeg의 경우는 [[FFmpeg mp3 먹서·디먹서 소스 문서(FFmpeg)]]에서 코드로 확인된다.
- ptah가 머리말 CRC를 「CRC-16/ARC」라 부른 것: 이 자료는 다항식(x^16+x^15+x^2+1)만 말하고 CRC-16/ARC라는 이름은 쓰지 않는다. 이름과 시작값까지 맞는지는 이 자료로 확인되지 않는다(확인 필요).
