// Minority stake in freight forwarder traced to a designated entity through two holding companies (Dubai, AE).

import { arrangements, entity, link, uflpa, type AuthoredCase } from './authored';

export const zarqaBay: AuthoredCase = {
  insightId: 'ins-zarqa-bay',
  subjectId: 'zb-zarqa',
  author: 'N. Castellanos',
  dek: "Quillon Ventures owns 24% of Zarqa Bay Freight Services, one point below the level at which a shareholder's own owners must be declared. Behind Quillon is a Seychelles company. Behind that is Hotan Shuoyuan Labour Services, which the United States listed in 2025 for its part in Xinjiang labour transfers.",
  body: [
    'Quillon bought its stake in May 2023, according to the Dubai commercial register. It belongs entirely to Larkmoor Capital in the Seychelles. Both companies have the same single director, Colm Hartigan-Voss, who acts as a paid nominee. Neither has staff or an office of its own on file.',
    "Larkmoor's owner came to light this September, when a filing with the Jebel Ali free zone named Hotan Shuoyuan. The company was added to the UFLPA Entity List on 12 March 2025, almost two years after Quillon bought in. Zarqa Bay's managing director, Faisal Al Hamrawi, holds the other 76% through Marsa Wadi Holding.",
    'Analyst view: Hotan Shuoyuan does not control Zarqa Bay. The stake carries no board seat, and no shipment on file comes from its owner. For Veldenbrück Elektronik, which signed a two-year freight contract in June 2025, the open question is whether Zarqa Bay knew who its shareholder was.',
  ],
  entities: [
    entity('zb-zarqa', 'company', 'Zarqa Bay Freight Services LLC', 'AE', 'Dubai, UAE', { shortName: 'Zarqa Bay', isSubject: true, note: 'Freight forwarder · sea and air' }),
    entity('zb-quillon', 'company', 'Quillon Ventures FZCO', 'AE', 'Jebel Ali Free Zone, Dubai', { shortName: 'Quillon', high: true, flag: 'Holding company · no staff on file', note: 'Holds 24% of Zarqa Bay' }),
    entity('zb-larkmoor', 'company', 'Larkmoor Capital Ltd.', 'SC', 'Victoria, Seychelles', { shortName: 'Larkmoor', high: true, flag: 'Holding company · owner undisclosed until Sep 2026', note: 'Owns all of Quillon' }),
    entity('zb-shuoyuan', 'company', 'Hotan Shuoyuan Labour Services Co., Ltd.', 'CN', 'Hotan, Xinjiang', { shortName: 'Hotan Shuoyuan', high: true, flag: 'UFLPA Entity List · Mar 2025', listings: [uflpa('2025-03-12')], note: 'Labour-transfer contractor' }),
    entity('zb-voss', 'person', 'Colm Hartigan-Voss', 'SC', 'Victoria, Seychelles', { shortName: 'Hartigan-Voss', flag: 'Nominee director · both holding companies' }),
    entity('zb-marsa', 'company', 'Marsa Wadi Holding LLC', 'AE', 'Dubai, UAE', { shortName: 'Marsa Wadi', note: 'Holds 76% of Zarqa Bay' }),
    entity('zb-hamrawi', 'person', 'Faisal Al Hamrawi', 'AE', 'Dubai, UAE', { shortName: 'Al Hamrawi', note: 'Founder and managing director' }),
    entity('zb-khor', 'bank', 'Khor Gate Trade Bank PJSC', 'AE', 'Dubai, UAE', { shortName: 'Khor Gate', note: 'Working-capital lender' }),
    entity('zb-contract', 'agreement', 'Freight contract ZB-2025-061', 'DE', 'Signed 10 Jun 2025', { shortName: 'Freight contract', labelLines: ['Freight contract', 'ZB-2025-061'], note: 'Two years · electronics from Shenzhen' }),
    entity('zb-velden', 'company', 'Veldenbrück Elektronik GmbH', 'DE', 'Hamburg, Germany', { shortName: 'Veldenbrück', note: 'Customer since June 2025' }),
    entity('zb-jebel', 'port', 'Port of Jebel Ali', 'AE', 'Dubai, UAE', { shortName: 'Jebel Ali', note: 'Transhipment port' }),
  ],
  links: [
    link('ZB01', 'zb-quillon', 'zb-zarqa', 'ownership', 'Owns 24%', '2023-05-08', ['Shareholder extract, Zarqa Bay', 'Dubai Department of Economy and Tourism', '2026-09-22'], 'high', { pct: 24 }),
    link('ZB02', 'zb-larkmoor', 'zb-quillon', 'ownership', 'Owns 100%', '2023-02-14', ['Share certificate no. 1', 'Jebel Ali Free Zone Authority', '2023-02-14'], 'high', { pct: 100 }),
    link('ZB03', 'zb-shuoyuan', 'zb-larkmoor', 'ownership', 'Beneficial owner · 100%', '2022-11-30', ['Beneficial-owner declaration', 'Jebel Ali Free Zone Authority', '2026-09-03'], 'medium', { pct: 100, note: 'Declared by the nominee director. The Seychelles register is not public.' }),
    link('ZB04', 'zb-marsa', 'zb-zarqa', 'ownership', 'Owns 76%', '2018-09-03', ['Shareholder extract, Zarqa Bay', 'Dubai Department of Economy and Tourism', '2026-09-22'], 'high', { pct: 76 }),
    link('ZB05', 'zb-hamrawi', 'zb-marsa', 'ownership', 'Owns 100%', '2018-08-12', ['Trade licence, Marsa Wadi Holding', 'Dubai Department of Economy and Tourism', '2026-08-12'], 'high', { pct: 100 }),
    link('ZB06', 'zb-voss', 'zb-quillon', 'control', 'Only director · nominee', '2023-02-14', ['Register of directors', 'Jebel Ali Free Zone Authority', '2023-02-14']),
    link('ZB07', 'zb-voss', 'zb-larkmoor', 'control', 'Only director · nominee', '2022-11-30', ['Certificate of incumbency', 'Registered agent, Seychelles', '2026-09-03'], 'medium'),
    link('ZB08', 'zb-zarqa', 'zb-contract', 'contract', 'Party to', '2025-06-10', ['Freight contract ZB-2025-061', 'Veldenbrück Elektronik GmbH', '2025-06-10']),
    link('ZB09', 'zb-velden', 'zb-contract', 'contract', 'Party to', '2025-06-10', ['Freight contract ZB-2025-061', 'Veldenbrück Elektronik GmbH', '2025-06-10']),
    link('ZB10', 'zb-zarqa', 'zb-jebel', 'logistics', 'Ships through', '2018-10-01', ['Bills of lading, 2018–26', 'Trade data provider', '2026-09-30']),
    link('ZB11', 'zb-khor', 'zb-zarqa', 'finance', 'Working-capital lender', '2021-01-19', ['Registered charge over receivables', 'Emirates Integrated Registries Company', '2021-01-19']),
  ],
  arrangements: arrangements({
    'zb-zarqa': [872, 539], 'zb-quillon': [810, 348], 'zb-larkmoor': [814, 146], 'zb-shuoyuan': [1012, 150],
    'zb-voss': [639, 244], 'zb-marsa': [859, 760], 'zb-hamrawi': [663, 801], 'zb-khor': [1077, 489],
    'zb-contract': [1023, 707], 'zb-velden': [1099, 893], 'zb-jebel': [680, 597],
  }, {
    'zb-shuoyuan': [948, 205], 'zb-larkmoor': [948, 330], 'zb-quillon': [948, 455], 'zb-zarqa': [948, 580],
    'zb-voss': [728, 205], 'zb-hamrawi': [708, 330], 'zb-marsa': [708, 455], 'zb-khor': [1128, 580],
    'zb-jebel': [748, 580], 'zb-contract': [948, 705], 'zb-velden': [948, 830],
  }),
  markers: [
    { date: '2023-05-08', label: 'Quillon buys in · May 2023', side: 'before' },
    { date: '2025-03-12', label: 'Hotan Shuoyuan listed · Mar 2025', side: 'before' },
  ],
};
