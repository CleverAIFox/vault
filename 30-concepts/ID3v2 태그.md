---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems", "ccs/applied-computing"]
tags: []
alt_labels: ["ID3v2"]
en_label: "ID3v2 tag"
definition: "오디오 파일 안에 그 파일의 출처와 내용을 알리는 정보(이퀄라이저 곡선 같은 기술 정보와 제목·연주자·저작권 같은 메타 정보)를 담는 데이터로, 프레임이라 부르는 여러 정보 블록을 담는 컨테이너로 짓는다."
scope_note: "ID3v2.3.0 비공식 표준(Nilsson, 1999)의 설명에서 정리했다. RFC 3003은 ID3v2가 길이가 바뀌는 데이터 블록을 스트림 앞에 붙이고, 옛 ID3(ID3v1)는 스트림 끝에 128바이트 블록을 둔다고 적는다. 유효한 동기 신호가 없어 MPEG 디코더가 재생하려 들지 않는다(ID3v2.3.0 3절). 글자는 ISO-8859-1이나 BOM이 붙은 UCS-2로 쓴다(3.3절). FFmpeg의 mp3 먹서는 2.3과 2.4판을 쓴다."
related: ["[[MP3]]", "[[문자 인코딩]]"]
broader_generic: ["[[메타데이터]]"]
derives_from: ["[[ID3 태그 2.3.0 표준(Nilsson)]]"]
---
# ID3v2 태그

> 한 줄 요약: mp3 앞에 붙는 제목·아티스트·표지 같은 정보 묶음이다.

## 정의
- 오디오 파일 안에 그 파일의 출처와 내용을 알리는 정보(이퀄라이저 곡선 같은 기술 정보와 제목·연주자·저작권 같은 메타 정보)를 담는 데이터로, 프레임이라 부르는 여러 정보 블록을 담는 컨테이너로 짓는다. [[ID3 태그 2.3.0 표준(Nilsson)]]의 「1.2. Abstract / 3. ID3v2 overview」 설명에서 정리함(https://id3.org/id3v2.3.0#Abstract).

## 헷갈리는 것·비교
- ID3v2.3.0 비공식 표준(Nilsson, 1999)의 설명에서 정리했다. RFC 3003은 ID3v2가 길이가 바뀌는 데이터 블록을 스트림 앞에 붙이고, 옛 ID3(ID3v1)는 스트림 끝에 128바이트 블록을 둔다고 적는다. 유효한 동기 신호가 없어 MPEG 디코더가 재생하려 들지 않는다(ID3v2.3.0 3절). 글자는 ISO-8859-1이나 BOM이 붙은 UCS-2로 쓴다(3.3절). FFmpeg의 mp3 먹서는 2.3과 2.4판을 쓴다.
- 태그 안의 「프레임」(TIT2, APIC 등)은 [[MPEG 오디오 프레임]]과 다르다. 글자 인코딩 바이트($00, $01)는 [[문자 인코딩]]의 뜻이며 소리를 압축하는 인코딩([[코덱]])과 무관하다. [[이미지 태그]]는 컨테이너 이미지의 매니페스트를 가리키는 이름표로 다른 개념이다.

## 관계
- 관련: [[MP3]]. 자료: RFC 3003 1절: 「ID3v2 [ID3V2] prepends a data block of variable size to the stream」.
- 상위(종류): [[메타데이터]]. 자료: RFC 3003 1절: 「Typically MPEG audio meta data is concatenated with the MPEG stream, e.g., the meta data format ID3 puts a 128 byte data block in the end of the stream while ID3v2 [ID3V2] prepends a data block of variable size to the stream.」 ID3v2를 MPEG 오디오의 메타데이터 형식으로 든다.
- 관련: [[문자 인코딩]]. 자료: ID3v2.3.0 3.3절이 글자 인코딩(ISO-8859-1 $00, UCS-2 $01)을 정한다.
