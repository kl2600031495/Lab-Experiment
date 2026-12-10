(function () {
  'use strict';

  var form = document.getElementById('appointment-form');
  var summary = document.getElementById('error-summary');
  var list = document.getElementById('error-list');
  var status = document.getElementById('form-status');
  var dateInput = document.getElementById('date');

  // Earliest bookable date is today (local time).
  var now = new Date();
  var today = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0');
  dateInput.min = today;

  // Each rule returns an error message, or '' when the field is valid.
  var rules = [
    { id: 'full-name', check: function (el) {
        return el.value.trim() ? '' : 'Enter your full name.';
    }},
    { id: 'phone', check: function (el) {
        var v = el.value.trim();
        if (!v) return 'Enter your phone number.';
        if (!/^[0-9]{10}$/.test(v)) return 'Enter a 10-digit phone number, for example 9876543210.';
        return '';
    }},
    { id: 'email', check: function (el) {
        if (!el.value.trim()) return 'Enter your email address.';
        if (!el.validity.valid) return 'Enter an email address in the format name@example.com.';
        return '';
    }},
    { id: 'department', check: function (el) {
        return el.value ? '' : 'Select a department.';
    }},
    { id: 'date', check: function (el) {
        if (!el.value) return 'Choose a preferred date.';
        if (el.value < today) return 'Choose today or a future date.';
        return '';
    }}
  ];

  function setError(el, msg) {
    var err = document.getElementById(el.id + '-error');
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      err.textContent = msg;
      err.hidden = false;
    } else {
      el.removeAttribute('aria-invalid');
      err.textContent = '';
      err.hidden = true;
    }
  }

  function validateContact() {
    var radios = form.querySelectorAll('input[name="contact"]');
    var err = document.getElementById('contact-error');
    if (form.querySelector('input[name="contact"]:checked')) {
      err.hidden = true; err.textContent = '';
      return null;
    }
    err.textContent = 'Choose how we should contact you.';
    err.hidden = false;
    return { el: radios[0], msg: 'Choose how we should contact you.' };
  }

  function validate() {
    var problems = [];
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      var msg = r.check(el);
      setError(el, msg);
      if (msg) problems.push({ el: el, msg: msg });
    });
    var c = validateContact();
    if (c) problems.push(c);
    return problems;
  }

  function showSummary(problems) {
    list.innerHTML = '';
    problems.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + p.el.id;
      a.textContent = p.msg;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        p.el.focus();
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    summary.hidden = false;
    summary.focus(); // moves keyboard and screen-reader users to the errors
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var problems = validate();
    if (problems.length) {
      showSummary(problems);
      return;
    }
    summary.hidden = true;
    var dept = form.department.options[form.department.selectedIndex].text;
    status.textContent = 'Thank you. Your ' + dept + ' appointment request for ' +
      form.date.value + ' has been received. We will contact you by ' +
      form.contact.value + ' to confirm.';
    status.focus();
    form.reset();
  });

  // Re-check a field when the user leaves it, once it has a value or an error.
  rules.forEach(function (r) {
    var el = document.getElementById(r.id);
    el.addEventListener('blur', function () {
      if (el.hasAttribute('aria-invalid') || el.value) setError(el, r.check(el));
    });
  });
})();
