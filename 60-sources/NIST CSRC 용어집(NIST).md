---
type: source
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
dc_type: Collection
access: public
basis: definition
source_kind: standard
url: https://csrc.nist.gov/glossary
creator: ["NIST Computer Security Resource Center"]
claim: NIST CSRC 용어집은 FIPS, NIST SP, CNSSI 같은 표준 문서의 보안 용어 정의를 모아 용어마다 출처 문서와 함께 싣는다.
checked: 2026-12-30
---
# NIST CSRC 용어집(NIST)

> 한 줄 요약: NIST 보안 표준들의 용어 정의를 한곳에 모은 용어집. 용어마다 정의가 여럿이고, 정의마다 출처 표준이 붙는다.

## 출처
- NIST Computer Security Resource Center, Glossary. 용어 쪽 주소는 https://csrc.nist.gov/glossary/term/<용어> 꼴이다. 개념 노트에는 용어 쪽에서 맨 앞에 실린 정의와 그 출처 표준을 적는다.
- 읽은 곳: 용어별 쪽(2026-12-28, 보조 에이전트가 읽고 보고). 「signature-based detection」 쪽은 없었다(404).
- 읽은 곳: 아래 각 용어 쪽(2026-12-29 직접 받아 읽음). NIST SP 800-113 원문(https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-113.pdf) 3.3절도 읽음(2026-12-29).

