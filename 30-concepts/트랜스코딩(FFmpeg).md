---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
en_label: "transcoding (FFmpeg)"
definition: "FFmpeg 문서의 뜻으로, 스트림을 디코딩한 뒤 다시 인코딩하는 과정이다."
scope_note: "FFmpeg 문서의 정의다. 트랜스코딩 일반을 정의한 표준 문장은 찾지 못했다(확인 필요). G.701 8035·8042는 transcoding이라는 말을 쓰지만 정의하지 않는다. FFmpeg는 인코딩이 대부분 스트림 품질을 떨어뜨리므로(손실이 있으므로) 필요할 때만 트랜스코딩하고 그 밖에는 스트림 복사(디코딩·인코딩 없이 패킷 복사, 품질 손실 없음)를 하라고 적는다. LAME은 MP3가 손실 형식이라 MP3를 풀어 다시 인코딩하는 것(--mp3input)을 일반적으로 권하지 않는다. ITU-T G.701은 ADPCM-PCM-ADPCM 꼴을 탠덤 인코딩(트랜스코딩)이라 부르고, 동기 탠덤 인코딩에서 왜곡이 쌓이는 것을 막는 방법(synchronous coding adjustment, 8041)을 둔다. 이른바 재인코딩 손실(세대 손실, generation loss)을 정의한 표준 문장은 찾지 못했다(확인 필요)."
related: ["[[코덱]]", "[[FFmpeg]]", "[[손실 압축]]"]
broader_generic: ["[[프로세스]]"]
derives_from: ["[[FFmpeg 문서(FFmpeg)]]"]
---
# 트랜스코딩(FFmpeg)

> 한 줄 요약: 한 번 압축된 소리를 풀었다가 다시 압축하는 일이다. 손실 압축이면 품질이 더 떨어질 수 있다.

## 정의
- FFmpeg 문서의 뜻으로, 스트림을 디코딩한 뒤 다시 인코딩하는 과정이다. [[FFmpeg 문서(FFmpeg)]]의 「3.2 Transcoding」 항목을 우리말로 옮겼다(https://ffmpeg.org/ffmpeg.html#Transcoding).

## 헷갈리는 것·비교
- FFmpeg 문서의 정의다. 트랜스코딩 일반을 정의한 표준 문장은 찾지 못했다(확인 필요). G.701 8035·8042는 transcoding이라는 말을 쓰지만 정의하지 않는다. FFmpeg는 인코딩이 대부분 스트림 품질을 떨어뜨리므로(손실이 있으므로) 필요할 때만 트랜스코딩하고 그 밖에는 스트림 복사(디코딩·인코딩 없이 패킷 복사, 품질 손실 없음)를 하라고 적는다. LAME은 MP3가 손실 형식이라 MP3를 풀어 다시 인코딩하는 것(--mp3input)을 일반적으로 권하지 않는다. ITU-T G.701은 ADPCM-PCM-ADPCM 꼴을 탠덤 인코딩(트랜스코딩)이라 부르고, 동기 탠덤 인코딩에서 왜곡이 쌓이는 것을 막는 방법(synchronous coding adjustment, 8041)을 둔다. 이른바 재인코딩 손실(세대 손실, generation loss)을 정의한 표준 문장은 찾지 못했다(확인 필요).
- G.701의 code conversion(9015, 프랑스어 transcodage)은 한 부호의 디지털 신호를 다른 부호의 신호로 바꾸는 것으로, 디코딩 뒤 다시 인코딩한다고 말하지 않는다. 컨테이너만 바꾸는 스트림 복사(리먹스)는 트랜스코딩이 아니다. ptah#72의 이름표 바꾸기는 소리 바이트를 그대로 두므로 트랜스코딩이 아니다.

## 관계
- 관련: [[코덱]]. 자료: 「Transcoding is the process of decoding a stream and then encoding it again.」(ffmpeg 3.2절)
- 관련: [[FFmpeg]]. 자료: about: 「able to decode, encode, transcode …」.
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…다시 인코딩하는 과정이다」로 끝난다(00-hierarchy: 「~하는 과정」은 프로세스).
- 관련: [[손실 압축]]. 자료: 「in most cases degrades the stream quality (i.e. it is lossy)」(ffmpeg 3.2절).
