"""Build price tables (Figma 223:90754 layout) for all-products-summary.md.
Numbers follow the hub data.js PRICING (12/07 CEO launch pricing) and each tool's page.plans.
Usage: python3 -I price_tables.py <md>   (rewrites the md in place, idempotent)"""
import re, sys

def money(v):
    if isinstance(v, str):
        return v
    if abs(v - round(v)) < 1e-9:
        return '$%s' % format(int(round(v)), ',')
    return '$%s' % format(v, ',.2f')

HDR = '| 제품 | 플랜 | 월 결제 | 연간 · 월 | 연간 · 년 | 연간 칩 | 메모 |\n|---|---|---|---|---|---|---|'

SHARED = [('Basic', 29, 23), ('Standard', 79, 63), ('Premium', 199, 159)]
CRM = [('Starter', 49, 39), ('Growth', 99, 79), ('Scale', 199, 159)]
SOLO = [('Starter', 97, 78), ('Pro', 297, 238)]

def tier_rows(name, tiers, chip='Save 20%', note='14-day free trial', per_year=lambda m, a: a * 12, extra=None):
    rows = []
    for i, (pl, m, a) in enumerate(tiers):
        rows.append('| %s | %s | %s | %s | %s | %s | %s |' % (
            ('**%s**' % name) if i == 0 else '', pl, money(m), money(a), money(per_year(m, a)),
            chip if i == 0 else '', note if i == 0 else ''))
    for r in (extra or []):
        rows.append('| | %s | %s | %s | %s | | %s |' % r)
    return rows

def bundle_rows(name, n_tools, note):
    rows = []
    for i, (pl, m, a) in enumerate(SHARED):
        bm, ba = m * n_tools * 0.75, a * n_tools * 0.75
        rows.append('| %s | %s | %s (was %s) | %s (was %s) | %s | %s | %s |' % (
            ('**%s**' % name) if i == 0 else '', pl, money(bm), money(m * n_tools), money(ba), money(a * n_tools),
            money(ba * 12), 'Save 20%' if i == 0 else '', note if i == 0 else ''))
    return rows

def contact_row(name, note):
    return ['| **%s** | All plans | Talk to Our Team | Talk to Our Team | - | - | %s |' % (name, note)]

def own(name, items, chip, note):
    rows = []
    for i, (pl, m, a, y, n) in enumerate(items):
        rows.append('| %s | %s | %s | %s | %s | %s | %s |' % (('**%s**' % name) if i == 0 else '', pl, m, a, y,
                    chip if i == 0 else '', ' · '.join(x for x in [note if i == 0 else '', n] if x)))
    return rows

ten = lambda m, a: m * 10   # "two months free" plans: a year = 10 months

P = {}  # section number -> dict(folder, site, rows)
def shared(n, name, folder, bundle=None):
    site = '피그마 Pricing reference(223:90754)와 같음. 공통 요금제 Basic / Standard / Premium(12/07 출시 임시가), 연간 20% 할인, 14일 무료 체험'
    if bundle:
        site += ', %s(25%% 할인)' % bundle
    rows = tier_rows(name, SHARED)
    if bundle:  # tool view: the bundle price under the tool's own price
        k = 2 if bundle.startswith('HR') else 4
        rows += bundle_rows(bundle + ' (이 제품 포함)', k, '%d tools, 25%% off' % k)
    P[n] = dict(name=name, folder=folder, site=site, rows=rows, ov=tier_rows(name, SHARED))

def crm(n, name, folder, applied=True):
    site = ('피그마에 없음(허브에 아직 없음) → 대표님 12/07 메일의 CRM 출시 임시가 Starter / Growth / Scale, Enterprise는 Talk to Our Team, 연간 20% 할인(피그마 규칙 "CRM tools ... Save 20%")' if applied else
            '**아직 출시가 미적용**(12/07 CRM 목록 7개에 없음). 아래는 CRM 출시 임시가를 적용할 경우의 표. CEO 확인 필요(4장 48번)')
    P[n] = dict(name=name, folder=folder, site=site,
                rows=tier_rows(name, CRM, note='14-day free trial' if applied else '적용 시(미확정)',
                               extra=[('Enterprise', 'Talk to Our Team', 'Talk to Our Team', '-', '')]))

