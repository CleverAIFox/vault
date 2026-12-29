---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computer-systems-organization"]
tags: []
alt_labels: ["AWS 리전", "AWS Region", "Region(AWS)"]
en_label: "AWS Region"
definition: "서로 떨어진 지리적 영역으로, 리전마다 다른 리전과 격리되도록 설계되어 있으며 그 안에 여러 개의 격리된 위치인 가용 영역을 둔다."
scope_note: "AWS는 리전 사이에 자원을 자동으로 복제하지 않는다. 쓸 수 있는 리전은 계정 유형에 따라 다르다."
no_broader: "상위가 될 개념 노트가 없다: 정의의 상위어 「지리적 영역」을 다룬 노트가 없다."
related: ["[[가용성]]"]
derives_from: ["[[EC2 리전과 영역(AWS)]]"]
---
# 리전(AWS)

> 한 줄 요약: AWS 자원이 실제로 놓이는, 서로 격리된 지리적 지역.

## 정의
- 서로 떨어진 지리적 영역으로, 리전마다 다른 리전과 격리되도록 설계되어 있으며 그 안에 여러 개의 격리된 위치인 가용 영역을 둔다. [[EC2 리전과 영역(AWS)]]의 「Regions and Zones」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-regions).

## 헷갈리는 것·비교
- AWS는 리전 사이에 자원을 자동으로 복제하지 않는다. 쓸 수 있는 리전은 계정 유형에 따라 다르다.

## 관계
- 관련: [[가용성]]. 정의 견줌: 리전 사이의 격리는 장애 허용과 안정성을 높이려는 설계이다.
- 상위 없음: 상위가 될 개념 노트가 없다: 정의의 상위어 「지리적 영역」을 다룬 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `aws-region`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
