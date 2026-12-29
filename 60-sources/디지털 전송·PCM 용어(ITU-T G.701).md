---
type: source
created: 2026-12-29
area: [computing]
subject: [ccs/networks, ccs/general-and-reference]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.itu.int/rec/T-REC-G.701-199303-I/en
creator: ["ITU-T"]
claim: ITU-T G.701은 샘플링 레이트를 단위 시간당 신호에서 뽑는 샘플 수로, 코덱을 같은 장비 안에서 반대 방향으로 동작하는 인코더와 디코더의 조합으로, 숫자 전송률을 단위 시간당 숫자 수로 정의한다.
checked: 2026-12-29
---
# 디지털 전송·PCM 용어(ITU-T G.701)

> 한 줄 요약: 디지털 전송, 다중화, 펄스 부호 변조(PCM) 용어를 정의한 ITU-T 권고(1993, 현행)다.

## 출처
- 저자·기관: ITU-T. Recommendation G.701 「Vocabulary of digital transmission and multiplexing, and pulse code modulation (PCM) terms」.
- 판/날짜: G.701 (03/93), 1993-03-01 승인. 권고 쪽의 상태는 「In force」다.
- 읽은 곳: https://www.itu.int/rec/T-REC-G.701-199303-I/en 과 거기서 이어진 영문 PDF(무료 항목)의 2.2절(2003, 2013, 2016), 2.8절(8001, 8007~8009, 8023, 8024, 8029, 8030, 8032, 8035, 8041, 8042), 2.9절(9015)(2026-12-29 읽음). PDF 글자는 손으로 짠 추출기로 뽑아 읽었다.
- 종류: 표준(ITU-T 권고, 용어집). 더 좋은 자료: 원자료다. 같은 용어를 실을 IEC 60050(Electropedia)은 403으로 막혔고(https://www.electropedia.org/), ISO/IEC 2382 온라인 열람(https://www.iso.org/obp/)도 403이라 견주지 못했다.

## 핵심
1. binary digit(bit)(2003): 이진 집합에서 고른 원소. 주 1: bit는 binary digit의 줄임말이다. 바로 앞의 binary figure(2002)는 이진 표기에서 수를 나타내는 두 숫자(0 또는 1) 가운데 하나다. 2.2절.
2. digit rate(2013): 단위 시간당 숫자의 수. 주 1: 「digit」 앞에 알맞은 형용사를 붙일 수 있다(예: binary digit rate). 주 2: 선로의 심볼 전송률을 나타내는 데는 이 용어를 쓰지 말라고 권한다.
3. equivalent bit rate(2016): 주어진 숫자 전송률의 디지털 신호와 같은 정보를 같은 시간에 나르는 데 꼭 필요한 비트 전송률의 값.
4. pulse code modulation(8001): 신호를 샘플링하고, 샘플마다 다른 샘플과 따로 양자화하고, 인코딩으로 디지털 신호로 바꾸는 과정.
5. sample(8007): 신호의 한 부분에서 얻은, 고른 순간의 신호를 대표하는 값.
6. sampling(8008): 보통 같은 시간 간격으로 신호의 샘플을 뽑는 과정.
7. sampling rate(8009): 단위 시간당 신호에서 뽑는 샘플의 수.
8. encoding [coding, coding in PCM](8023): 양자화된 값을 나타내는 부호어를 만드는 것. encoder [coder](8024): 인코딩을 하는 장치.
9. decoding(8029): 재구성된 샘플을 만드는 것. decoder(8030): 디코딩을 하는 장치.
10. codec(8032): 같은 장비 안에서 반대 전송 방향으로 동작하는 인코더와 디코더의 조합. 주: 장비를 가리킬 때는 장비의 기능으로 이름을 한정한다.
11. asynchronous tandem encoding(8035)과 synchronous tandem encoding(8042)은 ADPCM-PCM-(아날로그 신호-PCM-)ADPCM 꼴의 트랜스코딩이다.
12. synchronous coding adjustment(8041): 전송 오류가 없고 비트스트림이 온전할 때 동기 탠덤 인코딩에서 왜곡이 쌓이는 것을 막는 방법. 즉 탠덤 인코딩(풀었다 다시 인코딩)에서는 왜곡이 쌓일 수 있음을 전제로 한다.
13. code conversion [transcodage](9015): 한 부호의 디지털 신호를 다른 부호의 대응하는 신호로 바꾸는 것.

## 어디에 쓸까
- vault#248의 [[샘플링 레이트]], [[코덱]], [[비트 전송률]] 정의 근거.
- 판단 기준 「손실 파일은 다시 인코딩하지 않는다」의 근거 하나(12번: 탠덤 인코딩에서 왜곡이 쌓인다는 전제). 다만 이 권고는 전화망의 ADPCM을 다루며 mp3를 다루지 않는다.
- 주의: 여기의 encoding(8023)은 PCM에서 양자화 값을 부호어로 바꾸는 좁은 뜻이다. FFmpeg 문서의 인코딩(날 프레임을 압축된 패킷으로)과 뜻이 다르다.
