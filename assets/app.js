/* Yebo Apply - shell behaviour.
   The sign-up form posts to the Yebo Apply backend and tells the truth about
   what happened. The sign-in form is still a preview: accounts open later. */

(function () {
  'use strict';

  var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  var SIGNUP_ENDPOINT = 'https://yebo-apply-admin.yeboapply.workers.dev/api/apply';
  var SA_PHONE = /^(?:\+27|0)\s?[6-8][0-9]\s?[0-9]{3}\s?[0-9]{4}$/;

  function $(id) { return document.getElementById(id); }

  function setError(input, errorEl, message) {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.classList.add('show');
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.classList.remove('show');
    }
  }

  /* password show / hide */
  Array.prototype.forEach.call(document.querySelectorAll('.toggle-pw'), function (btn) {
    btn.addEventListener('click', function () {
      var input = $(btn.getAttribute('data-target'));
      if (!input) return;
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? 'Hide' : 'Show';
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      input.focus();
    });
  });

  /* clear an error as soon as the person fixes it */
  Array.prototype.forEach.call(document.querySelectorAll('.input'), function (input) {
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') {
        var err = $(input.id + '-error');
        if (err) setError(input, err, '');
      }
    });
  });

  /* forgot password note */
  var forgot = $('forgot-link');
  if (forgot) {
    forgot.addEventListener('click', function (e) {
      e.preventDefault();
      var note = $('forgot-note');
      note.classList.toggle('show');
    });
  }

  function validateSignup() {
    var ok = true;

    var name = $('name');
    if (name.value.trim().length < 2) {
      setError(name, $('name-error'), 'Put your name in, the way it should appear on your CV.');
      ok = false;
    } else { setError(name, $('name-error'), ''); }

    var email = $('email');
    if (!EMAIL.test(email.value.trim())) {
      setError(email, $('email-error'), 'That email does not look right. Check it and try again.');
      ok = false;
    } else { setError(email, $('email-error'), ''); }

    var phone = $('phone');
    if (!SA_PHONE.test(phone.value.trim())) {
      setError(phone, $('phone-error'), 'Use a South African mobile number, like 061 495 1289.');
      ok = false;
    } else { setError(phone, $('phone-error'), ''); }

    var pw = $('password');
    if (pw) {
      if (pw.value.length < 8) {
        setError(pw, $('password-error'), 'Make it at least 8 characters.');
        ok = false;
      } else { setError(pw, $('password-error'), ''); }
    }

    var agree = $('agree');
    var agreeErr = $('agree-error');
    if (!agree.checked) {
      agreeErr.classList.add('show');
      ok = false;
    } else { agreeErr.classList.remove('show'); }

    return ok;
  }

  function validateSignin() {
    var ok = true;
    var email = $('email');
    if (!EMAIL.test(email.value.trim())) {
      setError(email, $('email-error'), 'That email does not look right. Check it and try again.');
      ok = false;
    } else { setError(email, $('email-error'), ''); }

    var pw = $('password');
    if (pw) {
      if (pw.value.length < 1) {
        setError(pw, $('password-error'), 'Put your password in.');
        ok = false;
      } else { setError(pw, $('password-error'), ''); }
    }

    return ok;
  }

  function finish(btn, form, result, focusTarget) {
    btn.removeAttribute('aria-busy');
    btn.disabled = false;
    form.style.display = 'none';
    result.classList.add('show');
    if (focusTarget) {
      var h = result.querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    }
  }

  var signup = $('signup-form');
  if (signup) {
    signup.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateSignup()) {
        var firstBad = signup.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      var btn = $('signup-submit');
      btn.setAttribute('aria-busy', 'true');
      btn.disabled = true;

      var payload = {
        name: $('name').value.trim(),
        email: $('email').value.trim(),
        phone: $('phone').value.trim(),
        consent: $('agree').checked,
        website: ''
      };

      var done = function (ok) {
        var first = payload.name.split(/\s+/)[0];
        var title = $('result-title');
        var body = $('result-body');
        if (ok) {
          if (title) title.textContent = first ? 'Thank you, ' + first + '.' : 'Thank you.';
          body.textContent = 'Your details are with Yebo Apply. We will message you on WhatsApp when accounts open. Nothing is sent on your behalf until you approve the rules.';
          finish(btn, signup, $('signup-result'), true);
        } else {
          btn.removeAttribute('aria-busy');
          btn.disabled = false;
          var err = $('signup-send-error');
          if (err) err.classList.add('show');
        }
      };

      fetch(SIGNUP_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          done(r.ok && data && data.ok === true);
        });
      }).catch(function () { done(false); });
    });
  }

  var signin = $('signin-form');
  if (signin) {
    signin.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateSignin()) {
        var firstBad = signin.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      var btn = $('signin-submit');
      btn.setAttribute('aria-busy', 'true');
      btn.disabled = true;

      window.setTimeout(function () {
        finish(btn, signin, $('signin-result'), true);
      }, 850);
    });
  }
})();
