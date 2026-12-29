---
type: concept
created: 2026-12-29
area: ["computing"]
subject: ["ccs/computer-systems-organization"]
tags: []
alt_labels: ["GPU acceleration", "GPU-accelerated computing"]
en_label: "GPU acceleration"
definition: "GPU가 비슷한 가격과 전력 범위에서 CPU보다 훨씬 높은 명령 처리량과 메모리 대역폭을 내는 능력을 이용해, 계산 작업을 GPU에서 실행해 CPU에서보다 훨씬 빠르게 하는 것이다."
scope_note: "CPU는 직렬 연산 흐름(스레드)을 빨리 실행하고 수십 개를 병렬로 돌리도록, GPU는 단일 스레드 성능을 낮추는 대신 수천 개 스레드를 병렬로 돌려 총 처리량을 높이도록 설계된다(같은 문서 1.1.2)."
no_broader: "자료가 GPU 가속을 더 일반적인 개념의 종류로 부르지 않는다."
derives_from: ["[[CUDA 프로그래밍 안내서(NVIDIA)]]"]
---
# GPU 가속

> 한 줄 요약: GPU의 높은 처리량과 메모리 대역폭으로 계산 작업을 CPU보다 빠르게 돌리는 것.

## 정의
- GPU가 비슷한 가격과 전력 범위에서 CPU보다 훨씬 높은 명령 처리량과 메모리 대역폭을 내는 능력을 이용해, 계산 작업을 GPU에서 실행해 CPU에서보다 훨씬 빠르게 하는 것이다. [[CUDA 프로그래밍 안내서(NVIDIA)]]의 「1.1 Introduction: 1.1.1 The Graphics Processing Unit, 1.1.2 The Benefits of Using GPUs」 설명에서 정리함(https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html#the-benefits-of-using-gpus).

## 관계
- 상위 없음: 자료가 GPU 가속을 더 일반적인 개념의 종류로 부르지 않는다.

## 헷갈리는 것·비교
- CPU는 직렬 연산 흐름(스레드)을 빨리 실행하고 수십 개를 병렬로 돌리도록, GPU는 단일 스레드 성능을 낮추는 대신 수천 개 스레드를 병렬로 돌려 총 처리량을 높이도록 설계된다(같은 문서 1.1.2).
- CUDA(Compute Unified Device Architecture)는 NVIDIA가 2006년에 내놓은 것으로, 그래픽 API와 상관없이 모든 계산 작업이 GPU의 처리량을 쓰게 한다. GPU 가속 자체가 아니다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `gpu-acceleration`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
