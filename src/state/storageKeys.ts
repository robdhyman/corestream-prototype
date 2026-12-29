// What this prototype keeps in the browser's local storage. One place, so the app and the browser suite agree.

/** Set once a visitor has closed the introduction. Nothing else is stored, and nothing is sent anywhere. */
export const INTRO_SEEN_KEY = 'corestream-prototype:intro-seen';
/** The value written under that key. Read it as "any value means seen": test for presence, not for this string. */
export const INTRO_SEEN_VALUE = '1';
