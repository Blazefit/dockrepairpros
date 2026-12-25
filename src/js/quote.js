/* Cape Coral homeowner quote flow. The form still posts as one page when this script does not run. */
(() => {
  'use strict';
  const form = document.getElementById('quoteForm');
  if (!form) return;

  const steps = Array.from(form.querySelectorAll('.quote-step'));
  const progress = document.querySelector('[data-quote-progress]');
  const progressLabel = document.getElementById('quote-progress-label');
  const progressBar = document.querySelector('[data-quote-bar]');
  const live = document.querySelector('[data-quote-live]');
  const nav = form.querySelector('[data-quote-nav]');
  const backBtn = form.querySelector('[data-quote-back]');
  const nextBtn = form.querySelector('[data-quote-next]');
  const liftFields = form.querySelector('[data-lift-fields]');
  const subject = form.querySelector('#quote_subject');
  const summary = form.querySelector('[data-quote-summary]');
  const summaryList = form.querySelector('[data-quote-summary-list]');
  const editBtn = form.querySelector('[data-quote-edit]');
  const dock = document.querySelector('.quote-dock');
  const dockBack = document.querySelector('[data-dock-back]');
  const dockNext = document.querySelector('[data-dock-next]');
  const submitBtn = form.querySelector('[type="submit"]');
  const panel = document.querySelector('.quote-panel');
  const total = steps.length;
  let index = 0;

  const selected = name => {
    const field = form.querySelector('input[name="' + name + '"]:checked');
    return field ? field.value : '';
  };

  const selectedLabel = name => {
    const field = form.querySelector('input[name="' + name + '"]:checked');
    if (!field) return '';
    const span = field.closest('label') && field.closest('label').querySelector('span');
    return span ? span.textContent.trim() : field.value;
  };

  const projectInput = () => form.querySelector('input[name="project_type"]:checked');

  const errorEl = name => form.querySelector('[data-error-for="' + name + '"]');

  const setError = (name, message) => {
    const el = errorEl(name);
    if (!el) return;
    if (message) {
      el.hidden = false;
      el.textContent = message;
    } else {
      el.hidden = true;
    }
  };

  const clearErrors = step => {
    step.querySelectorAll('[data-error-for]').forEach(el => { el.hidden = true; });
    step.querySelectorAll('input, select, textarea').forEach(el => {
      if (typeof el.setCustomValidity === 'function') el.setCustomValidity('');
      el.removeAttribute('aria-invalid');
    });
  };

  const updateSubject = () => {
    const picked = projectInput();
    const label = (picked && (picked.dataset.subject || picked.value)) || 'quote request';
    if (subject) subject.value = '[homeowner lead] Cape Coral: ' + label;
  };

  const updateLift = () => {
    const picked = projectInput();
    const show = !!(picked && picked.hasAttribute('data-lift'));
    if (!liftFields) return;
    liftFields.hidden = !show;
    liftFields.classList.toggle('is-available', show);
    const hint = liftFields.querySelector('[data-lift-hint]');
    if (hint) hint.textContent = show ? '(optional)' : '(optional, if this request is about a lift)';
    liftFields.querySelectorAll('[name="lift_size"]').forEach(input => {
      input.disabled = !show;
      if (!show) input.value = '';
    });
  };

  const fillSummary = () => {
    if (!summary || !summaryList) return;
    const rows = [
      ['Work', selectedLabel('project_type')],
      ['Water', selectedLabel('water_access')],
      ['Timeline', selectedLabel('timeline')],
      ['City', (form.elements.city && form.elements.city.value) || ''],
      ['ZIP', (form.elements.zip && form.elements.zip.value) || ''],
      ['Place', (form.elements.street && form.elements.street.value) || ''],
      ['Notes', (form.elements.notes && form.elements.notes.value) || '']
    ];
    const lift = (form.elements.lift_size && form.elements.lift_size.value) || '';
    if (lift) rows.splice(3, 0, ['Lift size', lift]);
    summaryList.replaceChildren();
    for (const [label, value] of rows) {
      if (!value) continue;
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      wrap.append(dt, dd);
      summaryList.append(wrap);
    }
    summary.hidden = false;
  };

  const fieldsIn = step => Array.from(step.querySelectorAll('input, select, textarea')).filter(el => {
    if (el.disabled || el.type === 'hidden' || el.tabIndex < 0) return false;
    if (el.closest('[hidden]')) return false;
    return true;
  });

  const messageFor = field => {
    if (field.name === 'zip') return 'Enter a 5-digit ZIP code.';
    if (field.name === 'city') return 'Enter the city.';
    if (field.name === 'name') return 'Enter your name.';
    if (field.name === 'phone') return 'Enter a phone number with area code.';
    if (field.name === 'email') return 'Enter a valid email address.';
    if (field.name === 'consent') return 'Confirm that this request can be shared for a quote.';
    if (field.name === 'project_type') return 'Choose the type of work.';
    if (field.name === 'water_access') return 'Choose the kind of water at the property.';
    if (field.name === 'timeline') return 'Choose when you want the work done.';
    return field.validationMessage || 'Check this field.';
  };

  const validateStep = (step, showNative) => {
    clearErrors(step);
    const fields = fieldsIn(step);
    const zip = step.querySelector('#quote_zip');
    if (zip && zip.value && !/^\d{5}$/.test(zip.value.trim())) {
      zip.setCustomValidity('Enter a 5-digit ZIP code.');
    }
    const phone = step.querySelector('#quote_phone');
    if (phone && phone.value && phone.value.replace(/\D/g, '').length < 10) {
      phone.setCustomValidity('Enter a phone number with area code.');
    }
    const email = step.querySelector('#quote_email');
    if (email && email.value && email.validity.typeMismatch) {
      email.setCustomValidity('Enter a valid email address.');
    }

    const radios = {};
    for (const field of fields) {
      if (field.type === 'radio' && field.required) radios[field.name] = true;
    }
    for (const name of Object.keys(radios)) {
      if (!form.querySelector('input[name="' + name + '"]:checked')) {
        const first = form.querySelector('input[name="' + name + '"]');
        setError(name, messageFor({ name: name }));
        if (first) {
          first.setCustomValidity(messageFor({ name: name }));
          first.setAttribute('aria-invalid', 'true');
          if (showNative) first.reportValidity();
          const err = errorEl(name);
          if (err) err.scrollIntoView({ block: 'center' });
          first.focus({ preventScroll: true });
          requestAnimationFrame(syncDock);
        }
        return false;
      }
    }

    for (const field of fields) {
      if (!field.checkValidity()) {
        setError(field.name, messageFor(field));
        field.setAttribute('aria-invalid', 'true');
        if (showNative) field.reportValidity();
        const err = errorEl(field.name);
        if (err) err.scrollIntoView({ block: 'center' });
        field.focus({ preventScroll: true });
        requestAnimationFrame(syncDock);
        return false;
      }
    }
    return true;
  };

  const syncDock = () => {
    if (!dock) return;
    if (index === total - 1) {
      dock.hidden = true;
      return;
    }
    const target = nav;
    if (!target) {
      dock.hidden = true;
      return;
    }
    const rect = target.getBoundingClientRect();
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    const inView = visible >= rect.height - 2;
    const footer = document.querySelector('footer');
    const footerInView = footer && footer.getBoundingClientRect().top < window.innerHeight - 12;
    dock.hidden = inView || footerInView || window.matchMedia('(min-width: 46rem)').matches;
  };

  const showStep = (next, focus) => {
    index = Math.max(0, Math.min(total - 1, next));
    steps.forEach((step, i) => {
      const active = i === index;
      step.hidden = !active;
      step.classList.toggle('is-active', active);
    });
    if (progress) progress.hidden = false;
    if (nav) nav.hidden = false;
    if (backBtn) backBtn.hidden = index === 0;
    if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = index === total - 1 ? 'Send quote request' : 'Continue';
    }
    if (submitBtn) submitBtn.hidden = form.classList.contains('is-enhanced');
    if (dockBack) dockBack.hidden = index === 0;
    if (dockNext) dockNext.textContent = index === total - 1 ? 'Send quote request' : 'Continue';
    if (progressLabel) progressLabel.textContent = 'Step ' + (index + 1) + ' of ' + total;
    if (progressBar) {
      progressBar.style.width = (((index + 1) / total) * 100) + '%';
      const track = progressBar.parentElement;
      if (track) track.setAttribute('aria-valuenow', String(index + 1));
    }
    if (live) live.textContent = 'Step ' + (index + 1) + ' of ' + total + '. ' + (steps[index].querySelector('legend') || {}).textContent;
    if (index === total - 1) fillSummary();
    updateSubject();
    updateLift();
    if (focus) {
      if (panel) panel.scrollIntoView({ block: 'start' });
      const legend = steps[index].querySelector('legend');
      if (legend) {
        legend.setAttribute('tabindex', '-1');
        legend.focus({ preventScroll: true });
      }
    }
    requestAnimationFrame(syncDock);
  };

  form.classList.add('is-enhanced');
  form.noValidate = true;
  if (progress) progress.hidden = false;
  if (nav) nav.hidden = false;
  showStep(0, false);
  const cityParam = new URLSearchParams(location.search).get('city');
  if (cityParam && form.elements.city) form.elements.city.value = cityParam.slice(0, 85);

  form.addEventListener('change', event => {
    if (event.target && event.target.name === 'project_type') {
      updateSubject();
      updateLift();
    }
    if (event.target && event.target.name) {
      setError(event.target.name, '');
      form.querySelectorAll('[name="' + event.target.name + '"]').forEach(el => el.removeAttribute('aria-invalid'));
    }
    if (event.target && typeof event.target.setCustomValidity === 'function') {
      event.target.setCustomValidity('');
    }
  });

  form.addEventListener('input', event => {
    if (event.target && event.target.name) {
      setError(event.target.name, '');
      form.querySelectorAll('[name="' + event.target.name + '"]').forEach(el => el.removeAttribute('aria-invalid'));
    }
    if (event.target && typeof event.target.setCustomValidity === 'function') {
      event.target.setCustomValidity('');
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (index === total - 1) {
        if (submitBtn) submitBtn.click();
        return;
      }
      if (!validateStep(steps[index], false)) return;
      showStep(index + 1, true);
    });
  }
  if (backBtn) {
    backBtn.addEventListener('click', () => showStep(index - 1, true));
  }
  if (editBtn) {
    editBtn.addEventListener('click', () => showStep(0, true));
  }
  if (dockBack) dockBack.addEventListener('click', () => { if (backBtn) backBtn.click(); });
  if (dockNext) {
    dockNext.addEventListener('click', () => {
      if (index === total - 1) {
        if (submitBtn) submitBtn.click();
      } else if (nextBtn) {
        nextBtn.click();
      }
    });
  }
  if (dock) {
    window.addEventListener('scroll', syncDock, { passive: true });
    window.addEventListener('resize', syncDock);
    form.addEventListener('focusin', () => requestAnimationFrame(syncDock));
    form.addEventListener('focusout', () => requestAnimationFrame(syncDock));
    syncDock();
  }

  if (submitBtn) {
    new MutationObserver(() => {
      const busy = submitBtn.disabled;
      if (nextBtn) nextBtn.disabled = busy;
      if (dockNext) dockNext.disabled = busy;
    }).observe(submitBtn, { attributes: true, attributeFilter: ['disabled'] });
  }

  form.addEventListener('submit', event => {
    updateSubject();
    for (let i = 0; i < total; i++) {
      const step = steps[i];
      const wasHidden = step.hidden;
      step.hidden = false;
      const ok = validateStep(step, false);
      step.hidden = wasHidden;
      if (!ok) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showStep(i, true);
        validateStep(steps[i], false);
        return;
      }
    }
    showStep(total - 1, false);
  }, true);
})();
