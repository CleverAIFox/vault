---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["image input(OpenAI API)"]
en_label: "giving a model images as input (OpenAI API)"
definition: "OpenAI API의 Responses API에서 분석할 이미지를 모델에 주는 방식으로, 이미지 파일의 완전한 URL, Base64로 인코딩한 데이터 URL, Files API로 만든 파일 ID 가운데 하나로 준다."
scope_note: "한 요청의 content 배열에 이미지를 여럿 넣을 수 있고, 이미지도 토큰으로 세어 요금이 붙는다. OpenAI API에 한한다."
broader_generic: ["[[방법]]"]
derives_from: ["[[OpenAI 이미지와 비전 안내서(OpenAI)]]"]
---
# 이미지 입력 전달 방식(OpenAI API)

> 한 줄 요약: OpenAI API에 이미지를 URL, Base64 데이터 URL, 파일 ID로 넘기는 방식.

## 정의
- OpenAI API의 Responses API에서 분석할 이미지를 모델에 주는 방식으로, 이미지 파일의 완전한 URL, Base64로 인코딩한 데이터 URL, Files API로 만든 파일 ID 가운데 하나로 준다. [[OpenAI 이미지와 비전 안내서(OpenAI)]]의 「Analyze images > Giving a model images as input」 설명에서 정리함(https://developers.openai.com/api/docs/guides/images-vision#giving-a-model-images-as-input).

## 헷갈리는 것·비교
- 한 요청의 content 배열에 이미지를 여럿 넣을 수 있고, 이미지도 토큰으로 세어 요금이 붙는다. OpenAI API에 한한다.
- data URL 체계 자체(RFC 2397)와 다르다. 다른 LLM API의 이미지 입력 방식은 이 노트에 합치지 않는다.

## 관계
- 상위(종류): [[방법]]. 정의 견줌: 정의가 「…이미지를 모델에 주는 방식」이다. 뼈대는 「~하는 방법·방식」으로 정의된 노트를 방법의 종류로 둔다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `image-input-encoding`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
