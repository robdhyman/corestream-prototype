// Bulk carrier renamed and reflagged twice in 90 days after listing of its former manager (Piraeus, GR).

import { arrangements, entity, link, ofacSdn, type AuthoredCase } from './authored';

export const kalliste: AuthoredCase = {
  insightId: 'ins-kalliste',
  subjectId: 'kd-ship',
  author: 'E. Lindqvist',
  dek: "The bulk carrier now called Kalliste Dawn has had three names and three flags since July, when the US Treasury listed its manager, Pelagos Strandholm, over forced labor on the ships it crewed. The new manager was formed 12 days after the listing, by a man who had just left Strandholm's board.",
  body: [
    "Strandholm managed the ship from 2019, when it sailed as Pelagos Harmony under the Marshall Islands flag. The Treasury listed the company on 9 July 2026, and the ship's insurer, Norrsund, withdrew cover eight days later. On 4 August the ship became Meltemi Crown under the flag of Palau. On 29 September it became Kalliste Dawn under the flag of the Comoros.",
    "The registered owner, Corvane Shipping, never changed, and neither did the mortgage held by Fjellvik Ship Finance. What changed is the manager. Aktaion Reef Marine was incorporated in Limassol on 21 July, and its only director is Iason Vrakas, who sat on Strandholm's board until the end of June.",
    'Analyst view: the ship is not listed, and a new name is not an offence. But the same people appear to run it, and no insurer has been on record since July. Adrijan Grain chartered it on 2 October, and it is due at Koper on 4 November. The open question for the charterer is who crews the ship now.',
  ],
  entities: [
    entity('kd-ship', 'vessel', 'MV Kalliste Dawn', 'KM', 'Comoros flag · IMO 9618432', { shortName: 'Kalliste Dawn', isSubject: true, note: 'Bulk carrier, 58,000 dwt · third name since July' }),
    entity('kd-strand', 'company', 'Pelagos Strandholm Ship Management S.A.', 'GR', 'Piraeus, Greece', { shortName: 'Strandholm', high: true, flag: 'OFAC SDN · Jul 2026', listings: [ofacSdn('2026-07-09')], note: 'Managed the ship until 12 days after its own listing' }),
    entity('kd-aktaion', 'company', 'Aktaion Reef Marine Ltd.', 'CY', 'Limassol, Cyprus', { shortName: 'Aktaion Reef', high: true, flag: 'New manager · formed 12 days after the listing', note: 'Technical manager since 27 July 2026' }),
    entity('kd-corvane', 'company', 'Corvane Shipping Inc.', 'MH', 'Majuro, Marshall Islands', { shortName: 'Corvane', note: 'Registered owner · owns no other ship' }),
    entity('kd-vrakas', 'person', 'Iason Vrakas', 'GR', 'Piraeus, Greece', { shortName: 'Vrakas', flag: 'Both managers · director of one, then the other', note: 'Left the Strandholm board on 30 June 2026' }),
    entity('kd-palau', 'authority', 'Flag registry, Palau', 'PW', 'Koror, Palau', { shortName: 'Palau registry', note: 'Flag from 4 August to 29 September 2026' }),
    entity('kd-comoros', 'authority', 'Flag registry, Comoros', 'KM', 'Moroni, Comoros', { shortName: 'Comoros registry', note: 'Current flag' }),
    entity('kd-norrsund', 'company', 'Norrsund Marine Mutual', 'SE', 'Gothenburg, Sweden', { shortName: 'Norrsund', note: 'Hull and liability insurer until July 2026' }),
    entity('kd-fjellvik', 'bank', 'Fjellvik Ship Finance AS', 'NO', 'Bergen, Norway', { shortName: 'Fjellvik', note: 'Holds the mortgage on the ship' }),
    entity('kd-charter', 'agreement', 'Time charter KD-2026-10', 'GB', 'Signed 2 Oct 2026', { shortName: 'Time charter', labelLines: ['Time charter', 'KD-2026-10'], note: 'Six months · bulk fertiliser' }),
    entity('kd-adrijan', 'company', 'Adrijan Grain & Fertiliser d.o.o.', 'SI', 'Koper, Slovenia', { shortName: 'Adrijan Grain', note: 'Charterer since October 2026' }),
    entity('kd-koper', 'port', 'Port of Koper', 'SI', 'Koper, Slovenia', { note: 'Next port of call · due 4 November' }),
  ],
  links: [
    link('KD01', 'kd-strand', 'kd-ship', 'control', 'Managed the ship', '2019-03-11', ['Document of compliance, withdrawn', 'Hellenic Ministry of Maritime Affairs', '2026-07-22'], 'high', { until: '2026-07-21' }),
    link('KD02', 'kd-aktaion', 'kd-ship', 'control', 'Technical manager', '2026-07-27', ['Continuous synopsis record no. 4', 'Flag registry, Palau', '2026-08-04']),
    link('KD03', 'kd-corvane', 'kd-ship', 'ownership', 'Owns 100%', '2019-02-20', ['Transcript of register', 'Flag registry, Comoros', '2026-09-29'], 'high', { pct: 100 }),
    link('KD04', 'kd-vrakas', 'kd-strand', 'control', 'Director until June 2026', '2016-05-10', ['Board minutes filed with the General Commercial Registry', 'GEMI, Greece', '2026-07-01'], 'high', { until: '2026-06-30' }),
    link('KD05', 'kd-vrakas', 'kd-aktaion', 'control', 'Only director', '2026-07-21', ['Certificate of directors and secretary', 'Registrar of Companies, Cyprus', '2026-07-21']),
    link('KD06', 'kd-palau', 'kd-ship', 'regulatory', 'Flag, as Meltemi Crown', '2026-08-04', ['Continuous synopsis record no. 4', 'Flag registry, Palau', '2026-08-04'], 'high', { until: '2026-09-29' }),
    link('KD07', 'kd-comoros', 'kd-ship', 'regulatory', 'Flag, as Kalliste Dawn', '2026-09-29', ['Provisional certificate of registry', 'Flag registry, Comoros', '2026-09-29']),
    link('KD08', 'kd-norrsund', 'kd-ship', 'finance', 'Insurer · cover withdrawn', '2019-03-15', ['Notice of cessation of cover', 'Norrsund Marine Mutual', '2026-07-17'], 'high', { until: '2026-07-17' }),
    link('KD09', 'kd-fjellvik', 'kd-corvane', 'finance', 'Mortgage lender', '2019-02-20', ['Preferred ship mortgage, recorded', 'Marshall Islands Maritime Administrator', '2019-02-20']),
    link('KD10', 'kd-ship', 'kd-charter', 'contract', 'Chartered under', '2026-10-02', ['Fixture report, week 40', 'Broker circular', '2026-10-05'], 'medium'),
    link('KD11', 'kd-adrijan', 'kd-charter', 'contract', 'Charterer', '2026-10-02', ['Fixture report, week 40', 'Broker circular', '2026-10-05'], 'medium'),
    link('KD12', 'kd-ship', 'kd-koper', 'logistics', 'Due to discharge at', '2026-10-24', ['Pre-arrival notice', 'Port of Koper', '2026-10-24']),
  ],
  arrangements: arrangements({
    'kd-ship': [866, 526], 'kd-strand': [1064, 429], 'kd-aktaion': [913, 327], 'kd-corvane': [942, 733],
    'kd-vrakas': [1092, 233], 'kd-palau': [786, 732], 'kd-comoros': [666, 648], 'kd-norrsund': [652, 498],
    'kd-fjellvik': [1058, 891], 'kd-charter': [742, 349], 'kd-adrijan': [613, 195], 'kd-koper': [1057, 625],
  }, {
    'kd-ship': [889, 643], 'kd-strand': [808, 393], 'kd-aktaion': [688, 518], 'kd-corvane': [968, 393],
    'kd-vrakas': [628, 268], 'kd-palau': [708, 643], 'kd-comoros': [1048, 643], 'kd-norrsund': [1068, 518],
    'kd-fjellvik': [968, 268], 'kd-charter': [889, 768], 'kd-adrijan': [889, 893], 'kd-koper': [1048, 768],
  }),
  markers: [
    { date: '2026-07-09', label: 'Manager listed · Jul 2026', side: 'before' },
  ],
};
