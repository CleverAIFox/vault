---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/computer-systems-organization]
tags: [company/amazon]
dc_type: Service
access: public
basis: claim
source_kind: vendor
url: https://aws.amazon.com/ec2/instance-types/g6e/
creator: ["Amazon Web Services"]
claim: EC2 G6e는 NVIDIA L40S(GPU당 48GB)를 1~8장 붙인 인스턴스이고, AWS는 작은 모델의 단일 노드 미세조정에 알맞다고 적는다.
checked: 2026-12-27
---
# EC2 G6e 인스턴스(AWS)

> 한 줄 요약: NVIDIA L40S GPU(48GB)를 쓰는 AWS EC2 인스턴스 계열. 생성형 AI 추론과 작은 모델의 단일 노드 미세조정용으로 소개한다.

## 출처
- 저자·기관: Amazon Web Services, 「Amazon EC2 G6e Instances」 쪽. 날짜 표시는 없다(바닥글 © 2026).
- 읽은 곳(2026-12-27): G6e 쪽 전체, EC2 온디맨드 요금 쪽(https://aws.amazon.com/ec2/pricing/on-demand/).
- 요금: 온디맨드 요금 쪽의 받은 본문에는 G6e 시간당 요금 표가 없었다. 그 표는 브라우저가 AWS 요금 데이터를 읽어 그린다. 그 데이터를 직접 받아 읽었다(2026-12-27): https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ec2-ondemand-without-sec-sel/Asia%20Pacific%20(Tokyo)/Linux/index.json (gzip JSON, manifest의 게시일 2026-12-24). 도쿄 리전, Linux, 온디맨드 값만이다. 세금과 저장소·전송 요금은 빠져 있다.

## 핵심
1. GPU: NVIDIA L40S Tensor Core, GPU당 48GB, 가장 큰 크기는 8장 384GB.
2. 크기 표(GPU 수, GPU 메모리 GB, vCPU, 메모리 GiB):

| 크기 | GPU | GPU 메모리 | vCPU | 메모리 |
| --- | --- | --- | --- | --- |
| g6e.xlarge | 1 | 48 | 4 | 32 |
| g6e.2xlarge | 1 | 48 | 8 | 64 |
| g6e.4xlarge | 1 | 48 | 16 | 128 |
| g6e.8xlarge | 1 | 48 | 32 | 256 |
| g6e.16xlarge | 1 | 48 | 64 | 512 |
| g6e.12xlarge | 4 | 192 | 48 | 384 |
| g6e.24xlarge | 4 | 192 | 96 | 768 |
| g6e.48xlarge | 8 | 384 | 192 | 1536 |

3. 도쿄 리전 Linux 온디맨드 시간당 요금(USD, 위 요금 데이터, 2026-12-24 게시):

| 크기 | 시간당 |
| --- | --- |
| g6e.xlarge | 2.699 |
| g6e.2xlarge | 3.25168 |
| g6e.4xlarge | 4.35703 |
| g6e.8xlarge | 6.56775 |
| g6e.16xlarge | 10.98917 |
| g6e.12xlarge | 15.21742 |
| g6e.24xlarge | 21.84956 |
| g6e.48xlarge | 43.69912 |
| (비교) p5.48xlarge | 68.80 |

4. 쓰임: 생성형 AI 배포에 가장 비용 효율적인 GPU 인스턴스라 하고, 13B 매개변수까지의 언어 모델 배포를 든다. 학습은 「작은 모델의 비용 효율적인 단일 노드 미세조정이나 학습」에 알맞다고 적는다.

## 어디에 쓸까
- CleverAIFox/maat ADR-0011(학습 계획)의 클라우드 학습 비용. GPU 한 장(48GB)은 [[Gemma 4 미세조정 안내(Google)]]의 12B 전체 미세조정 약 80GB에 못 미치고, QLoRA 약 11GB는 넉넉하다. 4장(192GB)이면 80GB를 넘는다. 시간당 요금은 핵심 3(도쿄)을 쓰고, 다른 리전이면 같은 요금 데이터의 그 리전 파일을 본다.
- [[Together AI 미세조정 요금(Together)]]
- #171, #180
