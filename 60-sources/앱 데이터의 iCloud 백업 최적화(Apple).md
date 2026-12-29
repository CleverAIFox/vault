---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: [company/apple]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup
creator: ["Apple"]
claim: Apple 플랫폼에서 시스템은 앱 컨테이너의 tmp와 Library/Caches를 주기적으로 비우므로, 그곳에는 지워져도 앱이 다시 만들 수 있는 데이터만 둔다.
checked: 2026-12-29
---
# 앱 데이터의 iCloud 백업 최적화(Apple)

> 한 줄 요약: 시스템이 지워도 앱이 다시 만들 수 있는 데이터(purgeable data)만 tmp와 Library/Caches에 두라는 Apple 개발자 문서다. 2018년 보관 문서도 같은 말을 한다.

## 출처
- 저자·기관: Apple
- 판/날짜: 현행 문서 「Optimizing Your App's Data for iCloud Backup」(Foundation, 쪽에 날짜 없음, 확인 필요). 보관 문서 「File System Programming Guide」의 「File System Basics」(Documentation Archive, Updated: 2018-04-09).
- 읽은 곳: https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup (쪽이 자바스크립트를 요구해, 쪽 안의 「View Markdown」 링크 https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup.md 로 읽음; Exclude Purgeable Data, Mark Nonpurgeable Data as Excludable 절), https://developer.apple.com/documentation/foundation/filemanager/searchpathdirectory/cachesdirectory.md, https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html (Table 1-1, Where You Should Put Your App's Files, Table 1-3) (2026-12-29 읽음)
- 종류: 공식 문서. 더 좋은 자료: 원자료다. 과제가 든 보관 문서(2018)보다 현행 문서를 앞에 두고, 보관 문서는 더 자세한 조건(iOS 5.0, 앱이 도는 동안)의 근거로만 쓴다.

## 핵심
1. 지울 수 있는 데이터(purgeable data)는 시스템이 지워도 앱 실행에 영향이 없고 앱이 필요하면 다시 만들 수 있는 데이터다. 예: 큰 그림의 미리보기(Exclude Purgeable Data).
2. 앱 컨테이너에서 지울 수 있는 데이터를 둘 곳은 /tmp와 /Library/Caches 둘이다. 시스템이 이 폴더를 주기적으로 비우므로 iCloud 백업은 기본으로 이 둘을 뺀다(Exclude Purgeable Data).
3. 이 폴더를 지울 수 없는 데이터를 백업에서 빼는 데 쓰지 않는다. 지울 수 없는 데이터(사용자가 만든 데이터나 앱이 예상대로 돌려면 필요한 데이터)를 백업에서 빼려면 isExcludedFromBackup을 켠다(Exclude Purgeable Data, Mark Nonpurgeable Data as Excludable).
4. isExcludedFromBackup은 시스템에 주는 안내일 뿐, 백업이나 복원된 기기에 그 항목이 나타나지 않음을 보장하지 않는다. 어떤 파일 작업은 이 값을 되돌릴 수 있어 저장할 때마다 다시 켠다(Mark Nonpurgeable Data as Excludable).
5. FileManager.SearchPathDirectory.cachesDirectory는 「버릴 수 있는 캐시 파일(Library/Caches)」이다(cachesDirectory).
6. 보관 문서: Caches는 앱이 쉽게 다시 만들 수 있는 지원 파일을 쓰는 곳이다. iOS 2.2부터 백업되지 않고, 기기 전체 복원 때 지워진다. iOS 5.0부터 디스크가 아주 모자라면 드물게 Caches를 지울 수 있고, 앱이 도는 동안에는 지우지 않는다. 복원만이 Caches가 지워지는 조건은 아니다(Table 1-3).
7. 보관 문서: 앱 지원 파일은 Library/Application Support/에 두며 기본으로 백업된다. 시스템은 Caches/를 지워 공간을 낼 수 있으니 앱은 그 파일을 다시 만들거나 내려받을 수 있어야 한다(Where You Should Put Your App's Files).

## 어디에 쓸까
- vault#239 자료 노트(Apple File System Programming Guide 대신 현행 문서). 실패 기록 「진행 기록을 비워지는 폴더(Caches)에 둠」의 근거: 다시 만들 수 없는 진행 기록은 Caches에 두면 안 된다.
