// Aluminium smelter's new offtake partner shares an address with a listed trading house (Istanbul, TR).

import { arrangements, entity, link, uflpa, type AuthoredCase } from './authored';

export const karadere: AuthoredCase = {
  insightId: 'ins-karadere',
  subjectId: 'ka-smelter',
  author: 'D. Whitcombe',
  dek: "Karadere Alüminyum has agreed to sell 60,000 tonnes of metal a year to Levanter Metal, a trader formed in May. Levanter's office is also the Istanbul office of Tarim Gate Commodities, an Ürümqi trading house on the UFLPA Entity List, and the same accountant signs for both.",
  body: [
    "Levanter was registered on 12 May 2026 and signed the five-year offtake agreement on 14 September. Its registered address is the ninth floor of Yelkovan Han, an office block. Tarim Gate has leased that floor since March 2023, and Levanter was added to the lease on 20 May.",
    "Sevim Aksungur, an accountant, is Levanter's authorised signatory and has signed Tarim Gate's Turkish tax filings since 2023. Halikarn Trade Bank, a lender to Karadere since 2015, is also funding the advance that Levanter owes for its first year of metal.",
    "Analyst view: shared offices and accountants are common in Istanbul, and no record shows Tarim Gate owning Levanter. But aluminium is a priority sector under the UFLPA, and this one buyer will take about a third of Karadere's output. The open question for customers such as Norvane Castings is whether Levanter will also bring metal in, and from where.",
  ],
  entities: [
    entity('ka-smelter', 'company', 'Karadere Alüminyum A.Ş.', 'TR', 'Istanbul, Türkiye', { shortName: 'Karadere', isSubject: true, badges: ['public'], note: 'Primary aluminium smelter' }),
    entity('ka-levanter', 'company', 'Levanter Metal Ticaret Ltd. Şti.', 'TR', 'Istanbul, Türkiye', { shortName: 'Levanter', high: true, flag: 'New company · formed May 2026, no trading record', note: 'Buys about a third of the output' }),
    entity('ka-tarim', 'company', 'Tarim Gate Commodities Co., Ltd.', 'CN', 'Ürümqi, Xinjiang', { shortName: 'Tarim Gate', high: true, flag: 'UFLPA Entity List · Nov 2024', listings: [uflpa('2024-11-22')], note: 'Metals trading house' }),
    entity('ka-lease', 'agreement', 'Office lease YH-214/9', 'TR', 'Yelkovan Han, floor 9, Istanbul', { shortName: 'Office lease', note: 'Two tenants on one floor' }),
    entity('ka-offtake', 'agreement', 'Offtake agreement KA-2026-11', 'TR', 'Signed 14 Sep 2026', { shortName: 'Offtake agreement', labelLines: ['Offtake agreement', 'KA-2026-11'], note: '60,000 tonnes a year · five years' }),
    entity('ka-aksungur', 'person', 'Sevim Aksungur', 'TR', 'Istanbul, Türkiye', { shortName: 'Aksungur', flag: 'Shared accountant · signs for both tenants' }),
    entity('ka-yamac', 'company', 'Tuzla Yamaç Holding A.Ş.', 'TR', 'Istanbul, Türkiye', { shortName: 'Tuzla Yamaç', note: 'Majority owner · 71%' }),
    entity('ka-halikarn', 'bank', 'Halikarn Trade Bank A.Ş.', 'TR', 'Istanbul, Türkiye', { shortName: 'Halikarn', badges: ['public'], note: 'Lends to both sides of the agreement' }),
    entity('ka-kindia', 'company', 'Kindia Plateau Alumina SARL', 'GN', 'Conakry, Guinea', { shortName: 'Kindia Plateau', note: 'Alumina supplier' }),
    entity('ka-norvane', 'company', 'Norvane Castings GmbH', 'DE', 'Stuttgart, Germany', { shortName: 'Norvane', note: 'Buys billet for car parts' }),
    entity('ka-gemlik', 'port', 'Port of Gemlik', 'TR', 'Bursa, Türkiye', { shortName: 'Gemlik', note: 'Export gateway' }),
  ],
  links: [
    link('KA01', 'ka-smelter', 'ka-offtake', 'contract', 'Seller', '2026-09-14', ['Material event disclosure', 'Public Disclosure Platform, Türkiye', '2026-09-14']),
    link('KA02', 'ka-levanter', 'ka-offtake', 'contract', 'Buyer', '2026-09-14', ['Material event disclosure', 'Public Disclosure Platform, Türkiye', '2026-09-14']),
    link('KA03', 'ka-levanter', 'ka-lease', 'contract', 'Tenant', '2026-05-20', ['Lease addendum no. 2', 'Istanbul land registry', '2026-05-20']),
    link('KA04', 'ka-tarim', 'ka-lease', 'contract', 'Tenant · Istanbul office', '2023-03-01', ['Lease YH-214/9, annotated on title', 'Istanbul land registry', '2023-03-06']),
    link('KA05', 'ka-aksungur', 'ka-levanter', 'control', 'Authorised signatory', '2026-05-12', ['Notice of incorporation', 'Turkish Trade Registry Gazette', '2026-05-15']),
    link('KA06', 'ka-aksungur', 'ka-tarim', 'control', 'Signs its tax filings', '2023-03-01', ['Liaison office filings, 2023–25', 'Turkish Revenue Administration', '2026-02-20'], 'medium'),
    link('KA07', 'ka-yamac', 'ka-smelter', 'ownership', 'Owns 71%', '2009-06-30', ['Annual report 2025: ownership structure', 'Karadere Alüminyum A.Ş.', '2026-03-12'], 'high', { pct: 71 }),
    link('KA08', 'ka-halikarn', 'ka-smelter', 'finance', 'Lender', '2015-10-05', ['Annual report 2025, note 14: borrowings', 'Karadere Alüminyum A.Ş.', '2026-03-12']),
    link('KA09', 'ka-halikarn', 'ka-levanter', 'finance', 'Funds its first-year advance', '2026-09-20', ['Commercial pledge record', 'Pledged Movables Registry, Türkiye', '2026-09-22']),
    link('KA10', 'ka-kindia', 'ka-smelter', 'supply', 'Alumina supplier', '2019-01-15', ['Import declarations, 2019–26', 'Trade data provider', '2026-09-30']),
    link('KA11', 'ka-smelter', 'ka-norvane', 'supply', 'Sells billet to', '2020-10-05', ['Approved supplier list, 2026', 'Norvane Castings GmbH', '2026-01-20']),
    link('KA12', 'ka-smelter', 'ka-gemlik', 'logistics', 'Exports through', '2011-05-02', ['Bills of lading, 2011–26', 'Trade data provider', '2026-09-30']),
  ],
  arrangements: arrangements({
    'ka-smelter': [869, 661], 'ka-levanter': [861, 323], 'ka-tarim': [924, 126], 'ka-lease': [1066, 284],
    'ka-offtake': [961, 491], 'ka-aksungur': [721, 184], 'ka-yamac': [1069, 723], 'ka-halikarn': [761, 490],
    'ka-kindia': [921, 880], 'ka-norvane': [660, 677], 'ka-gemlik': [745, 845],
  }, {
    'ka-smelter': [949, 393], 'ka-levanter': [789, 643], 'ka-tarim': [628, 768], 'ka-lease': [789, 768],
    'ka-offtake': [789, 518], 'ka-aksungur': [668, 518], 'ka-yamac': [949, 268], 'ka-halikarn': [949, 643],
    'ka-kindia': [789, 268], 'ka-norvane': [1108, 393], 'ka-gemlik': [789, 393],
  }),
  markers: [
    { date: '2024-11-22', label: 'Tarim Gate listed · Nov 2024', side: 'before' },
  ],
};