shared('2-33', 'Watchdog', '없음')
shared('2-4', 'BlueGen', '없음')
shared('2-19', 'LMS', '없음 (AI 토큰 단가 설정칸만)', 'Education bundle')
shared('2-30', 'SMS', '없음 (학비 청구 데이터만)', 'Education bundle')
shared('2-15', 'HR Module', '없음', 'HR bundle')
shared('2-10', 'Crew OS', '없음 (경쟁사 crewos.ai US$49/월만)', 'HR bundle')
shared('2-9', 'Course Design', '없음 (대학 학비 샘플만)', 'Education bundle')
shared('2-23', 'Marking & Grading Tool', '없음', 'Education bundle')

P['2-1'] = dict(name='AI Human Rights Stack', folder='없음 (아키텍처 문서에 하드웨어 참고가(US$249 개발 키트, US$3,499 등)만)', site='피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)',
                rows=contact_row('AI Human Rights Stack', 'Priced per site with the Formee team'))
P['2-3'] = dict(name='BigBrother', folder='없음 (모든 문서가 "No prices are quoted")', site='피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)',
                rows=contact_row('BigBrother', 'Priced per site with the Formee team'))
P['2-7'] = dict(name='Childcare Humanoid Robotics', folder='없음 (칩·보드 부품 참고가만)', site='피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)',
                rows=contact_row('Childcare Humanoid Robotics', 'Managed service, planned per centre'))
P['2-32'] = dict(name='Sportsman', folder='없음 (지불 방식 아이디어만)', site='피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team)',
                 rows=contact_row('Sportsman', 'Priced per venue with the Formee team'))
P['2-16'] = dict(name='Iceman', folder='없음 (가격 모델 6가지만, 요금표는 placeholder)', site='피그마에 없음(허브에 아직 없음) → 하드웨어·현장 서비스라 문의형(12/07 대표님 답변 없음, 기존 원칙 유지)',
                 rows=contact_row('Iceman', '허브에 아직 없음. 현장 서비스'))
P['2-2'] = dict(name='Aegis', folder='있음 (제안가: Patrol A$4,900/월~, Invigilate A$690/회, Platform A$25/카메라/월. Product Concept 6장, 코드 pricebook)',
                site='피그마 Pricing reference(223:90754)와 같음. 문의형(Talk to Our Team). 폴더 제안가는 사이트에 보이지 않음',
                rows=contact_row('Aegis', 'Robots, software and operations team. Folder proposal from A$4,900 a month, not shown'))
P['2-21'] = dict(name='Lumina for Kids', folder='있음 (suggested: Pitch Deck, Benchmark)', site='피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연 단위 결제만, 결제 즉시(무료 체험 없음)',
                rows=['| **Lumina for Kids** | Family | - | - | $129 | - | Up to 5 children. Yearly only, paid today, no trial |',
                      '| | Student (one child) | - | - | $59 | | |',
                      '| | Teacher | - | - | Free | | |',
                      '| | Teacher Pro | - | - | $79 | | |',
                      '| | School | - | - | $2,990 | | 10 teachers. Larger plans on request |'])
P['2-26'] = dict(name='Primeform', folder='있음 (두 벌: 덱 $49~$1,999 vs 코드 $29/79/199/999. 허브·피그마는 코드값)',
                site='피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연간 = 월 × 10(2개월 무료)',
                rows=['| **Primeform** | Grassroots | $29 | $24 | $290 | 2 months free | 14-day free trial |',
                      '| | Club | $79 | $66 | $790 | | |',
                      '| | Pro / Academy | $199 | $166 | $1,990 | | |',
                      '| | Elite / League | $999 | $833 | $9,990 | | Talk to Our Team |'])
