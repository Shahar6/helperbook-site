/*
 * HelperBook calculators: the maths only, no page code. Runs in the browser (window.HelperBookCalc)
 * and in Node (require), so the app's tests can check it gives exactly the same answers as the app.
 *
 * Everything runs on your own device. Nothing you type is sent anywhere or stored.
 *
 * The rule values are copied from the app's rules file (src/rules/sg-mdw.ts), with the same
 * Ministry of Manpower (MOM) sources. When a rule changes, change it in both places.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HelperBookCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    // Daily rate = monthly salary / 26 (MOM FAQ: "$650 / 26 = $25").
    dailyRateDivisor: 26,
    // Pay at least 1 day's salary for each rest day worked (or give a replacement rest day in the
    // same month, by prior written agreement). Paid with the next monthly salary.
    restDayWorkedMinCompensationDays: 1,
    // Since 1 Jan 2023: at least 1 rest day a month must be taken, not paid out.
    minNonCompensableRestDaysPerMonth: 1,
    // Salary must be paid within 7 days after the last day of the salary period.
    paymentDeadlineDaysAfterPeriodEnd: 7,
    // The oldest "last checked" date of these rules in the app.
    lastChecked: '2026-12-05',
  };

  /** "650", "650.5", "S$1,234.50" → cents (integer). Null for anything else. */
  function parseDollarsToCents(input) {
    var cleaned = String(input).trim().replace(/^S?\$/i, '').replace(/,/g, '');
    var match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(cleaned);
    if (!match) return null;
    var cents = Number((match[2] || '').padEnd(2, '0'));
    var total = Number(match[1]) * 100 + cents;
    return Number.isSafeInteger(total) ? total : null;
  }

  /** Monthly salary / 26, rounded half-up to the cent, in whole cents (no floating point). */
  function dailyRateCents(monthlySalaryCents) {
    var d = RULES.dailyRateDivisor;
    return Math.floor((2 * monthlySalaryCents + d) / (2 * d));
  }

  /** At least one day's salary per rest day worked: the rounded daily rate × days. */
  function restDayPayCents(monthlySalaryCents, restDaysWorked) {
    return dailyRateCents(monthlySalaryCents) * RULES.restDayWorkedMinCompensationDays * restDaysWorked;
  }

  /** 123450 → "S$1,234.50" (the format the app and its PDFs use). */
  function formatCentsSgd(cents) {
    var dollars = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return 'S$' + dollars + '.' + String(cents % 100).padStart(2, '0');
  }

  // Dates are "yyyy-mm-dd" strings. The maths is done in UTC so the visitor's time zone can't
  // shift a day.
  function parseIso(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return null;
    var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return d.getUTCDate() === Number(m[3]) ? d : null;
  }

  function toIso(d) {
    return d.toISOString().slice(0, 10);
  }

  /** Last day the salary may be paid: the period's last day + 7 days. Null for a bad date. */
  function paymentDueDate(periodEndIso) {
    var d = parseIso(periodEndIso);
    if (!d) return null;
    d.setUTCDate(d.getUTCDate() + RULES.paymentDeadlineDaysAfterPeriodEnd);
    return toIso(d);
  }

  /** "2026-12" → "2026-12-31". */
  function lastDayOfMonth(yearMonth) {
    var m = /^(\d{4})-(\d{2})$/.exec(yearMonth);
    if (!m) return null;
    return toIso(new Date(Date.UTC(Number(m[1]), Number(m[2]), 0)));
  }

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  /** "2026-12-07" → "Monday, 7 December 2026". */
  function formatLongDate(iso) {
    var d = parseIso(iso);
    if (!d) return '';
    return (
      DAYS[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' +
      d.getUTCFullYear()
    );
  }

  return {
    RULES: RULES,
    parseDollarsToCents: parseDollarsToCents,
    dailyRateCents: dailyRateCents,
    restDayPayCents: restDayPayCents,
    formatCentsSgd: formatCentsSgd,
    paymentDueDate: paymentDueDate,
    lastDayOfMonth: lastDayOfMonth,
    formatLongDate: formatLongDate,
  };
});
