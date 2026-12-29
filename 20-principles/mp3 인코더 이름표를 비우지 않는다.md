---
type: principle
created: 2026-12-29
area: [construction, quality]
subject: [ccs/information-systems, ccs/applied-computing]
tags: []
derives_from: ["[[FFmpeg mp3 먹서·디먹서 소스 문서(FFmpeg)]]", "[[LAME VbrTag 소스 문서(LAME)]]", "[[LAME 문서(LAME)]]", "[[Core Audio 오디오 스트림 기본 기술(Apple)]]"]
enforced_by: ["https://github.com/CleverAIFox/ptah/pull/72"]
---
# mp3 인코더 이름표를 비우지 않는다

> 한 줄 요약: mp3 첫 프레임 머리말의 인코더 이름표는 표시용 글자가 아니라, 디코더가 앞뒤 무음 정보를 믿을지 정하는 열쇠다. 비우면 FFmpeg로 푼 5초 곡이 220,500샘플에서 222,336샘플로 늘었다.

## 원칙
- [[VBR 태그(LAME)]]의 인코더 이름표를 비우거나 지우지 않는다.
- 이름표를 바꿀 때는 소리 바이트를 다시 인코딩하지 않고 이름표와 CRC만 바꾸며, 바꾼 뒤 푼 소리를 원본과 샘플까지 견준다([[손실 압축 파일은 다시 인코딩하지 않는다]]).

## 왜(계기가 된 사고·자료)

### 실험 기록(CleverAIFox/ptah#72, 2026-12-29 병합)
- 사용자가 FFmpeg 6.1.1에서 확인했다. 머리말의 9바이트 인코더 이름표를 비우면 5초 곡이 FFmpeg로 풀었을 때 220,500샘플에서 222,336샘플로 늘었다. 이름표를 `LAME`으로 바꾸면 푼 소리가 원본과 같았다(PR 본문 「근거」, ptah ADR-0014).
- ptah 세션이 FFmpeg 9.1에서 같은 숫자를 다시 얻었다. 늘어난 양은 1,836샘플이다(셈).
- 220,500은 44,100Hz × 5초다. Core Audio의 「프레임」은 같은 순간의 샘플 묶음이므로, 스테레오에서 프레임 220,500은 채널마다 220,500샘플이다([[Core Audio 오디오 스트림 기본 기술(Apple)]]).
- 맥의 재생 엔진은 손으로 확인했고 자동 시험에는 없다. 바꾸기 전후 파일 셋(FFmpeg 320k, FFmpeg VBR, LAME 320k, 각 5초)에서 다른 점이 없었다(PR 본문 「시험」).
  - AVFoundation(`AVAudioFile`, `AVURLAsset`): 프레임 220,500, 길이 5.0초, 푼 소리의 합이 같다.
  - AudioToolbox(`afconvert`): 만든 WAV가 바이트까지 같다.
  - WebKit(`WKWebView`의 `<audio>`): 길이 5.0286초가 같고 끝까지 재생된다.
- 자동 시험(ptah `backend/tests/test_mp3.py`, 커밋 c4b99ff)은 5초가 아니라 1초 사인파를 쓴다. 220,500과 222,336이라는 숫자는 시험 코드에 없고 PR 본문과 ADR에만 있다.
  - `test_blank_label_would_lose_gapless_info`: FFmpeg(libmp3lame 192k)로 만든 1초 곡의 이름표를 0바이트 9개로 바꾸면 푼 소리가 원본보다 길다고 단언한다. 얼마나 긴지는 단언하지 않는다. 완성본(이름표 `LAME`과 0바이트 다섯)은 원본과 길이가 같다고 단언한다.
  - `test_encoder_label_is_unified_and_sound_is_unchanged`: 네 경우(lame, lavc, other, noxing) 모두 FFmpeg로 푼 소리가 원본과 샘플까지 같다고 단언한다. lame·lavc는 바뀐 바이트가 11개 이하(이름표 9바이트와 CRC 2바이트)이고, other·noxing은 바뀐 바이트가 없다.

### 왜 그런가(공식 소스로 확인한 것)
- [[FFmpeg]]의 mp3 디먹서는 이름표의 첫 4바이트가 `LAME`, `Lavf`, `Lavc` 가운데 하나일 때만 LAME 태그의 인코더 지연·패딩을 읽고, 앞에서 앞 패딩 + 529샘플을 버리고 끝에서 끝 패딩을 버린다([[FFmpeg mp3 먹서·디먹서 소스 문서(FFmpeg)]] mp3dec.c 307~322줄). 그래서 이름표를 비우면 이 샘플들이 남아 곡이 길어진다. ptah가 바꿀 이름표를 이 셋으로 정한 것은 이 코드와 같다.
- 머리말 CRC가 맞지 않으면 FFmpeg는 ReplayGain과 encoder 메타데이터만 내보내지 않는다(339~346줄). 지연·패딩을 읽는 것은 CRC 검사보다 앞이라 CRC와 상관없다(코드 순서로 읽은 것).
- 늘어나는 샘플이 인코더가 앞뒤에 더한 [[인코더 패딩(LAME)]]과 디코더 지연이라는 것은 [[LAME 문서(LAME)]] 기술 FAQ 1~3번이 설명한다.
- LAME 4.1 소스 주석은 많은 디코더가 인코더 판 문자열이 LAME으로 시작할 때만 이 태그를 쓰는 것 같다고 적는다([[LAME VbrTag 소스 문서(LAME)]] 370~378줄). 「것 같다」는 관찰이라 디코더 일반의 근거로는 약하다.

## 근거 확인
- 원전: FFmpeg와 LAME의 공식 소스, ptah#72의 시험과 본문.
- 확인 필요:
  - 1,836샘플이 앞 패딩, 디코더 지연, 끝 패딩으로 어떻게 나뉘는지. 시험은 「길다」만 단언한다.
  - 사용자의 FFmpeg 6.1.1과 ptah 세션의 9.1이 읽은 FFmpeg trunk 소스(2026-12-28 생성)와 같은 코드인지.
  - 머리말의 배치와 CRC 규칙의 공식 규격은 못 찾음. 두 구현의 소스는 같은 배치(120바이트 + 36바이트 LAME 태그)와 같은 다항식(x^16+x^15+x^2+1)을 쓴다. 「CRC-16/ARC」라는 이름은 ptah 코드의 것이다.
  - FFmpeg 밖의 디코더(AVFoundation, AudioToolbox, WebKit)가 이름표를 비운 파일에서도 같은지는 PR에 적혀 있지 않다.
- 반대·수정 견해: 못 찾음.

## 어떻게 지키나(실물)
- CleverAIFox/ptah#72: 이름표를 `LAME`으로 통일하고, 위의 두 시험이 이름표를 비운 파일이 길어지는 것과 완성본의 소리가 같은 것을 확인한다.