P['2-25'] = dict(name='Plotara', folder='있음 (LOCKED + 권장가)', site='피그마 Pricing reference(223:90754)와 같음. 자체 요금제, 연간 = 월 × 10(2개월 무료), Trades는 연 단위만, 무료 체험 30일',
                 rows=['| **Plotara** | Owners and buyers | $15 | $13 | $150 | 2 months free | 30-day free trial |',
                       '| | Agent Professional | $149 per seat | $124 per seat | $1,490 per seat | | Agency seat prices on request |',
                       '| | Trades | - | - | $500 | | Yearly only. A fee applies to jobs won |',
                       '| | Trades · Priority listing | - | - | $1,000 | | |'])
P['2-27'] = dict(name='Pulse', folder='있음 (우리 실제 서비스, ai.formeeholdings.com/pricing, 12/04 확인)',
                 site='피그마 Pricing reference(223:90754)와 같음. Pulse 자체 요금제, Pulse 사이트에서 결제(버튼 Visit Pulse), 연간 15% 할인',
                 rows=['| **Pulse** | Free Trial | $0 once | - | - | Save 15% | 40 credits, one time |',
                       '| | Basic | $49 | $42 | $500 | | Own plans, 15% off yearly. Button: Visit Pulse |',
                       '| | Standard | $129 | $110 | $1,316 | | |',
                       '| | Premium | $299 | $254 | $3,050 | | |'])
# 12/09 rule (user): products not in the Figma Pricing reference follow Zubair's folder documents (B).
# Folder has no price -> 12/07 email launch price (A) as a stand-in, marked.
B = '피그마에 없음(새로 추가할 제품) → **대표님 폴더 문서 제안가(B)**. 통화·단위는 문서 그대로'
def crmB(n, name, folder, source, rows):
    P[n] = dict(name=name, folder=folder, site=B + '. 출처: ' + source, rows=rows, crm=True)
def crmA(n, name, folder):
    P[n] = dict(name=name, folder=folder, crm=True,
                site='피그마에 없음(새로 추가할 제품), **폴더에 가격이 없어 대표님 12/07 메일 CRM 출시가(A)를 임시 표기**',
                rows=tier_rows(name, CRM, note='폴더 가격 없음, 12/07 메일 출시가 임시',
                               extra=[('Enterprise', 'Talk to Our Team', 'Talk to Our Team', '-', '')]))

crmB('2-5', 'BuildPulse', '있음 (두 벌: 12/06 Pricing Benchmark 회사당 A$299 / 749 / 1,690, 11/28 사용자당 A$79 / 149 / 249. 최신 12/06 사용)',
     '`latest build/docs/buildpulse-pricing-benchmark` 6장(12/06, 최신). 11/28 사용자당 A$79 / 149 / 249는 이전 빌드',
     ['| **BuildPulse** | Starter | A$344 | A$299 | A$3,588 | Monthly +15% | 회사당, 사용자 5명 포함(추가 A$35), AI 사용액 월 A$50 |',
      '| | Builder | A$861 | A$749 | A$8,988 | | 사용자 15명 포함(추가 A$39), AI 월 A$150 |',
      '| | Complete | A$1,944 | A$1,690 | A$20,280 | | 사용자 40명 포함(추가 A$45), AI 월 A$400 |',
      '| | Enterprise | - | - | from A$45,000 | | 연간만, 견적 |',
      '| | 말레이시아 | - | RM690 / RM1,690 / RM3,890 | - | | Starter / Builder / Complete, 연간, SST 별도 |'])
crmB('2-6', 'CarePulse', '있음 (11/28 문서만: 사이트당 A$299 / 699, illustrative. 12/05 새 빌드 문서·코드에는 없음)',
     '`Archive/documents` 11/28 Concept Document 11장·Customer Deck 15장(illustrative). 12/05 새 빌드에는 가격 없음',
     ['| **CarePulse** | Essentials | A$299 | - | - | - | 사이트당, illustrative(11/28 빌드 문서) |',
      '| | Growth | A$699 | - | - | | 사이트당 |',
      '| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 병원·그룹, 요양 병상당 옵션(11/28 빌드) |'])
