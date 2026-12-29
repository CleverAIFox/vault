---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/information-systems]
tags: [company/apple]
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://developer.apple.com/documentation/coreaudiotypes/audiostreambasicdescription
creator: ["Apple"]
claim: Apple Core Audio 문서는 샘플을 오디오 스트림의 한 채널의 숫자 값 하나로, 프레임을 같은 순간의 샘플 묶음으로, 샘플 레이트를 압축하지 않은 오디오의 초당 프레임 수(압축 형식은 풀었을 때의 값)로 정의한다.
checked: 2026-12-29
---
# Core Audio 오디오 스트림 기본 기술(Apple)

> 한 줄 요약: Apple Core Audio의 AudioStreamBasicDescription 설명서다. 오디오 스트림, 채널, 샘플, 프레임, 패킷, 샘플 레이트를 Core Audio의 뜻으로 정의한다.

## 출처
- 저자·기관: Apple. Apple Developer Documentation, Core Audio Types.
- 판/날짜: 쪽에 날짜가 없다(확인 필요). iOS 2.0, macOS 10.0부터 있는 구조체다.
- 읽은 곳(2026-12-29 읽음): https://developer.apple.com/documentation/coreaudiotypes/audiostreambasicdescription 의 Overview, …/msamplerate, …/mbitsperchannel. 이 쪽들은 JavaScript가 있어야 보이며, 쪽이 자동 도구용으로 잇는 Markdown 판(같은 주소 끝에 .md)을 읽었다.
- 종류: 공식 문서(제품 설명서). Core Audio의 용어와 동작의 근거로만 쓴다. 더 좋은 자료: 샘플링 레이트의 일반 정의는 [[디지털 전송·PCM 용어(ITU-T G.701)]]의 8009, 비트 심도의 정의는 [[FLAC 형식(RFC 9639)]] 3절을 쓴다. 이 자료는 압축 형식에서 샘플 레이트가 무엇을 뜻하는지를 보탠다.

## 핵심
1. ASBD로 선형 PCM 형식이나 채널 크기가 같은 고정 비트 전송률(CBR) 형식을 나타낼 수 있다. 가변 비트 전송률(VBR) 오디오와 채널 크기가 다른 CBR 오디오는 패킷마다 AudioStreamPacketDescription을 함께 쓴다(Overview).
2. Core Audio에서 오디오 스트림은 노래 같은 소리를 나타내는 이어진 데이터다. 채널은 모노 오디오의 따로 떨어진 트랙이다. 샘플은 오디오 스트림의 한 채널의 숫자 값 하나다. 프레임은 같은 순간의 샘플 묶음이다(선형 PCM 스테레오는 프레임당 샘플 둘). 패킷은 이어진 프레임 하나 이상의 묶음으로, 그 형식에서 뜻 있는 가장 작은 프레임 묶음이며 시간을 잴 수 있는 가장 작은 데이터 단위다(Overview).
3. 스트림의 샘플 레이트는 압축하지 않은 오디오의 초당 프레임 수이며, 압축 형식에서는 풀었을 때의 그 값이다(Overview). mSampleRate는 정상 속도로 재생할 때 스트림 데이터의 초당 프레임 수다(mSampleRate).
4. mBitsPerChannel은 오디오 샘플 하나의 비트 수다. 압축 형식이면 0으로 둔다(mBitsPerChannel).
5. 주의: Core Audio의 「프레임」은 같은 순간의 샘플 묶음이고, MPEG 오디오의 「프레임」(머리말과 압축 데이터를 담은 단위, [[MPEG 오디오 미디어 타입(RFC 3003)]])과 뜻이 다르다(이 비교는 두 자료를 견준 것이며 Apple 문서가 직접 말하지 않는다).

## 어디에 쓸까
- vault#248의 [[샘플링 레이트]], [[비트 심도]] 노트의 범위 주석.
- ptah#72 실험: AudioToolbox·AVFoundation이 프레임 220,500(5초 × 44,100)으로 푼 것을 읽을 때 「프레임」이 이 뜻임을 적는다.
