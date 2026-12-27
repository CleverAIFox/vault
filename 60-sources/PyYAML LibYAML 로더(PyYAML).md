---
type: source
created: 2026-12-26
area: [construction, security]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://pyyaml.org/wiki/PyYAMLDocumentation
creator: [PyYAML]
claim: PyYAML의 CLoader, CSafeLoader, CBaseLoader는 LibYAML로 쓴 C 판이라 순수 파이썬 판보다 훨씬 빠르지만 LibYAML 바인딩을 빌드했을 때만 있으며, 믿을 수 없는 입력에는 Loader가 아닌 SafeLoader 계열을 써야 한다.
checked: 2026-12-26
---
# PyYAML LibYAML 로더(PyYAML)

> 한 줄 요약: PyYAML 공식 위키 문서에서 C 로더(LibYAML 바인딩)와 안전한 로더를 다룬 부분이다.

## 출처
- 저자·기관: PyYAML 프로젝트, pyyaml.org 위키 "PyYAML Documentation"
- 판: 쪽에 날짜가 없다. 설치 절은 소스 패키지를 PyYAML-5.1로 적는다. PyPI의 최신판은 6.0.5(2026-12-15 올림)이므로 문서가 최신판보다 오래됐다.
- 읽은 곳: 위 URL의 Installation, Tutorial > Loading YAML, Reference > Loader 절(2026-12-26). 나머지 Reference는 훑어만 봤다.

## 핵심
1. LibYAML 바인딩은 "much faster than the pure Python version"이다. 쓰려면 LibYAML을 설치하고 `--with-libyaml`로 바인딩을 빌드한다(Installation).
2. 권하는 쓰는 법: `from yaml import CLoader as Loader, CDumper as Dumper`를 try로 시도하고, ImportError면 `Loader`, `Dumper`로 물러선다. 순수 파이썬 판과 LibYAML 판 사이에는 "subtle (but not really significant) differences"가 있다(Installation).
3. `CLoader`, `CSafeLoader`, `CBaseLoader`는 위 클래스의 C 판이고 LibYAML 바인딩을 빌드했을 때만 있다. `Loader`는 임의의 파이썬 객체를 만들 수 있어 믿을 수 없는 문서에 안전하지 않고, `SafeLoader`는 표준 태그만 받아 "probably safe"하다(Reference > Loader).

## 세부
- `yaml.load`는 `pickle.load`만큼 강력해 임의의 파이썬 함수를 부를 수 있으니 믿을 수 없는 입력에 쓰지 말고 `yaml.safe_load`를 보라고 경고한다(Tutorial > Loading YAML).
- `safe_load`, `safe_load_all`은 `SafeLoader`를 쓴다.
- `BaseLoader`는 태그를 풀지 않고 리스트, 딕셔너리, 유니코드 문자열만 만든다.
- 덤퍼도 같은 짝이 있다: `CDumper`, `CSafeDumper`, `CBaseDumper`.

## 내 생각
- 믿을 수 없는 입력을 빠르게 읽으려면 `CSafeLoader`를 쓰고, 없으면 `SafeLoader`로 물러서는 조합이 문서의 두 권고(속도, 안전)를 함께 지킨다. 문서의 예시는 `CLoader`(안전하지 않은 쪽)를 쓰므로 그대로 옮기면 안 된다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0011(검사의 때와 자리). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