crmB('2-12', 'EduPulse CRM', '있음 (12/06 Price Benchmark: 학생당 월 A$0.75~1.00, 사이트당 최저 약 A$149)',
     '`Education_CRM_Price_Benchmark_2026` 8장 "indicative, for planning"',
     ['| **EduPulse CRM** | Core | A$0.75~1.00 / 학생 | - | - | Annual 10~15% off | 활성 학생당 월, 사이트당 최저 약 A$149, 직원 무제한 |',
      '| | Growth + AI | + A$0.40~0.60 / 학생 | - | - | | 합계 약 A$1.15~1.60 |',
      '| | 호주 규정 팩 | + A$0.25 / 학생 | - | - | | 또는 사이트당 A$99 |',
      '| | Agency edition | A$15~25 / 상담사 | - | - | | 유학원판 |',
      '| | Enterprise | 학생당 공개 단가 | - | - | | 물량 할인 |',
      '| | 말레이시아 | RM2.00~2.75 / 학생 | - | - | | 최저 약 RM399, SST 별도 |'])
crmB('2-13', 'EstatePulse', '있음 (1.0 문서: 사용자당 A$99 / 249 / 399, illustrative. v2 문서에는 없음)',
     '`Archive/docs` 1.0 Concept 12장·Stakeholder Deck("Pricing to test", illustrative)',
     ['| **EstatePulse** | Starter | A$99 / 사용자 | - | - | - | 사용자당 월 + 사용량 크레딧, illustrative |',
      '| | Growth | A$249 / 사용자 | - | - | | 광고비는 직접 결제(마크업 없음) |',
      '| | Pro | A$399 / 사용자 | - | - | | |'])
crmA('2-14', 'HospitalityPulse', '없음 (12/06 Pricing Benchmark는 틀만, 금액 전부 TBC, 단위는 숙소당 월)')
crmA('2-29', 'RetailPulse', '없음 (1.0·2.0 문서 모두 금액 없음)')
crmB('2-17', 'KinderPulse CRM', '있음 (두 벌: 11/27 센터당 A$149 / 299 / 499, 12/06 아동당 A$2.00~2.50. 최신 12/06 사용)',
     '`Childcare_Software_Price_Benchmark_2026` 8장(12/06, 최신, indicative). 11/27 센터당 A$149 / 299 / 499는 이전 문서',
     ['| **KinderPulse CRM** | Core | A$2.00~2.50 / 아동 | - | - | Annual 10~15% off | 아동당 월, 센터당 최저 약 A$79·상한 약 A$299 |',
      '| | Growth + AI | + A$1.00~1.50 / 아동 | - | - | | 합계 약 A$3.00~4.00 |',
      '| | Group / Enterprise | 아동당 공개 단가 | - | - | | 물량 할인 |',
      '| | 말레이시아 | RM5~7 / 아동 | - | - | | 최저 약 RM199 |'])
crmB('2-20', 'Logistics CRM', '있음 (문서 + 코드: 사용자당 US$95 / 150 / 220 + 플랫폼 요금, 최소 10명)',
     '`Logistics CRM Pricing Benchmark`·`Price Benchmark`(12/07), 코드 `catalogue.py`에도 같은 값',
     ['| **Logistics CRM** | Starter (Base) | - | US$95 / 사용자 | US$1,140 / 사용자 | 3-yr 10%, 5-yr 15% | 연간, 최소 10명, + 회사당 플랫폼 US$300/월 |',
      '| | Professional (Mid) | - | US$150 / 사용자 | US$1,800 / 사용자 | | + 플랫폼 US$750/월 |',
      '| | Full | - | US$220 / 사용자 | US$2,640 / 사용자 | | + 플랫폼 US$1,500/월 |',
      '| | Field user | - | US$20 / 사용자 | US$240 / 사용자 | | 기사·창고 |',
      '| | 말레이시아 | - | RM390 / 615 / 900 | - | | 현장 사용자 RM80 |'])
