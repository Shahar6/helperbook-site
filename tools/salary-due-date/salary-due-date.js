// Salary due-date calculator. Runs only in your browser: nothing is sent anywhere or saved.
(function () {
  'use strict';
  var C = window.HelperBookCalc;
  var month = document.getElementById('month');
  var end = document.getElementById('end');
  var result = document.getElementById('result');

  // Today in Singapore as yyyy-mm-dd, whatever the visitor's time zone.
  var today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());

  // Browsers without a month picker show a text box: say what to type.
  if (month.type !== 'month') month.placeholder = today.slice(0, 7);
  month.value = today.slice(0, 7);

  function line(text, className) {
    var p = document.createElement('p');
    p.textContent = text;
    if (className) p.className = className;
    return p;
  }

  function update() {
    var periodEnd = end.value ? end.value : C.lastDayOfMonth(month.value.trim());
    var due = periodEnd ? C.paymentDueDate(periodEnd) : null;
    result.replaceChildren();
    if (!due) {
      result.hidden = true;
      return;
    }
    result.append(
      line('Pay by ' + C.formatLongDate(due), 'big'),
      line(C.RULES.paymentDeadlineDaysAfterPeriodEnd + ' days after the salary period ends on ' +
        C.formatLongDate(periodEnd) + '.')
    );
    if (due < today) result.append(line('That date has passed.'));
    else if (due === today) result.append(line('That is today.'));
    result.hidden = false;
  }

  document.getElementById('due-form').addEventListener('submit', function (e) {
    e.preventDefault();
  });
  // One or the other: choosing a month clears the custom date, and the other way round.
  month.addEventListener('input', function () {
    end.value = '';
    update();
  });
  end.addEventListener('input', function () {
    if (end.value) month.value = '';
    update();
  });
  update();
})();
