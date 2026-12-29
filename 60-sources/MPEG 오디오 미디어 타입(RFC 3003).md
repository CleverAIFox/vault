---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/information-systems, ccs/networks]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc3003.html
creator: ["M. Nilsson"]
claim: RFC 3003은 MPEG-1·MPEG-2의 layer I·II·III 오디오에 미디어 타입 audio/mpeg를 정하며, 이 압축 오디오는 프레임 머리말과 압축 오디오 데이터를 담은 작은 프레임들로 나뉘고 ID3·ID3v2 메타데이터는 스트림 끝이나 앞에 붙는다고 적는다.
checked: 2026-12-29
---
# MPEG 오디오 미디어 타입(RFC 3003)

> 한 줄 요약: mp3 같은 MPEG 오디오의 미디어 타입 audio/mpeg를 등록한 IETF 표준(2000)이다. MPEG 오디오의 프레임 구조와 ID3 태그의 자리를 짧게 적는다.

## 출처
- 저자·기관: Martin Nilsson. IETF Network Working Group, Standards Track.
- 판/날짜: RFC 3003, 2000-11.
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc3003.txt 의 Abstract, 1절 「MPEG audio」, 2절 「Registration Information」, 4절 참고 문헌(2026-12-29 읽음).
- 종류: 표준(IETF RFC). 더 좋은 자료: 소리 프레임의 원자료는 ISO/IEC 11172-3:1993(MPEG-1)과 ISO/IEC 13818-3(MPEG-2)이다(이 RFC의 4절). 둘 다 유료라 본문을 읽지 못했다(못 찾음). ISO의 무료 소개 쪽(https://www.iso.org/standard/22412.html)은 403으로 막혔다. 그래서 이 RFC가 말하는 데까지만 쓴다.

## 핵심
1. MPEG-1과 MPEG-2 표준이 layer I, II, III로 정한 오디오 압축은 품질 손실이 적게 오디오를 압축하는 널리 쓰이는 방법이다(1절).
2. 압축된 오디오는 여러 개의 작은 데이터 프레임으로 나뉘고, 프레임마다 프레임 머리말과 압축 오디오 데이터가 있다(1절).
3. audio/mpeg는 MPEG-1·MPEG-2에 따른 MPEG 프레임을 담은 기본 바이트 스트림이며, MPEG이 아닌 데이터가 섞일 수 있다. MPEG이 아닌 데이터는 MPEG 동기가 없거나 오류 없이 풀 수 없는 데이터다(1절).
4. 메타데이터는 보통 MPEG 스트림에 이어 붙는다. ID3는 스트림 끝에 128바이트 블록을 두고, ID3v2는 길이가 바뀌는 블록을 스트림 앞에 붙인다(1절).
5. MPEG 오디오는 파일 형식이 아니라 오디오 스트림을 전송하는 형식으로 설계되었고, 메타데이터를 담는 잘 정해진 방법이 없다(1절 NOTE).
6. MPEG 오디오 데이터는 무손실 압축으로 잘 줄지 않는다(2절 Encoding considerations).
7. 프레임의 CRC는 선택 사항이며, audio/mpeg 데이터는 CRC 없이 만든 프레임을 담을 수 있다(2절).
8. 파일 확장자는 .mp1, .mp2, .mp3다. 매직 넘버는 없다고 적는다(2절).
9. audio/mpeg 객체는 안에서 서명되거나 암호화되지 않는다(2절 Security considerations).

## 어디에 쓸까
- vault#248의 [[MP3]], [[MPEG 오디오 프레임]], [[ID3v2 태그]] 노트의 근거.
- [[미디어 타입]] 노트에서 audio/mpeg의 예로 쓸 수 있다.
