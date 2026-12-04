// Rest-day pay calculator. Runs only in your browser: nothing is sent anywhere or saved.
(function () {
  'use strict';
  var C = window.HelperBookCalc;
  var salary = document.getElementById('salary');
  var days = document.getElementById('days');
  var result = document.getElementById('result');

  function setError(input, message) {
    var el = document.getElementById(input.id + '-error');
    el.textContent = message || '';
    el.hidden = !message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function line(text, className) {
    var p = document.createElement('p');
    p.textContent = text;
    if (className) p.className = className;
    return p;
  }

  function update() {
    var cents = C.parseDollarsToCents(salary.value);
    var daysText = days.value.trim();
    var n = /^\d{1,2}$/.test(daysText) ? Number(daysText) : NaN;
    var salaryOk = cents !== null && cents > 0;
    var daysOk = !isNaN(n) && n <= 31;

    setError(salary, salary.value.trim() && !salaryOk ? 'Enter an amount like 650 or 650.50' : '');
    setError(days, daysText && !daysOk ? 'Enter a whole number of days, like 1 or 2' : '');

    result.replaceChildren();
    if (!salaryOk || !daysOk) {
      result.hidden = true;
      return;
    }
    var rate = C.dailyRateCents(cents);
    var pay = C.restDayPayCents(cents, n);
    result.append(
      line('Daily rate: ' + C.formatCentsSgd(rate) + ' (' + C.formatCentsSgd(cents) + ' ÷ ' +
        C.RULES.dailyRateDivisor + ')'),
      line('Pay for ' + n + (n === 1 ? ' rest day' : ' rest days') + ' worked: ' +
        C.formatCentsSgd(pay), 'big'),
      line('This is the minimum, on top of the monthly salary.')
    );
    result.hidden = false;
  }

  document.getElementById('rest-day-form').addEventListener('submit', function (e) {
    e.preventDefault();
  });
  salary.addEventListener('input', update);
  days.addEventListener('input', update);
  update();
})();
