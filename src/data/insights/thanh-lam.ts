// Textile exporter's largest customer added to UFLPA Entity List; three tier-2 suppliers share directors (Ho Chi Minh City, VN).

import { arrangements, entity, link, uflpa, type AuthoredCase } from './authored';

export const thanhLam: AuthoredCase = {
  insightId: 'ins-thanh-lam',
  subjectId: 'tl-thanh',
  author: 'P. Marchetti',
  dek: "Jiangsu Haolin Textile Group, which bought 38% of what Thanh Lam Textile Export sold last year, was added to the UFLPA Entity List on 26 October. The tie runs upstream too: three companies that sell cotton and fibre to Thanh Lam's yarn mill share directors, and Haolin lent one of them money.",
  body: [
    "The listing presumes that anything Haolin makes involves forced labor, and bars it from the United States. Thanh Lam sells to Haolin rather than buying from it, so its own exports are not barred. What it stands to lose is the customer: 38% of 2025 sales, according to its annual report.",
    "Most of Thanh Lam's yarn comes from Phuoc Dien Spinning Mills in Binh Duong. Three of the mill's suppliers, Kim Sa, Truong Cat and An Khe, were registered within three months of each other. Luu Gia Kien is a director of all three, and Doan Thi Kim Lien of two. A loan notice shows Haolin lending Kim Sa $2.1 million in December 2021.",
    "Analyst view: in May, an isotope test on cotton from Kim Sa did not match its declared Brazilian origin. One test proves little about the rest. For buyers such as Brackenhurst Outfitters, the open question is whether Haolin's cotton reaches Thanh Lam's fabric by way of the mill.",
  ],
  entities: [
    entity('tl-thanh', 'company', 'Thanh Lam Textile Export JSC', 'VN', 'Ho Chi Minh City, Vietnam', { shortName: 'Thanh Lam', isSubject: true, note: 'Exporter of yarn and finished fabric' }),
    entity('tl-haolin', 'company', 'Jiangsu Haolin Textile Group Co., Ltd.', 'CN', 'Nantong, Jiangsu', { shortName: 'Haolin', high: true, flag: 'UFLPA Entity List · Oct 2026', listings: [uflpa('2026-10-26')], note: "Thanh Lam's largest customer" }),
    entity('tl-fletf', 'authority', 'US Forced Labor Enforcement Task Force', 'US', 'Washington, DC', { shortName: 'US Task Force', note: 'Keeps the UFLPA Entity List' }),
    entity('tl-phuoc', 'company', 'Phuoc Dien Spinning Mills Co., Ltd.', 'VN', 'Binh Duong, Vietnam', { shortName: 'Phuoc Dien', note: 'Tier-1 supplier · yarn' }),
    entity('tl-kimsa', 'company', 'Kim Sa Cotton Trading Co., Ltd.', 'VN', 'Ho Chi Minh City, Vietnam', { shortName: 'Kim Sa', high: true, flag: 'Cotton origin in doubt · funded by a listed customer', note: 'Tier-2 supplier · raw cotton' }),
    entity('tl-truong', 'company', 'Truong Cat Fibre Co., Ltd.', 'VN', 'Dong Nai, Vietnam', { shortName: 'Truong Cat', note: 'Tier-2 supplier · blended fibre' }),
    entity('tl-ankhe', 'company', 'An Khe Ginning Co., Ltd.', 'VN', 'Gia Lai, Vietnam', { shortName: 'An Khe', note: 'Tier-2 supplier · ginned cotton' }),
    entity('tl-kien', 'person', 'Luu Gia Kien', 'VN', 'Ho Chi Minh City, Vietnam', { flag: 'Shared director · all three tier-2 suppliers' }),
    entity('tl-lien', 'person', 'Doan Thi Kim Lien', 'VN', 'Ho Chi Minh City, Vietnam', { flag: 'Shared director · two tier-2 suppliers' }),
    entity('tl-test', 'agreement', 'Isotope test report TR-26-0418', 'SG', 'Issued 18 May 2026', { shortName: 'Isotope test', note: 'One bale tested · declared Brazilian, no match' }),
    entity('tl-bracken', 'company', 'Brackenhurst Outfitters Ltd.', 'GB', 'Manchester, United Kingdom', { shortName: 'Brackenhurst', note: 'Buys finished fabric' }),
    entity('tl-catlai', 'port', 'Cat Lai Terminal', 'VN', 'Ho Chi Minh City, Vietnam', { shortName: 'Cat Lai', note: 'Export gateway' }),
  ],
  links: [
    link('TL01', 'tl-thanh', 'tl-haolin', 'supply', 'Sells to · 38% of 2025 sales', '2021-04-01', ['Annual report 2025, note 6: major customers', 'Thanh Lam Textile Export JSC', '2026-03-30']),
    link('TL02', 'tl-fletf', 'tl-haolin', 'regulatory', 'Added to the UFLPA Entity List', '2026-10-26', ['Notice of additions to the UFLPA Entity List', 'US Federal Register', '2026-10-26']),
    link('TL03', 'tl-phuoc', 'tl-thanh', 'supply', 'Main yarn supplier', '2020-06-15', ['Supplier declaration, tier 1', 'Thanh Lam Textile Export JSC', '2026-02-12']),
    link('TL04', 'tl-kimsa', 'tl-phuoc', 'supply', 'Cotton supplier', '2022-02-10', ['Import and resale declarations, 2022–26', 'Vietnam Customs', '2026-06-30']),
    link('TL05', 'tl-truong', 'tl-phuoc', 'supply', 'Fibre supplier', '2022-03-01', ['Supplier declaration, tier 2', 'Phuoc Dien Spinning Mills Co., Ltd.', '2026-02-05'], 'medium'),
    link('TL06', 'tl-ankhe', 'tl-phuoc', 'supply', 'Ginned cotton supplier', '2022-03-18', ['Supplier declaration, tier 2', 'Phuoc Dien Spinning Mills Co., Ltd.', '2026-02-05'], 'medium'),
    link('TL07', 'tl-kien', 'tl-kimsa', 'control', 'Director', '2021-11-02', ['Enterprise registration, Kim Sa', 'National Business Registration Portal, Vietnam', '2026-08-14']),
    link('TL08', 'tl-kien', 'tl-truong', 'control', 'Director', '2021-12-09', ['Enterprise registration, Truong Cat', 'National Business Registration Portal, Vietnam', '2026-08-14']),
    link('TL09', 'tl-kien', 'tl-ankhe', 'control', 'Director', '2022-01-14', ['Enterprise registration, An Khe', 'National Business Registration Portal, Vietnam', '2026-08-14']),
    link('TL10', 'tl-lien', 'tl-kimsa', 'control', 'Director', '2021-11-02', ['Enterprise registration, Kim Sa', 'National Business Registration Portal, Vietnam', '2026-08-14']),
    link('TL11', 'tl-lien', 'tl-ankhe', 'control', 'Director', '2022-01-14', ['Enterprise registration, An Khe', 'National Business Registration Portal, Vietnam', '2026-08-14']),
    link('TL12', 'tl-haolin', 'tl-kimsa', 'finance', 'Lent $2.1 million', '2021-12-20', ['Foreign loan registration notice', 'State Bank of Vietnam', '2021-12-28']),
    link('TL13', 'tl-test', 'tl-kimsa', 'research', 'Tested its cotton', '2026-05-18', ['Isotope test report TR-26-0418', 'Independent laboratory, Singapore', '2026-05-18'], 'medium', { note: 'One bale from one shipment.' }),
    link('TL14', 'tl-thanh', 'tl-bracken', 'supply', 'Sells fabric to', '2023-08-01', ['Published supplier list, 2026', 'Brackenhurst Outfitters Ltd.', '2026-04-01']),
    link('TL15', 'tl-thanh', 'tl-catlai', 'logistics', 'Exports through', '2020-07-01', ['Bills of lading, 2020–26', 'Vietnam Customs', '2026-09-30']),
  ],
  arrangements: arrangements({
    'tl-thanh': [821, 483], 'tl-haolin': [993, 363], 'tl-fletf': [1024, 146], 'tl-phuoc': [748, 662],
    'tl-kimsa': [961, 571], 'tl-truong': [644, 802], 'tl-ankhe': [844, 891], 'tl-kien': [866, 719],
    'tl-lien': [1018, 777], 'tl-test': [1119, 499], 'tl-bracken': [754, 274], 'tl-catlai': [620, 474],
  }, {
    'tl-thanh': [928, 643], 'tl-haolin': [768, 643], 'tl-fletf': [608, 643], 'tl-phuoc': [928, 518],
    'tl-kimsa': [768, 518], 'tl-truong': [1128, 393], 'tl-ankhe': [928, 393], 'tl-kien': [928, 268],
    'tl-lien': [748, 268], 'tl-test': [608, 518], 'tl-bracken': [1088, 643], 'tl-catlai': [928, 768],
  }),
  markers: [
    { date: '2021-12-20', label: 'Haolin lends to Kim Sa · Dec 2021', side: 'after' },
    { date: '2026-10-26', label: 'Haolin listed · Oct 2026', side: 'before' },
  ],
};