crmB('2-18', 'Kinetic Recreation Cloud', '있음 (사이트당 약 US$149 / 349 / 699~, proposal)',
     '`06 Price Benchmark Report` 7장 "proposal, to validate with pilots"',
     ['| **Kinetic Recreation Cloud** | Starter | - | ~US$149 / 사이트 | ~US$1,788 / 사이트 | - | 연간, v1 에이전트 L3까지 |',
      '| | Growth | - | ~US$349 / 사이트 | ~US$4,188 / 사이트 | | 에이전트 L4 |',
      '| | Enterprise | - | from ~US$699 / 사이트 | - | | 모듈(Fitness, Recreation) 별도 라이선스, AI 행동 허용량 + 초과 과금 |'])
crmB('2-22', 'MarketPulse', '있음 (문서 + 코드: A$249 / 690 / 1,590, RM549 / 1,490 / 3,490)',
     '`marketpulse-pricing-benchmark` 7장(12/06), 코드 `catalog.py`에도 같은 값',
     ['| **MarketPulse** | Starter | A$286 | A$249 | A$2,988 | Monthly +15% | 사용자 3명·연락처 2,500, AI 월 A$40 |',
      '| | Growth | A$793 | A$690 | A$8,280 | | 사용자 10명·연락처 10,000, AI 월 A$140 |',
      '| | Complete | A$1,828 | A$1,590 | A$19,080 | | 사용자 25명·연락처 50,000, AI 월 A$360 |',
      '| | Enterprise | - | - | from A$36,000 | | 견적 |',
      '| | 말레이시아 | - | RM549 / 1,490 / 3,490 | - | | Enterprise RM78,000/년부터 |'])
crmB('2-34', 'Well-being & Fitness CRM', '있음 (두 벌: 코드 지점당 $79 / 199 / 399(placeholder), 보고서 $149 / 329 / 549. 보고서 사용)',
     '`Price Benchmark Report` 9장(12/06, "benchmark-derived" 추천). 코드 `catalog.json`의 $79 / 199 / 399는 스스로 placeholder라 제외',
     ['| **Well-being & Fitness CRM** | Essentials | $149 / 지점 | - | - | Annual 10~20% off | 2번째 지점부터 20% 할인, 30일 체험(sandbox) |',
      '| | Growth | $329 / 지점 | - | - | | AI 행동 2,000 |',
      '| | Pro | $549 / 지점 | - | - | | AI 행동 6,000, 브랜드 앱 포함 |',
      '| | Enterprise | Talk to Our Team | Talk to Our Team | - | | 기준 $700+ |'])
crmB('2-11', 'Defence CRM', '있음 (사용자당 US$110 / 165 / 225 + Light $30, 최소 10명)',
     '`Defence CRM Pricing Benchmark` 6장(12/07)',
     ['| **Defence CRM** | Core | - | US$110 / 사용자 | US$1,320 / 사용자 | - | 연간, 최소 정사용자 10명 |',
      '| | Professional | - | US$165 / 사용자 | US$1,980 / 사용자 | | |',
      '| | Enterprise | - | US$225 / 사용자 | US$2,700 / 사용자 | | |',
      '| | Light user | - | US$30 / 사용자 | US$360 / 사용자 | | 읽기·승인·현장 메모 |',
      '| | 말레이시아 | - | RM450 / 680 / 920 | - | | Light RM125 |'])
P['2-8'] = dict(name='ClinicOS', folder='있음 (제안가 "hypotheses": Concept Design 7장, 덱 14번. 코드에 요금제 없음)',
                 site='피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 가격(12/07 메일: 폴더 가격 그대로 사용). 폴더에 연간 할인 정보 없음',
                 rows=['| **ClinicOS** | Reception | $499 / 지점 | - | - | - | AI 1,500분 포함, 초과 분당 약 $0.12 |',
                       '| | Practice | + $149 / 의사 | - | - | | Reception에 추가 |',
                       '| | Growth | $199 / 지점 | - | - | | |',
                       '| | Network | Talk to Our Team | Talk to Our Team | - | - | 맞춤 |'])
