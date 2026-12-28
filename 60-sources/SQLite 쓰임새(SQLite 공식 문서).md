---
type: source
created: 2026-12-28
area: [architecture]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.sqlite.org/whentouse.html
creator: ["SQLite"]
claim: SQLite는 클라이언트·서버 DB와 겨루지 않고 fopen()과 겨루며, 데스크톱 앱의 파일 형식으로 흔히 쓰인다. 네트워크 너머 여러 클라이언트, 많은 동시 쓰기, 아주 큰 데이터에는 클라이언트·서버 DB가 나을 수 있고, 네트워크 파일 시스템의 잠금은 믿기 어렵다.
checked: 2026-12-28
---
# SQLite 쓰임새(SQLite 공식 문서)

> 한 줄 요약: SQLite가 잘 맞는 곳과 클라이언트·서버 DB가 나은 곳을 SQLite 프로젝트가 직접 정리한 쪽.

## 출처
- SQLite, "Appropriate Uses For SQLite". 쪽 아래 갱신일 2025-05-31.
- 읽은 곳(2026-12-28, 보조 에이전트가 읽고 보고): https://www.sqlite.org/whentouse.html

## 핵심
1. 머리말: SQLite는 클라이언트·서버 DB와 겨루지 않는다. 겨루는 상대는 fopen()이다. 응용 프로그램과 기기에 들어가는 로컬 저장소로 본다.
2. 1절 「Application file format」: 데스크톱 앱의 디스크 파일 형식으로 흔히 쓰인다. 이때 저장 메뉴가 필요 없어지고, 다른 이름으로 저장은 백업 API로 만들 수 있다.
3. 2절 「Situations Where A Client/Server RDBMS May Work Better」: 네트워크 너머 여러 클라이언트가 같은 DB에 SQL을 보내는 경우, 쓰기가 많은 큰 웹사이트, 아주 큰 데이터(최대 281TB), 많은 동시 쓰기(한 순간에 쓰는 쪽은 하나, 읽는 쪽은 제한 없음).
4. 네트워크 파일 시스템: SQLite는 그 위에서도 돌지만, 많은 구현에서 파일 잠금이 버그가 있어 둘 이상이 같은 곳을 동시에 고치면 DB가 깨질 수 있고, SQLite가 이를 막을 수 없다고 적는다.
5. 3절의 점검표가 위 기준(동시 쓰기가 많은가, 데이터가 큰가 등)을 다시 묶는다.

## 어디에 쓸까
- ptah ADR-0009(DB는 맥 안의 SQLite 파일 하나)의 근거. 한 기기에서 한 사람이 쓰는 앱이 SQLite의 쓰임새에 맞는지, 클라이언트·서버 DB로 옮길 때의 기준이 무엇인지(CleverAIFox/ptah#40, vault#185).
- 함께 볼 것: [[로컬 우선 소프트웨어(Kleppmann)]].
