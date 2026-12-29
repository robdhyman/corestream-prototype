// Recruitment agency named in audit supplied workers to two electronics plants in the watch set (Penang, MY).

import { arrangements, entity, link, type AuthoredCase } from './authored';

export const selasih: AuthoredCase = {
  insightId: 'ins-selasih',
  subjectId: 'se-agency',
  author: 'A. Prendergast',
  dek: "An audit at Seri Delima Microelectronics found that workers hired through Tanjung Selasih Manpower had paid up to nine months' wages for their jobs and could not keep their own passports. The same agency supplied workers to Kulim Ridge Assembly. Both plants make parts for Ostrander Devices.",
  body: [
    "Calderbrook Assurance interviewed 62 workers at Seri Delima in August 2026. Most of them had paid Himchuli Overseas Employment, the agency's recruiter in Kathmandu. Permit records show the agency placed 382 workers in all: 214 at Seri Delima and 168 at Kulim Ridge.",
    'The workers live in hostels run by Mutiara Timur, where the auditors found passports in an office safe. Azhari Muntalib owns 60% of the agency. A phone number filed for the hostel company matches his, but no record shows that he runs it, so that Link stays Unconfirmed.',
    "Analyst view: the audit covered Seri Delima only. Recruitment debt and held passports are both on the International Labour Organization's list of signs of forced labor. The open question for Ostrander is whether the same terms apply at Kulim Ridge, which nobody has audited.",
  ],
  entities: [
    entity('se-agency', 'company', 'Tanjung Selasih Manpower Sdn. Bhd.', 'MY', 'George Town, Penang', { shortName: 'Tanjung Selasih', isSubject: true, flag: 'Audit finding · fees and held passports', note: 'Recruitment agency' }),
    entity('se-delima', 'company', 'Seri Delima Microelectronics Sdn. Bhd.', 'MY', 'Bayan Lepas, Penang', { shortName: 'Seri Delima', note: 'Electronics plant · in the watch set' }),
    entity('se-kulim', 'company', 'Kulim Ridge Assembly Sdn. Bhd.', 'MY', 'Kulim, Kedah', { shortName: 'Kulim Ridge', note: 'Electronics plant · in the watch set · not audited' }),
    entity('se-himchuli', 'company', 'Himchuli Overseas Employment Pvt. Ltd.', 'NP', 'Kathmandu, Nepal', { shortName: 'Himchuli Overseas', high: true, flag: "Recruitment fees · up to nine months' wages", note: 'Recruits for the agency in Nepal' }),
    entity('se-meghna', 'company', 'Meghna Crest Recruiting Ltd.', 'BD', 'Dhaka, Bangladesh', { shortName: 'Meghna Crest', note: 'Recruits for the agency in Bangladesh' }),
    entity('se-hostel', 'company', 'Mutiara Timur Hostel Services Sdn. Bhd.', 'MY', 'Bukit Mertajam, Penang', { shortName: 'Mutiara Timur', high: true, flag: 'Held passports · found in an office safe', note: "Runs the workers' hostels" }),
    entity('se-azhari', 'person', 'Azhari Muntalib', 'MY', 'George Town, Penang', { note: 'Majority owner of the agency' }),
    entity('se-audit', 'agreement', 'Social audit SA-2026-3391', 'SG', 'Issued 31 Aug 2026', { shortName: 'Social audit', labelLines: ['Social audit', 'SA-2026-3391'], note: '62 interviews at one plant' }),
    entity('se-calder', 'company', 'Calderbrook Assurance Ltd.', 'SG', 'Singapore', { shortName: 'Calderbrook', note: 'Auditor' }),
    entity('se-labour', 'authority', 'Department of Labour, Malaysia', 'MY', 'Putrajaya, Malaysia', { shortName: 'Labour Department', note: "Licenses the agency" }),
    entity('se-ostrander', 'company', 'Ostrander Devices Inc.', 'US', 'San Jose, California', { shortName: 'Ostrander', badges: ['public'], note: 'Buys from both plants' }),
  ],
  links: [
    link('SE01', 'se-agency', 'se-delima', 'supply', 'Supplied 214 workers', '2023-07-03', ['Work permit records, 2023–26', 'Immigration Department of Malaysia', '2026-09-14']),
    link('SE02', 'se-agency', 'se-kulim', 'supply', 'Supplied 168 workers', '2024-01-22', ['Work permit records, 2024–26', 'Immigration Department of Malaysia', '2026-09-14']),
    link('SE03', 'se-himchuli', 'se-agency', 'supply', 'Recruits in Nepal', '2022-09-12', ['Demand letters, attested', 'Department of Foreign Employment, Nepal', '2026-03-18']),
    link('SE04', 'se-meghna', 'se-agency', 'supply', 'Recruits in Bangladesh', '2023-02-06', ['Recruiting agreement', 'Tanjung Selasih Manpower Sdn. Bhd.', '2023-02-06'], 'medium'),
    link('SE05', 'se-hostel', 'se-agency', 'contract', 'Houses its workers', '2022-10-01', ['Certificate of accommodation', 'Department of Labour, Malaysia', '2025-10-01']),
    link('SE06', 'se-azhari', 'se-agency', 'ownership', 'Owns 60%', '2016-03-21', ['Company profile, Tanjung Selasih Manpower', 'Companies Commission of Malaysia', '2026-09-02'], 'high', { pct: 60 }),
    link('SE07', 'se-azhari', 'se-hostel', 'control', 'Same phone number on file', '2022-08-15', ['Business contact details, Mutiara Timur', 'Companies Commission of Malaysia', '2026-09-02'], 'low', { note: 'The number matches. No filing names him.' }),
    link('SE08', 'se-audit', 'se-agency', 'research', 'Names the agency', '2026-08-31', ['Social audit SA-2026-3391, finding 2', 'Calderbrook Assurance Ltd.', '2026-08-31']),
    link('SE09', 'se-audit', 'se-delima', 'research', 'Audited this plant', '2026-08-31', ['Social audit SA-2026-3391, scope', 'Calderbrook Assurance Ltd.', '2026-08-31']),
    link('SE10', 'se-calder', 'se-audit', 'contract', 'Carried out', '2026-08-10', ['Audit engagement letter', 'Seri Delima Microelectronics Sdn. Bhd.', '2026-08-10']),
    link('SE11', 'se-labour', 'se-agency', 'regulatory', 'Agency licence', '2016-05-02', ['Register of private employment agencies', 'Department of Labour, Malaysia', '2026-01-10']),
    link('SE12', 'se-delima', 'se-ostrander', 'supply', 'Sells circuit boards to', '2021-03-15', ['Supplier list, 2026', 'Ostrander Devices Inc.', '2026-05-30']),
    link('SE13', 'se-kulim', 'se-ostrander', 'supply', 'Sells chargers to', '2022-06-01', ['Supplier list, 2026', 'Ostrander Devices Inc.', '2026-05-30']),
  ],
  arrangements: arrangements({
    'se-agency': [835, 518], 'se-delima': [1031, 443], 'se-kulim': [933, 333], 'se-himchuli': [865, 716],
    'se-meghna': [707, 681], 'se-hostel': [625, 396], 'se-azhari': [779, 308], 'se-audit': [1002, 644],
    'se-calder': [1088, 830], 'se-labour': [611, 567], 'se-ostrander': [1117, 254],
  }, {
    'se-agency': [908, 393], 'se-delima': [868, 643], 'se-kulim': [728, 518], 'se-himchuli': [1088, 393],
    'se-meghna': [748, 268], 'se-hostel': [1088, 268], 'se-azhari': [948, 143], 'se-audit': [1068, 518],
    'se-calder': [1068, 643], 'se-labour': [728, 393], 'se-ostrander': [728, 643],
  }),
  markers: [
    { date: '2023-07-03', label: 'First workers placed · Jul 2023', side: 'before' },
    { date: '2026-08-31', label: 'Audit issued · Aug 2026', side: 'before' },
  ],
};
