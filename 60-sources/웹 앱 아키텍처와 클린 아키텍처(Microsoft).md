---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
creator: [Microsoft]
claim: 전통적 N계층에서는 업무 논리가 데이터 접근에 컴파일 의존해 시험에 데이터베이스가 필요하다. 클린 아키텍처는 의존을 뒤집어 인프라와 UI가 애플리케이션 핵심에 의존하게 하고, 그래서 핵심을 따로 단위 시험할 수 있다.
checked: 2026-12-26
---
# 웹 앱 아키텍처와 클린 아키텍처(Microsoft)

> 한 줄 요약: 한 프로젝트 모놀리스, 전통적 N계층, 클린 아키텍처를 차례로 놓고, 의존 방향을 뒤집는 클린 아키텍처를 작지 않은 모놀리스의 구조로 권하는 Microsoft 문서다.

## 출처
- 저자·기관: Microsoft Learn. 전자책 『Architect Modern Web Applications with ASP.NET Core and Azure』의 장 「Common web application architectures」. 개별 저자 이름은 이 페이지에 없다.
- 날짜: 페이지 정보의 갱신일 2026-12-04
- 읽은 곳: https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures (공식 문서, 2026-12-26). 페이지 전체를 읽었다. 그림(5-1~5-14)의 그림 자체는 보지 않고 설명 글만 읽었다.

## 핵심
1. 전통적 N계층(UI, BLL, DAL)의 단점: "compile-time dependencies run from the top to the bottom." 그래서 가장 중요한 논리를 가진 BLL이 데이터 접근 세부에 의존하고, 업무 논리 시험에 시험용 데이터베이스가 자주 필요하다(「Traditional "N-Layer" architecture applications」).
2. 클린 아키텍처는 의존을 뒤집는다. "infrastructure and implementation details depend on the Application Core." 핵심에 추상(인터페이스)을 두고 Infrastructure 계층이 구현한다. 이 구조는 육각형 아키텍처, 포트와 어댑터, 양파 아키텍처, 클린 아키텍처로 불려 왔다고 적는다(「Clean architecture」).
3. 핵심이 인프라에 의존하지 않으므로 핵심의 자동 단위 시험이 쉽다. 문서는 ASP.NET Core의 의존성 주입 지원 때문에 이 구조가 "the most appropriate way to structure non-trivial monolithic applications"라고 적는다(「Clean architecture」).

## 절별 요약
- 한 프로젝트 모놀리스: 폴더로 관심사를 나누지만, 커지면 어느 폴더의 클래스가 어느 것에 의존해야 하는지 드러나지 않아 스파게티 코드로 가기 쉽다.
- 계층: 어느 계층이 어느 계층과 대화할지 제한해 바꿈의 영향을 줄이고, 시험 때 가짜 구현으로 갈아 끼울 수 있게 한다. 계층은 논리 분리이고, 물리적으로 나누면 티어라고 부른다. N계층 앱을 티어 하나에 배포하는 일이 흔하다.
- 클린 아키텍처의 코드 배치: Application Core(엔터티, 집합체, 인터페이스, 도메인 서비스 등), Infrastructure(EF Core, 저장소 구현, 인프라 서비스), UI. UI는 Core의 인터페이스로만 인프라와 대화하고, 구현 연결은 합성 루트(composition root)에서 한다. 의존성 주입 설정 때문에 UI가 Infrastructure를 참조해야 할 수 있지만, 실제 참조는 합성 루트에만 두라고 한다.
- 모놀리스와 컨테이너: 일부 부품만 확장이 필요해도 전체를 복제해야 하고, 한 부품을 바꿔도 전체를 다시 시험·배포해야 하는 단점을 든다. 반대로 기능 경계가 아직 드러나지 않았거나 전체 복제로 충분하면 서비스로 나누는 이득이 작고, 처음엔 모놀리스로 시작해 나중에 일부를 떼어 낼 수 있다고 적는다.

## 내 생각
- .NET과 Azure를 쓰는 사례를 위한 공급사 문서다. 효과를 잰 수치는 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
