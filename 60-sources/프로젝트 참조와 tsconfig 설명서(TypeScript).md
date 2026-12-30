---
type: source
created: 2026-12-30
area: [configuration, construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.typescriptlang.org/docs/handbook/project-references.html
creator: ["TypeScript 프로젝트(Microsoft)"]
claim: "tsc는 --build 없이는 참조한 프로젝트를 빌드하지 않고, files를 주면 include의 기본값이 빈 목록이므로, 루트가 빈 files와 references만 둔 구성에서는 --build(-b)로 돌려야 참조한 프로젝트를 검사·빌드한다."
checked: 2026-12-30
---
# 프로젝트 참조와 tsconfig 설명서(TypeScript)

> 한 줄 요약: TypeScript 공식 핸드북의 「Project References」와 TSConfig 참조의 루트 필드(files, include, references)는, 참조를 따라 빌드하는 것은 `tsc --build`뿐이고 빈 `files`를 준 구성은 프로그램에 파일을 넣지 않는다고 정한다.

## 출처
- 저자·기관: TypeScript 프로젝트(Microsoft)
- 판/날짜: Project References 쪽과 Compiler Options 쪽 아래에 「Last updated: Dec 28, 2026」이 적혀 있다.
- 읽은 곳(2026-12-30 읽음):
  - https://www.typescriptlang.org/docs/handbook/project-references.html (What is a Project Reference, Build Mode for TypeScript, Overall Structure)
  - https://www.typescriptlang.org/tsconfig/ (Root Fields의 files, include, references)
  - https://www.typescriptlang.org/docs/handbook/compiler-options.html (--build, --noEmit)
- 종류: 공식 문서. 더 좋은 자료: 원자료다(컴파일러를 만든 프로젝트의 문서).

## 핵심
1. 호환을 위해, `tsc`는 「will _not_ automatically build dependencies unless invoked with the `--build` switch」(Project References). 참조한 프로젝트를 가져올 때는 그 출력 선언 파일(`.d.ts`)을 읽는다.
2. `tsc --build`(줄여 `tsc -b`)는 참조한 프로젝트를 모두 찾고, 최신인지 보고, 낡은 것을 올바른 순서로 빌드한다(Build Mode for TypeScript).
3. 「solution」 `tsconfig.json`은 말단 프로젝트들을 `references`로만 가리키고 `files`를 빈 배열로 둔다. 그러지 않으면 같은 파일을 두 번 컴파일한다. 3.0부터는 참조가 하나 이상 있으면 빈 `files`가 오류가 아니다. 루트에서 `tsc -b`를 돌리면 참조한 하위 프로젝트를 의존 순서대로 빌드한다(Overall Structure).
4. `files`는 프로그램에 넣을 파일의 허용 목록이다. `include`의 기본값은 `files`를 주면 `[]`, 아니면 `**/*`다(TSConfig Root Fields). 따라서 빈 `files`만 둔 루트를 `--build` 없이 컴파일하면 프로그램에 넣을 파일이 없다. 이것은 두 정의에서 이끈 것이다. 문서가 이 경우를 따로 적지는 않는다.
5. `--build`는 하나 이상의 프로젝트와 그 의존을 낡았으면 빌드한다. `--noEmit`는 컴파일에서 파일을 내보내지 않는다(Compiler Options). 두 옵션을 함께 쓰는 것에 대해서는 이 세 쪽에 설명이 없다(확인 필요). `tsc -b`는 모든 프로젝트에 `noEmitOnError`가 켜진 것처럼 동작한다(Project References).

## 어디에 쓸까
- 실패 기록 [[타입 검사가 아무 파일도 보지 않아 화면 오류가 main에 남음]]: Vite처럼 루트가 빈 `files`와 `references`만 둔 구성에서 `tsc --noEmit`가 아무것도 검사하지 않은 까닭(핵심 1, 3, 4).
