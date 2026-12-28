---
type: source
created: 2026-12-28
area: ["configuration", "operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap08.html
creator: ["IEEE", "The Open Group"]
claim: "프로세스가 시작될 때 name=value 꼴 문자열 배열인 환경이 주어지고, 환경 변수의 값은 널 바이트를 뺀 바이트 열이다."
checked: 2026-12-28
---
# POSIX.1-2024 기본 정의(IEEE·Open Group)

> 한 줄 요약: 프로세스가 시작될 때 name=value 꼴 문자열 배열인 환경이 주어지고, 환경 변수의 값은 널 바이트를 뺀 바이트 열이다.

## 출처
- IEEE Std 1003.1-2024 (The Open Group Base Specifications Issue 8), 8장
- 읽은 곳: https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap08.html (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 8.1 Environment Variable Definition(https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap08.html#tag_08_01): 프로세스가 시작될 때 주어지는, 환경이라 부르는 name=value 꼴 문자열 배열에 담기는 변수다. 값은 널 바이트를 뺀 임의의 바이트 열이고, 이름에는 '=' 문자가 들어가지 않는다.
2. 3.308 Regular Expression(https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap03.html#tag_03_308): 문자열의 집합에서 특정 문자열을 골라내는 패턴이다.
3. 4.19 Seconds Since the Epoch(https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html#tag_04_19): 에포크 이후 흐른 초 수에 가까운 값이다.
4. 3.333 Shell(https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap03.html#tag_03_333): 텍스트 입력의 연속을 명령으로 해석하는 프로그램으로, 입력 스트림에 대해 동작하거나 대화식으로 프롬프트를 띄워 터미널에서 명령을 읽을 수 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[환경 변수]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[정규 표현식]], [[에포크 이후 초(POSIX)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[셸]]