P['2-28'] = dict(name='Reception 24/7', folder='있음 (제안가: Concept Design 9장, Deck 14장, 코드 shared/plans.py 세 곳 같음)',
                 site='피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 가격(12/07 메일: 폴더 가격 그대로 사용). 연간 2개월 무료는 피그마의 Plotara·Primeform 계산법(연 = 월 × 10, 연간 · 월 = 연 ÷ 12 반올림)으로 적용',
                 rows=tier_rows('Reception 24/7', [('Starter', 39, 33), ('Growth', 129, 108), ('Pro', 299, 249)],
                                chip='2 months free', note='overage per minute $0.18 / $0.12 / $0.10', per_year=ten,
                                extra=[('Enterprise', 'Talk to Our Team', 'Talk to Our Team', '-', 'Custom')]))
P['2-24'] = dict(name='Picker', folder='있음 (임시값, 거래 수수료형: business.yaml, 전부 TODO-CONFIRM)',
                 site='피그마에 없음(허브에 아직 없음) → 대표님 폴더 문서 값(12/07 메일: 폴더 가격 그대로). 구독 없음, 거래 수수료형',
                 rows=['| **Picker** | 고객 서비스 수수료 | 주문액의 6% (최소 3.00) | - | - | - | 구독 없음 |',
                       '| | 도매업체 수수료 | 0~40% (기본 0) | - | - | | |'])
P['2-31'] = dict(name='SoloPilot', folder='없음 (운영비 추정만: 월 약 US$389 / 754 / 1,669)', site='피그마에 없음(새로 추가할 제품), **폴더에 가격이 없어 대표님 12/07 메일 SoloPilot 출시가(A)를 임시 표기**',
                 rows=tier_rows('SoloPilot', SOLO))

def table(rows):
    return HDR + '\n' + '\n'.join(rows)

def product_block(n):
    p = P[n]
    return ('#### 가격 한눈에 보기\n'
            '- **폴더 안 가격:** %s\n'
            '- **사이트 표기:** %s\n\n%s\n\n' % (p['folder'], p['site'], table(p['rows'])))

