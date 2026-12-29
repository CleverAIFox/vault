---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "package.json"
definition: "프로젝트가 의존하는 패키지를 나열하고, 프로젝트가 쓸 수 있는 패키지 버전을 유의적 버전 규칙으로 지정하며, 빌드를 재현할 수 있게 해 다른 개발자와 나누기 쉽게 하는 파일이다."
broader_generic: ["[[파일]]"]
related: ["[[npx]]", "[[JSON]]"]
derives_from: ["[[npm 문서(npm)]]"]
---
# package.json

> 한 줄 요약: npm 프로젝트의 의존 패키지와 버전을 적는 파일.

## 정의
- 프로젝트가 의존하는 패키지를 나열하고, 프로젝트가 쓸 수 있는 패키지 버전을 유의적 버전 규칙으로 지정하며, 빌드를 재현할 수 있게 해 다른 개발자와 나누기 쉽게 하는 파일이다. [[npm 문서(npm)]]의 「Creating a package.json file」 항목을 우리말로 옮겼다(https://docs.npmjs.com/creating-a-package-json-file).

## 관계
- 관련: [[npx]]. 자료: 같은 문서가 실행할 명령 이름을 정할 때 패키지의 package.json에 있는 bin 필드를 본다고 적는다.
- 관련: [[JSON]]. 자료: npm의 package.json 문서가 이 파일은 JavaScript 객체 리터럴이 아니라 실제 JSON이어야 한다고 적는다(https://docs.npmjs.com/cli/v11/configuring-npm/package-json).
- 상위(종류): [[파일]]. 정의 견줌: 정의가 「…나누기 쉽게 하는 파일이다」로 끝나 상위어가 파일이다.

## 키워드 출처
- vault#36 교안 키워드 `package-json`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
