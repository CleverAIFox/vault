---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["EL 기본 객체", "EL implicit objects", "pageContext(EL 암시적 객체)", "pageContext", "pageScope(EL 암시적 객체)", "pageScope", "requestScope(EL 암시적 객체)", "requestScope", "sessionScope(EL 암시적 객체)", "sessionScope", "applicationScope(EL 암시적 객체)", "applicationScope", "param(EL 암시적 객체)", "param", "paramValues(EL 암시적 객체)", "paramValues", "header(EL 암시적 객체)", "header", "headerValues(EL 암시적 객체)", "headerValues", "cookie(EL 암시적 객체)", "initParam(EL 암시적 객체)", "initParam"]
en_label: "implicit objects (EL)"
definition: "JSP 페이지에서 쓰는 EL 식이 쓸 수 있는 객체들로, 늘 정해진 이름으로 쓸 수 있다."
broader_generic: ["[[객체]]"]
derives_from: ["[[Jakarta Pages 명세 3.1(Eclipse Foundation)]]"]
---
# EL 암시적 객체(Jakarta Pages)

> 한 줄 요약: JSP의 EL 식에서 정해진 이름으로 늘 쓸 수 있는 객체들이다.

## 정의
- JSP 페이지에서 쓰는 EL 식이 쓸 수 있는 객체들로, 늘 정해진 이름으로 쓸 수 있다. [[Jakarta Pages 명세 3.1(Eclipse Foundation)]]의 「2.4. Implicit Objects」 항목을 우리말로 옮겼다(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2).

## 헷갈리는 것·비교
- 같은 명세 1.8.3절의 암시적 객체는 스크립팅 변수로 쓰는 JSP 암시적 객체(out 등)로, EL 암시적 객체와 목록이 다르다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| pageContext(EL 암시적 객체) | pageContext | PageContext 객체다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| pageScope(EL 암시적 객체) | pageScope | 페이지 범위 속성 이름을 그 값에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| requestScope(EL 암시적 객체) | requestScope | 요청 범위 속성 이름을 그 값에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| sessionScope(EL 암시적 객체) | sessionScope | 세션 범위 속성 이름을 그 값에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| applicationScope(EL 암시적 객체) | applicationScope | 애플리케이션 범위 속성 이름을 그 값에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| param(EL 암시적 객체) | param | 매개변수 이름을 하나의 String 매개변수 값(ServletRequest.getParameter(String name) 호출로 얻음)에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| paramValues(EL 암시적 객체) | paramValues | 매개변수 이름을 그 매개변수의 모든 값을 담은 String[](ServletRequest.getParameterValues(String name) 호출로 얻음)에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| header(EL 암시적 객체) | header | 헤더 이름을 하나의 String 헤더 값(HttpServletRequest.getHeader(String name) 호출로 얻음)에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| headerValues(EL 암시적 객체) | headerValues | 헤더 이름을 그 헤더의 모든 값을 담은 String[](getHeaders(String) 호출로 얻음)에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| cookie(EL 암시적 객체) | cookie | 쿠키 이름을 하나의 Cookie 객체에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |
| initParam(EL 암시적 객체) | initParam | 컨텍스트 초기화 매개변수 이름을 그 String 매개변수 값(ServletContext.getInitParameter(String name) 호출로 얻음)에 대응시키는 Map이다. | [[Jakarta Pages 명세 3.1(Eclipse Foundation)]] 「2.4. Implicit Objects」 https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2 |  |

## 관계
- 상위(종류): [[객체]]. 정의 견줌: 정의가 EL 식이 쓸 수 있는 「객체들」이라 적어 상위어가 객체다. 객체 노트는 언어 일반의 뜻으로 쓴다(vault#214).

## 키워드 출처
- vault#36 교안 키워드 `el-implicit-objects`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
