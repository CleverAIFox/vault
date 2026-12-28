---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://jakarta.ee/specifications/pages/3.1/
creator: ["Jakarta Pages Team"]
claim: "JSP 페이지의 문법과 의미, EL 식에서 쓰는 암시적 객체를 정의한다."
checked: 2026-12-28
---
# Jakarta Pages 명세 3.1(Eclipse Foundation)

> 한 줄 요약: JSP 페이지의 문법과 의미, EL 식에서 쓰는 암시적 객체를 정의한다.

## 출처
- Jakarta Server Pages Specification 3.1
- 읽은 곳: https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html 2026-12-28 (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): JSP 페이지에서 쓰는 EL 식이 쓸 수 있는 객체들로, 늘 정해진 이름으로 쓸 수 있다.
2. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): PageContext 객체다.
3. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 페이지 범위 속성 이름을 그 값에 대응시키는 Map이다.
4. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 요청 범위 속성 이름을 그 값에 대응시키는 Map이다.
5. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 세션 범위 속성 이름을 그 값에 대응시키는 Map이다.
6. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 애플리케이션 범위 속성 이름을 그 값에 대응시키는 Map이다.
7. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 매개변수 이름을 하나의 String 매개변수 값(ServletRequest.getParameter(String name) 호출로 얻음)에 대응시키는 Map이다.
8. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 매개변수 이름을 그 매개변수의 모든 값을 담은 String[](ServletRequest.getParameterValues(String name) 호출로 얻음)에 대응시키는 Map이다.
9. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 헤더 이름을 하나의 String 헤더 값(HttpServletRequest.getHeader(String name) 호출로 얻음)에 대응시키는 Map이다.
10. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 헤더 이름을 그 헤더의 모든 값을 담은 String[](getHeaders(String) 호출로 얻음)에 대응시키는 Map이다.
11. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 쿠키 이름을 하나의 Cookie 객체에 대응시키는 Map이다.
12. 2.4. Implicit Objects(https://jakarta.ee/specifications/pages/3.1/jakarta-server-pages-spec-3.1.html#implicit-objects-2): 컨텍스트 초기화 매개변수 이름을 그 String 매개변수 값(ServletContext.getInitParameter(String name) 호출로 얻음)에 대응시키는 Map이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[EL 암시적 객체(Jakarta Pages)]]