def overview():
    out = ['#### 3-4-0. 사이트 가격 한눈에 보기 (12/09, 피그마 Pricing reference 기준)',
           '',
           '- **피그마 Pricing reference(ZwCJ 223:90754)에 있는 제품은 피그마와 같은 값**(12/09 대조 완료). 피그마에 없는 제품(새로 추가할 제품: AI CRM 12개, Reception 24/7, ClinicOS, Picker, SoloPilot, Iceman)은 **대표님 폴더 문서 제안가(B)**(12/09 결정). 폴더에 가격이 없으면 12/07 메일 출시가(A)를 임시 표기하고 표시함(HospitalityPulse, RetailPulse, SoloPilot), 하드웨어는 Talk to Our Team(Iceman). 허브 `data.js` PRICING·page.plans와도 같음. 미국 달러, 세금 별도. 연간 · 월은 허브에 적힌 값(반올림), 연간 · 년은 연간 · 월 × 12(2개월 무료 플랜은 월 × 10). 2개월 무료 플랜(Plotara, Primeform, Reception 24/7)은 연 = 월 × 10, Pulse는 연 = 월 × 12 × 0.85. 빈칸은 "-"(피그마와 같음)',
           '- "폴더 가격" 열: 대표님 폴더에 판매 가격이 있었는지. 사이트 가격과 다를 수 있음(자세한 값은 아래 기존 표와 각 2-N 섹션 "가격 한눈에 보기")',
           '- 제품마다 같은 표가 2-N 섹션 "가격 한눈에 보기"에 있음', '']
    def grp(title, sub, items, bundles=()):
        out.append('##### %s' % title)
        if sub:
            out.append(sub)
        out.append('')
        rows = []
        for b in bundles:
            rows += bundle_rows(*b)
        for n in items:
            rows += P[n].get('ov', P[n]['rows']) if isinstance(n, str) else n
        out.append(table(rows))
        f = [('%s %s' % (P[n]['name'], '있음' if P[n]['folder'].startswith('있음') else '없음')) for n in items if isinstance(n, str)]
        out.append('')
        out.append('폴더 가격: ' + ' · '.join(f))
        out.append('')
    grp('HR', 'Bundle = HR Module + Crew OS, 25% off', ['2-15', '2-10'], [('HR bundle', 2, '2 tools, 25% off')])
    grp('Sales and Marketing', 'No bundle. Pulse has its own plans on the Pulse site. (피그마: BlueGen, Pulse까지. Reception 24/7·Picker는 폴더 문서 가격(B), SoloPilot은 폴더 가격이 없어 12/07 메일 가격(A) 임시)',
        ['2-4', '2-27', '2-28', '2-31', '2-24'])
    out.append('##### Sales and Marketing · AI CRM 에디션 (12개)')
    out.append('피그마에 없음(새로 추가할 제품) → 12/09 결정: **대표님 폴더 문서 제안가(B)**. 폴더에 가격이 없는 HospitalityPulse, RetailPulse는 12/07 메일 CRM 출시가(A)를 임시 표기. 통화·단위가 제품마다 다름(회사당, 사용자당, 사이트당, 학생당, 아동당, 지점당)')
    out.append('')
    rows = []
    for n in ['2-5', '2-6', '2-12', '2-13', '2-14', '2-29', '2-17', '2-20', '2-18', '2-22', '2-34', '2-11']:
        rows += P[n]['rows']
    out.append(table(rows))
    out.append('')
    grp('Security', 'No bundle. (피그마: Watchdog, BigBrother, Aegis. Iceman은 피그마에 없음 → 문의형. Defence CRM은 AI CRM 에디션)',
        ['2-3', '2-33', '2-2', '2-16'])
    grp('Education', 'Bundle = LMS + SMS + Course Design + Marking & Grading (Lumina not included), 25% off',
        ['2-19', '2-30', '2-9', '2-23', '2-21'], [('Education bundle', 4, '4 tools, 25% off')])
    grp('Health', 'One tool, no toggle. (피그마: AI Human Rights Stack. ClinicOS는 피그마에 없음 → 대표님 폴더 문서 가격. CarePulse는 AI CRM 에디션)',
        ['2-1', '2-8'])
    grp('Childcare', 'One tool, no toggle. (KinderPulse CRM은 AI CRM 에디션)', ['2-7'])
    grp('Real Estate', 'Plotara only, its own plans. Annual = monthly × 10 (2 months free), Trades yearly only. (EstatePulse는 AI CRM 에디션)', ['2-25'])
    grp('Sports', 'No bundle. Primeform annual = monthly × 10 (2 months free). (Recreation CRM, Well-being & Fitness CRM은 AI CRM 에디션)', ['2-26', '2-32'])
    return '\n'.join(out) + '\n'

if __name__ == '__main__':
    p = sys.argv[1]
    s = open(p, encoding='utf-8').read()
    # remove previous generated blocks (idempotent)
    s = re.sub(r'#### 가격 한눈에 보기\n.*?(?=#### 소구점 · 숫자 · 가격)', '', s, flags=re.S)
    s = re.sub(r'#### 3-4-0\. 사이트 가격 한눈에 보기.*?(?=- \*\*대표님 확정 \(2026-12-07)', '', s, flags=re.S)
    # per product
    parts = re.split(r'(?m)^(### 2-\d+\. [^\n]*\n)', s)
    for i in range(1, len(parts), 2):
        n = re.match(r'### (2-\d+)\.', parts[i]).group(1)
        assert n in P, n
        body = parts[i + 1]
        assert body.count('#### 소구점 · 숫자 · 가격') == 1, n
        parts[i + 1] = body.replace('#### 소구점 · 숫자 · 가격', product_block(n) + '#### 소구점 · 숫자 · 가격', 1)
    s = ''.join(parts)
    a = '### 3-4. 가격\n'
    assert s.count(a) == 1
    s = s.replace(a, a + overview() + '\n', 1)
    assert not any(c in s for c in '\u2014\u2013')
    open(p, 'w', encoding='utf-8').write(s)
    print('ok, products', len(P))