## 핵심
1. authentication (FIPS 200): 사용자, 프로세스, 장치의 신원을 확인하는 일. 흔히 자원 접근을 허락하기 전에 거친다.
2. authorization (CNSSI 4009-2022): 사용자, 프로그램, 프로세스에 주어진 접근 권한, 또는 그 권한을 주는 행위.
3. information security (FIPS 200, 44 U.S.C. 3542): 기밀성, 무결성, 가용성을 제공하려고 정보와 정보 시스템을 허락 없는 접근, 사용, 공개, 방해, 변경, 파괴에서 보호하는 일.
4. integrity (FIPS 200, 44 U.S.C. 3542): 정보가 부당하게 고쳐지거나 파괴되지 않게 지키는 것. 정보의 부인 방지와 진본성 보장을 포함한다.
5. availability (FIPS 200, 44 U.S.C. 3542): 정보에 제때, 믿을 수 있게 접근하고 쓸 수 있도록 보장하는 것.
6. confidentiality (FIPS 200, 44 U.S.C. 3542): 정보 접근과 공개에 대해 허락된 제한을 지키는 것. 개인 프라이버시와 독점 정보를 보호하는 수단을 포함한다.
7. vulnerability (FIPS 200): 위협 출처가 악용하거나 건드릴 수 있는 정보 시스템, 보안 절차, 내부 통제, 구현의 약점.
8. threat (FIPS 200): 허가 없는 접근, 파괴, 공개, 정보 변경, 서비스 거부로 정보 시스템을 거쳐 조직의 운영(임무, 기능, 이미지, 평판), 자산, 개인에 나쁜 영향을 줄 가능성이 있는 모든 상황이나 사건. 위협 출처가 특정 취약점을 악용하는 데 성공할 가능성도 뜻한다.
9. risk (CNSSI 4009-2022): 어떤 주체가 잠재적인 상황이나 사건으로 위협받는 정도를 재는 척도. 보통 그 일이 일어났을 때의 나쁜 영향과 일어날 가능성의 함수다.
10. asset (CNSSI 4009-2022): 서비스나 능력을 제공하는, 구별할 수 있는 실체. 사람, 물리적 실체, 정보 시스템이 자산이 될 수 있다.
11. firewall (NIST SP 800-12 Rev. 1): 지역 보안 정책에 따라 네트워크 사이의 접근을 제한하는 관문.
12. phishing (NIST SP 800-12 Rev. 1, RFC 4949): 전자우편이나 웹사이트에서 정당한 업체나 믿을 만한 사람을 사칭한 거짓 권유로 은행 계좌 번호 같은 민감한 데이터를 얻으려는 수법.
13. asymmetric cryptography (FIPS 204): 따로 떨어진 두 키를 쓰는 암호. 한 키로 데이터를 암호화하거나 서명하고, 다른 키로 복호화하거나 서명을 검증한다.
14. least privilege (CNSSI 4009-2022): 시스템이 사용자(또는 사용자를 대신하는 프로세스)의 접근 권한을 맡은 일에 필요한 만큼으로만 제한해야 한다는 보안 원칙.
15. sandbox (CNSSI 4009-2022): 모바일 코드 같은 악성일 수 있는 소프트웨어가 허가받은 것 외의 시스템 자원에 접근하지 못하게 막는, 제한되고 통제된 실행 환경.
16. cyber attack (CNSSI 4009-2022, DoD JP 3-12): 사이버 공간에서 눈에 띄는 거부 효과(성능 저하, 방해, 파괴)를 내거나, 물리 영역의 거부로 이어지는 조작을 하는 행동. 이 정의는 이를 화력(fires)의 한 형태로 본다.
17. multifactor authentication (CNSSI 4009-2022): 서로 다른 둘 이상의 요소로 하는 인증. 요소는 아는 것(비밀번호 등), 가진 것(토큰 등), 그 사람인 것(생체 정보)이다.
18. database (NISTIR 7693): 전통적인 관계형 데이터베이스 시스템일 수도 아닐 수도 있는, 정보나 데이터의 저장소. 이 쪽은 맨 앞 정의(NIST SP 800-82r3, 공장 제어 시스템의 정보 저장소)가 좁아 두 번째 정의를 쓴다. 2026-12-28 용어 쪽을 직접 받아 읽었다(vault#214).
19. cryptography (CNSSI 4009-2022)(https://csrc.nist.gov/glossary/term/cryptography): 평문 정보를 알아볼 수 없게 만들고 암호화된 정보를 다시 알아볼 수 있는 꼴로 되돌리는 원리, 수단, 방법에 관한 기술 또는 과학이다.
20. threat actor (NIST SP 800-150)(https://csrc.nist.gov/glossary/term/threat_actor): 위협을 가하는 개인이나 집단이다.
21. False Positive (NIST SP 800-86)(https://csrc.nist.gov/glossary/term/false_positive): 정상 활동을 악성으로 잘못 분류하는 일이다.
22. privacy (NIST SP 800-130, via NIST SP 1800-10B)(https://csrc.nist.gov/glossary/term/privacy): 어떤 실체에 관한 특정 정보의 기밀성과 그 정보에 대한 접근이 보호된다는 보증이다.
23. software (CNSSI 4009-2022, from IETF RFC 4949 Ver 2)(https://csrc.nist.gov/glossary/term/software): 컴퓨터 하드웨어에 저장되어 그것으로 실행되는 컴퓨터 프로그램과, 역시 하드웨어에 저장되는 관련 데이터로서, 실행 중에 동적으로 쓰이거나 바뀔 수 있는 것이다.
24. generative artificial intelligence(https://csrc.nist.gov/glossary/term/generative_artificial_intelligence): 입력 데이터의 구조와 특성을 흉내 내어 파생된 합성 콘텐츠를 만들어 내는 AI 모델의 부류다. 그 콘텐츠에는 이미지, 영상, 소리, 글과 다른 디지털 콘텐츠가 들어갈 수 있다.
25. impact(https://csrc.nist.gov/glossary/term/impact): 정보나 정보 시스템의 기밀성, 무결성, 가용성을 잃었을 때 조직의 운영, 조직의 자산, 개인, 다른 조직, 국가(미국의 국가 안보 이익 포함)에 미치는 결과다.
26. pseudorandom (FIPS 186-5)(https://csrc.nist.gov/glossary/term/pseudorandom): 과정이나 그 과정이 만든 데이터가, 결과는 결정적이면서도 과정의 내부 동작이 관찰에서 숨겨져 있는 한 사실상 무작위일 때 이를 의사 무작위라고 한다.
27. bit (FIPS 197)(https://csrc.nist.gov/glossary/term/bit): 0 또는 1인 이진 숫자다.
28. standards developing organization (NISTIR 8074 Vol. 2)(https://csrc.nist.gov/glossary/term/standards_developing_organization): 참여자 사이의 합의를 이루는 여러 방법으로 표준을 개발하고 승인하는 조직이다.
29. Cloud Provider (NIST SP 500-292, NISTIR 8006)(https://csrc.nist.gov/glossary/term/cloud_provider): 관심 있는 당사자들이 서비스를 쓸 수 있게 하는 책임을 지는 개체(개인이나 조직)다.
30. privilege, CNSSI 4009-2022 (NIST SP 800-162에서 고쳐 씀)(https://csrc.nist.gov/glossary/term/privilege): 실체에 주어지면, 그렇지 않으면 제한되는 객체, 상태, 자원에 그 실체가 접근하거나 인가받을 수 있게 하는 권리다.
31. attack, CNSSI 4009-2022 (NIST IR 8401에서 인용)(https://csrc.nist.gov/glossary/term/attack): 정보 시스템 자원이나 정보 자체를 수집하거나, 방해하거나, 거부하거나, 저하시키거나, 파괴하려 하는 모든 종류의 악의적 활동이다.
32. installation (NISTIR 8011 Vol. 3)(https://csrc.nist.gov/glossary/term/installation): 설치 프로그램을 실행해 소프트웨어를 적재하는 것, 운영체제의 소프트웨어 디렉터리에 소프트웨어를 올리는 것, 설치 프로그램이나 디렉터리 등록 없이 실행 가능한 소프트웨어를 실행할 수 있는 매체에 두는 것, 그 밖에 실행 가능한 소프트웨어 파일을 CPU에 적재할 수 있게 하는 모든 동작(소프트웨어를 내려받는 웹사이트 열람, 첨부 파일 열기 등) 가운데 어느 하나다.
33. fault tolerance, CNSSI 4009-2022(NIST SP 1500-1r2에서 고쳐 씀)(https://csrc.nist.gov/glossary/term/fault_tolerance): 시스템의 구성 요소 하나 이상이 실패해도 시스템이 계속 돌아가는 능력이다. 같은 쪽의 다른 정의(NISTIR 8202)는 구성 요소가 실패해도 제대로 동작하게 하는 시스템의 성질이라고 적는다.
34. fault tolerant, NIST SP 800-160 Vol. 2 Rev. 1(NIST SP 800-82r3에서)(https://csrc.nist.gov/glossary/term/fault_tolerant): 시스템에 대해, 하드웨어나 소프트웨어 결함이 있어도 맡은 기능을 계속 올바르게 실행하는 능력을 내장한 것이다.
35. high availability, NIST SP 800-113(https://csrc.nist.gov/glossary/term/high_availability): 장치나 구성 요소가 멈춘 동안에도 가용성을 보장하는 장애 조치(failover) 기능이다. 이 정의는 SP 800-113 3.3절이 SSL VPN 제품의 흔한 기능을 나열하며 적은 것이다. 같은 절은 확장성이 여러 SSL VPN 장치에 부하를 나눠 고가용성과 함께 묶이는 일이 많다고 적는다. 일반 정의가 아니라 SSL VPN 맥락의 정의다.
36. codec (NIST SP 800-58)(https://csrc.nist.gov/glossary/term/codec): 아날로그 음성을 디지털 데이터로 바꾸고 다시 되돌리며, 더 효율적인 전송을 위해 데이터를 압축하고 풀기도 하는 코더·디코더(coder/decoder)다. 줄임말 풀이는 Coder Decoder, Coder-Decoder(NIST SP 800-72). 같은 날 sampling_rate, bit_rate, lossy_compression, lossless_compression, compression, data_compression, sample_rate, encoding, bitrate, data_rate, transmission_rate 쪽은 404였다(2026-12-29, vault#248).
37. cryptographic erase, NIST SP 800-88r2(https://csrc.nist.gov/glossary/term/cryptographic_erase): 암호화된 대상 데이터의 기밀성을 지키는 키 하나 이상에 키 소거를 적용해 복호화된 대상 데이터의 복구를 불가능하게 하는 제거(purge) 소거 기법이다. 줄임말 CE. 출처는 NIST SP 800-88r2 하나다(2026-12-30 읽음).

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[인증]], [[인가]], [[정보 보안]], [[무결성]], [[가용성]], [[기밀성]], [[취약점]], [[위협]], [[보안 위험]], [[자산(보안)]], [[방화벽]], [[피싱]], [[공개키 암호]], [[최소 권한 원칙]], [[샌드박스]], [[사이버 공격]], [[다중 인증]], [[데이터베이스]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[암호학]], [[위협 행위자]], [[오탐]], [[프라이버시]], [[소프트웨어]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[생성형 AI]], [[영향(보안)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[의사 무작위]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[비트]], [[표준 개발 기구]], [[클라우드 제공자]]
- vault#36 뼈대에서 정의 근거로 더 쓴 개념 노트: [[권한]], [[공격]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[소프트웨어 설치]]
- vault#248에서 범위 주석으로 쓴 개념 노트: [[코덱]](정의는 ITU-T G.701에서 가져오고, 이 항목은 음성 통신 쪽의 뜻으로 견준다).
- 정의 근거로 더 쓴 개념 노트: [[암호 소거]](2026-12-30).
