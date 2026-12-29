// Customs broker fined after screening lapse; contract with regional port operator under review (Antwerp, BE).

import { arrangements, entity, link, uflpa, type AuthoredCase } from './authored';

export const scheldemond: AuthoredCase = {
  insightId: 'ins-scheldemond',
  subjectId: 'sc-broker',
  author: 'T. Achterberg',
  dek: 'Belgian customs fined Scheldemond Customs & Clearance €410,000 on 19 October for clearing 14 consignments of tomato paste under a false origin. The paste came from Aksu Hongtai, a Xinjiang producer on the UFLPA Entity List. Noorderkaai Port Services is now reviewing its contract with the broker.',
  body: [
    'The consignments cleared in Antwerp between 2 March and 15 May 2026, while Scheldemond had its screening switched off during a move to a new system. The papers named Zhetysu Steppe Commodities of Almaty as the producer. Customs found that the company has no processing plant and traced the paste to Aksu Hongtai.',
    'The importer was Marivelle Alimentaire in Lille, a client since 2024. Scheldemond told customs that it had paused the screening itself and that its software supplier, Lijstwacht, was not at fault. Its head of compliance, Annelore Dewachter, left at the end of June. Its owner, Brandaris Logistics, has made no statement.',
    "Analyst view: the fine is for the false origin. The listing is American and does not bind a Belgian broker. It still matters to Noorderkaai, whose agreement lets it leave if the broker's screening fails. The open question is how many other clients' goods went through in those 11 weeks.",
  ],
  entities: [
    entity('sc-broker', 'company', 'Scheldemond Customs & Clearance NV', 'BE', 'Antwerp, Belgium', { shortName: 'Scheldemond', isSubject: true, flag: 'Customs fine · €410,000 · Oct 2026', note: 'Customs broker' }),
    entity('sc-customs', 'authority', 'Belgian Customs and Excise', 'BE', 'Brussels, Belgium', { shortName: 'Belgian customs', note: 'Issued the fine' }),
    entity('sc-steppe', 'company', 'Zhetysu Steppe Commodities LLP', 'KZ', 'Almaty, Kazakhstan', { shortName: 'Zhetysu Steppe', high: true, flag: 'False origin · no processing plant found', note: 'Declared producer of the paste' }),
    entity('sc-aksu', 'company', 'Aksu Hongtai Tomato Products Co., Ltd.', 'CN', 'Aksu, Xinjiang', { shortName: 'Aksu Hongtai', high: true, flag: 'UFLPA Entity List · Aug 2024', listings: [uflpa('2024-08-09')], note: 'Actual producer of the paste' }),
    entity('sc-marivelle', 'company', 'Marivelle Alimentaire SA', 'FR', 'Lille, France', { shortName: 'Marivelle', note: 'Importer of the 14 consignments' }),
    entity('sc-agree', 'agreement', 'Clearance agreement NK-2023-08', 'BE', 'Signed 28 Aug 2023', { shortName: 'Clearance agreement', labelLines: ['Clearance agreement', 'NK-2023-08'], note: 'Under review since 21 October 2026' }),
    entity('sc-noorder', 'company', 'Noorderkaai Port Services NV', 'BE', 'Ghent, Belgium', { shortName: 'Noorderkaai', note: 'Regional port operator' }),
    entity('sc-brandaris', 'company', 'Brandaris Logistics Groep BV', 'NL', 'Rotterdam, Netherlands', { shortName: 'Brandaris', note: 'Owns all of Scheldemond' }),
    entity('sc-dewachter', 'person', 'Annelore Dewachter', 'BE', 'Antwerp, Belgium', { shortName: 'Dewachter', note: 'Head of compliance until June 2026' }),
    entity('sc-lijst', 'company', 'Lijstwacht Screening BV', 'NL', 'Utrecht, Netherlands', { shortName: 'Lijstwacht', note: 'Screening software · not at fault' }),
    entity('sc-joris', 'bank', 'Sint-Jorisbank NV', 'BE', 'Antwerp, Belgium', { shortName: 'Sint-Jorisbank', note: 'Guarantees the duties the broker owes' }),
    entity('sc-antwerp', 'port', 'Port of Antwerp', 'BE', 'Antwerp, Belgium', { note: 'Where the consignments cleared' }),
  ],
  links: [
    link('SC01', 'sc-customs', 'sc-broker', 'regulatory', 'Fined €410,000', '2026-10-19', ['Penalty decision', 'Belgian Customs and Excise', '2026-10-19']),
    link('SC02', 'sc-customs', 'sc-steppe', 'regulatory', 'Rejected its origin claim', '2026-08-21', ['Origin verification report', 'Belgian Customs and Excise', '2026-08-21']),
    link('SC03', 'sc-aksu', 'sc-steppe', 'supply', 'Shipped the paste to', '2025-10-14', ['Rail waybills, Aksu to Almaty', 'Origin verification report, annex 3', '2026-08-21'], 'medium', { note: 'Covers 11 of the 14 consignments.' }),
    link('SC04', 'sc-steppe', 'sc-marivelle', 'supply', 'Sold the paste to', '2025-11-03', ['Commercial invoices, 14 consignments', 'Marivelle Alimentaire SA', '2026-06-18']),
    link('SC05', 'sc-broker', 'sc-marivelle', 'logistics', 'Clears imports for', '2024-02-12', ['Power of attorney for customs', 'Marivelle Alimentaire SA', '2024-02-12']),
    link('SC06', 'sc-broker', 'sc-agree', 'contract', 'Party to', '2023-08-28', ['Clearance agreement NK-2023-08', 'Noorderkaai Port Services NV', '2023-08-28']),
    link('SC07', 'sc-noorder', 'sc-agree', 'contract', 'Party to · reviewing it', '2023-08-28', ['Statement on the clearance agreement', 'Noorderkaai Port Services NV', '2026-10-21']),
    link('SC08', 'sc-brandaris', 'sc-broker', 'ownership', 'Owns 100%', '2017-04-03', ['Shareholder notice', 'Crossroads Bank for Enterprises, Belgium', '2026-01-15'], 'high', { pct: 100 }),
    link('SC09', 'sc-dewachter', 'sc-broker', 'control', 'Head of compliance', '2021-02-01', ['Notice of departure', 'Belgian Official Gazette', '2026-07-08'], 'high', { until: '2026-06-30' }),
    link('SC10', 'sc-lijst', 'sc-broker', 'supply', 'Screening software', '2022-01-10', ['Penalty decision, paragraph 18', 'Belgian Customs and Excise', '2026-10-19']),
    link('SC11', 'sc-joris', 'sc-broker', 'finance', 'Customs guarantee', '2019-05-06', ['Comprehensive guarantee certificate', 'Belgian Customs and Excise', '2019-05-06']),
    link('SC12', 'sc-broker', 'sc-antwerp', 'logistics', 'Clears goods at', '2017-06-01', ['Register of customs representatives', 'Belgian Customs and Excise', '2026-01-02']),
  ],
  arrangements: arrangements({
    'sc-broker': [868, 540], 'sc-customs': [753, 349], 'sc-steppe': [848, 162], 'sc-aksu': [648, 129],
    'sc-marivelle': [937, 342], 'sc-agree': [965, 732], 'sc-noorder': [1077, 908], 'sc-brandaris': [1065, 621],
    'sc-dewachter': [670, 530], 'sc-lijst': [695, 680], 'sc-joris': [822, 752], 'sc-antwerp': [1067, 464],
  }, {
    'sc-broker': [948, 643], 'sc-customs': [768, 643], 'sc-steppe': [608, 643], 'sc-aksu': [608, 518],
    'sc-marivelle': [768, 768], 'sc-agree': [948, 768], 'sc-noorder': [948, 893], 'sc-brandaris': [948, 518],
    'sc-dewachter': [768, 518], 'sc-lijst': [1128, 768], 'sc-joris': [1108, 518], 'sc-antwerp': [1108, 643],
  }),
  markers: [
    { date: '2024-08-09', label: 'Aksu Hongtai listed · Aug 2024', side: 'before' },
    { date: '2026-03-02', label: 'Screening off · Mar 2026', side: 'before' },
  ],
};
