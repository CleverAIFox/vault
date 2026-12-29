---
type: source
created: 2026-12-29
area: ["computing", "math"]
subject: ["ccs/human-centered-computing", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: book
url: https://clauswilke.com/dataviz/
creator: ["Claus O. Wilke"]
claim: "Fundamentals of Data Visualization은 양, 분포, 비율 같은 데이터 유형별 시각화 형태와 그 설계 원칙을 설명한다."
checked: 2026-12-29
---
# 데이터 시각화의 기초(Wilke)

> 한 줄 요약: Fundamentals of Data Visualization은 양, 분포, 비율 같은 데이터 유형별 시각화 형태와 그 설계 원칙을 설명한다.

## 출처
- Claus O. Wilke, Fundamentals of Data Visualization, O'Reilly Media, 2019
- 읽은 곳: https://clauswilke.com/dataviz/visualizing-amounts.html (6장), 2026-12-29 (2026-12-29 읽음)
- 무료 공개: 저자가 clauswilke.com/dataviz에 O'Reilly 출판본의 최종 교정 전 전체 원고를 CC BY-NC-ND 4.0으로 공개한다(사이트 첫 화면에 명시).

## 핵심
1. 6 Visualizing amounts; 6.1 Bar plots(https://clauswilke.com/dataviz/visualizing-amounts.html#bar-plots): 범주마다 0에서 시작해 그 범주의 정량 값까지 뻗는 막대를 하나씩 그려, 범주별 정량 값을 보여 주는 시각화다. 단순 막대 말고 묶은 막대와 쌓은 막대 같은 변형이 있다.
2. 22.1 Figure titles and captions(https://clauswilke.com/dataviz/figure-titles-captions.html#figure-titles-and-captions): 그림이 무엇에 관한 것이고 어떤 요점을 말하는지를 독자에게 정확히 전하는 그림의 제목으로, 한 그림에 하나만 두며 그림 표시 안에 넣거나 그림 아래 캡션의 첫 요소로 둔다.
3. 16.2 Visualizing the uncertainty of point estimates(https://clauswilke.com/dataviz/visualizing-uncertainty.html#visualizing-the-uncertainty-of-point-estimates): 표본을 써서 모집단을 기술하는 양(모수)의 참값을 짐작한 값이다.
4. 6.3 Dot plots and heatmaps; 5.1 Amounts(https://clauswilke.com/dataviz/visualizing-amounts.html#dot-plots-and-heatmaps): 범주마다 정해진 양을 x축이나 y축을 따라 알맞은 위치, 곧 막대라면 끝날 자리에 점을 찍어 나타내는 시각화로, 막대와 달리 축이 0에서 시작하지 않아도 된다.
5. 16.2 Visualizing the uncertainty of point estimates; 5.6 Uncertainty(https://clauswilke.com/dataviz/visualizing-uncertainty.html#visualizing-the-uncertainty-of-point-estimates): 바이올린 그림에 오차 막대를 더해, 몇몇 신뢰 수준의 정확한 범위와 불확실성 분포 전체를 함께 보이는 시각화다.
6. 2.1 Aesthetics and types of data, Table 2.1(https://clauswilke.com/dataviz/aesthetic-mapping.html#aesthetics-and-types-of-data): 날짜·시간 변수는 데이터 시각화에서 다루는 변수 유형의 하나로, 값이 특정한 날이나 시각, 또는 둘 다이거나 연도 없는 일반 날짜(7월 4일, 12월 25일 등)이다. 연속 척도나 이산 척도로 나타낼 수 있다.
7. 16 Visualizing uncertainty; 16.2 Visualizing the uncertainty of point estimates(https://clauswilke.com/dataviz/visualizing-uncertainty.html#visualizing-the-uncertainty-of-point-estimates): 오차 막대는 그래프에서 불확실성을 나타내는 방법의 하나로, 매개변수 추정값마다 표준편차, 표준오차, 신뢰구간 같은 양의 범위를 그려 여러 추정값의 불확실성을 한 그래프에 보인다.
8. 18 Handling overlapping points(https://clauswilke.com/dataviz/overlapping-points.html#overlapping-points): 겹침 처리 기법은 산점도에서 많은 점이 부분적으로나 완전히 겹쳐 그려지는 오버플로팅이 생길 때 쓰는 전략으로, 부분 투명도, 지터링, 2차원 히스토그램, 등고선이 있다.
9. 14 Visualizing trends; 14.2 Showing trends with a defined functional form(https://clauswilke.com/dataviz/visualizing-trends.html#showing-trends-with-a-defined-functional-form): 함수 곡선 적합은 데이터의 추세를 정하는 방법의 하나로, 정해진 함수 형태의 곡선을 데이터에 맞추고 그 맞춘 곡선을 그리는 것이다.
10. 16.2 Visualizing the uncertainty of point estimates(https://clauswilke.com/dataviz/visualizing-uncertainty.html#visualizing-the-uncertainty-of-point-estimates): 능선 그림(ridgeline plot) 아래에 오차 막대를 둔 시각화다.
11. 18.1 Partial transparency and jittering(https://clauswilke.com/dataviz/overlapping-points.html#partial-transparency-and-jittering): 점을 부분적으로 투명하게 그려, 겹친 점이 더 어둡게 보이고 점의 명암이 그 위치의 점 밀도를 나타내게 하는 처리다.
12. 18.1 Partial transparency and jittering(https://clauswilke.com/dataviz/overlapping-points.html#partial-transparency-and-jittering): 점마다 작은 흔들림(jitter)을 더해, 그래프의 메시지를 크게 왜곡하지 않고 겹친 점이 더 잘 보이게 하는 처리다.
13. 18.3 Contour lines(https://clauswilke.com/dataviz/overlapping-points.html#contour-lines): 그래프 영역 전체의 점 밀도를 추정하고 밀도가 다른 영역을 등고선으로 나타내는 처리다. 점 밀도가 x와 y 두 방향으로 천천히 바뀔 때 잘 맞는다.
14. 1 Introduction; 2 Visualizing data: Mapping data onto aesthetics(https://clauswilke.com/dataviz/aesthetic-mapping.html): 데이터 값을 결과 그래픽의 정량화할 수 있는 특징(미적 요소)에 대응시킨 그래픽으로, 무엇보다 데이터를 정확히 전해야 한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 5단계, 미룬 키워드).
- [[막대 그래프]], [[그림 제목]], [[추정치(통계)]], [[점 그래프]], [[눈 그림(데이터 시각화)]], [[날짜·시간 변수]], [[오차 막대]], [[겹침 처리 기법]], [[함수 곡선 적합]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[데이터 시각화]]
