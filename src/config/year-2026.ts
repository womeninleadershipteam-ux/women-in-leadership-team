/**
 * Editable config for the /2026 retrospective page.
 *
 * Set a value (non-empty string) to reveal the corresponding button/date.
 * Leave empty to keep it hidden and fall back to the default copy.
 */
export const year2026Config: {
  /** Downloadable reflection card URL. The download button renders only when set. */
  reflectionCardUrl: string;
  /** WIL 9.0 date, e.g. "January 2027". Falls back to the Instagram line when empty. */
  wil9Date: string;
} = {
  reflectionCardUrl: '/cards/reflection-2027.png',
  wil9Date: '',
};
