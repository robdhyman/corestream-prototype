// The authored Insights, one file each. ../case.ts ties each to its Feed card by insightId.

import type { AuthoredCase } from './authored';
import { kalliste } from './kalliste';
import { thanhLam } from './thanh-lam';
import { zarqaBay } from './zarqa-bay';
import { scheldemond } from './scheldemond';
import { karadere } from './karadere';
import { selasih } from './selasih';

export type { AuthoredCase, TimelineMarker } from './authored';
export const authoredCases: AuthoredCase[] = [kalliste, thanhLam, zarqaBay, scheldemond, karadere, selasih];
