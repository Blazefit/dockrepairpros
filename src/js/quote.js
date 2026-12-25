/* Cape Coral homeowner quote flow. The form still posts as one page when this script does not run. */
(() => {
  'use strict';

  const DRAFT_KEY = 'drp-quote-draft';
  const SUMMARY_KEY = 'drp-quote-summary';
  const AREA_ZIPS = new Set([
    '33904', '33909', '33914', '33990', '33991', '33993',
    '33901', '33905', '33907', '33908', '33912', '33913', '33916', '33919', '33965', '33966', '33967',
    '33903', '33917', '33918'
  ]);

  const thanks = document.querySelector('[data-quote-thanks]');
  if (thanks) {
    let summary = null;
    try { summary = JSON.parse(sessionStorage.getItem(SUMMARY_KEY) || 'null'); } catch (error) { summary = null; }
    if (summary && typeof summary === 'object') {
      const list = thanks.querySelector('[data-quote-thanks-list]');
      const rows = [
        ['Work', summary.work],
        ['Water', summary.water],
        ['Timeline', summary.timeline],
        ['Lift size', summary.lift],
        ['City', summary.city],
        ['ZIP', summary.zip],
        ['Place', summary.street]
      ];
      let shown = 0;
      for (const [label, value] of rows) {
        if (!value) continue;
        const wrap = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        wrap.append(dt, dd);
        list.append(wrap);
        shown += 1;
      }
      thanks.hidden = shown === 0;
    }
    return;
  }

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
  const sourceField = form.querySelector('#quote_source');
  const summary = form.querySelector('[data-quote-summary]');
  const summaryList = form.querySelector('[data-quote-summary-list]');
  const dock = document.querySelector('.quote-dock');
  const dockBack = document.querySelector('[data-dock-back]');
  const dockNext = document.querySelector('[data-dock-next]');
  const submitBtn = form.querySelector('[type="submit"]');
  const panel = document.querySelector('.quote-panel');
  const zipNote = document.querySelector('#zip-area-note');
  const total = steps.length;
  let index = 0;
  let applyingHistory = false;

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
  const liftJob = () => {
    const picked = projectInput();
    return !!(picked && picked.hasAttribute('data-lift'));
  };

  const errorEl = name => form.querySelector('[data-error-for="' + name + '"]');
  const groupEl = name => form.querySelector('[role="radiogroup"] input[name="' + name + '"]') && form.querySelector('[role="radiogroup"] input[name="' + name + '"]').closest('[role="radiogroup"]');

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
    step.querySelectorAll('[role="radiogroup"]').forEach(el => el.removeAttribute('aria-invalid'));
    step.querySelectorAll('input, select, textarea').forEach(el => {
      if (typeof el.setCustomValidity === 'function') el.setCustomValidity('');
      el.removeAttribute('aria-invalid');
    });
  };

  const trimFields = root => {
    root.querySelectorAll('input:not([type="hidden"], [type="checkbox"], [type="radio"]), textarea').forEach(field => {
      field.value = field.value.trim();
    });
  };

  const phoneDigits = value => value.replace(/\D/g, '');

  const phoneProblem = value => {
    if (!value) return 'Enter a 10-digit phone number.';
    if (/[A-Za-z]/.test(value)) return 'Enter a 10-digit phone number.';
    const digits = phoneDigits(value);
    if (digits.length > 11 || (digits.length === 11 && digits.charAt(0) !== '1') || digits.length < 10) {
      return 'Enter a 10-digit phone number.';
    }
    return '';
  };

  const formatPhone = value => {
    let digits = phoneDigits(value);
    if (digits.length === 11 && digits.charAt(0) === '1') digits = digits.slice(1);
    if (digits.length !== 10) return value;
    return '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
  };

  const updateZipNote = () => {
    if (!zipNote || !form.elements.zip) return;
    const zip = form.elements.zip.value.trim();
    zipNote.hidden = !(zip.length === 5 && /^\d{5}$/.test(zip) && !AREA_ZIPS.has(zip));
  };

  const updateSubject = () => {
    const picked = projectInput();
    const label = (picked && (picked.dataset.subject || picked.value)) || 'quote request';
    if (subject) subject.value = '[homeowner lead] Cape Coral: ' + label;
  };

  const updateLift = () => {
    const show = liftJob();
    if (!liftFields) return;
    liftFields.hidden = !show;
    liftFields.classList.toggle('is-available', show);
    const hint = liftFields.querySelector('[data-lift-hint]');
    if (hint) hint.textContent = show ? '(optional)' : '(optional, if this request is about a lift)';
    liftFields.querySelectorAll('[name="lift_size"]').forEach(input => {
      input.disabled = !show;
    });
  };

  const summaryData = () => ({
    work: selectedLabel('project_type'),
    water: selectedLabel('water_access'),
    timeline: selectedLabel('timeline'),
    lift: liftJob() ? ((form.elements.lift_size && form.elements.lift_size.value) || '') : '',
    city: (form.elements.city && form.elements.city.value.trim()) || '',
    zip: (form.elements.zip && form.elements.zip.value.trim()) || '',
    street: (form.elements.street && form.elements.street.value.trim()) || '',
    notes: (form.elements.notes && form.elements.notes.value.trim()) || ''
  });

  const fillSummary = () => {
    if (!summary || !summaryList) return;
    const data = summaryData();
    const rows = [
      ['Work', data.work],
      ['Water', data.water],
      ['Timeline', data.timeline],
      ['Lift size', data.lift],
      ['City', data.city],
      ['ZIP', data.zip],
      ['Place', data.street],
      ['Notes', data.notes]
    ];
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

  const saveDraft = () => {
    const draft = { step: index, fields: {} };
    Array.from(form.elements).forEach(field => {
      if (!field.name || field.name === 'access_key' || field.name === 'botcheck' || field.type === 'submit') return;
      if (field.type === 'radio' || field.type === 'checkbox') {
        if (field.checked) draft.fields[field.name] = field.value;
        return;
      }
      draft.fields[field.name] = field.value;
    });
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch (error) { /* private mode */ }
  };

  const restoreDraft = () => {
    let draft = null;
    try { draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null'); } catch (error) { draft = null; }
    if (!draft || !draft.fields) return 0;
    Object.keys(draft.fields).forEach(name => {
      const value = draft.fields[name];
      const fields = form.querySelectorAll('[name="' + name + '"]');
      fields.forEach(field => {
        if (field.type === 'radio' || field.type === 'checkbox') field.checked = field.value === value;
        else if (field.type !== 'hidden' || name === 'source_page') field.value = value;
      });
    });
    const step = Number(draft.step);
    return Number.isInteger(step) ? Math.max(0, Math.min(total - 1, step)) : 0;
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
    if (field.name === 'phone') return 'Enter a 10-digit phone number.';
    if (field.name === 'email') return 'Enter a valid email address.';
    if (field.name === 'consent') return 'Confirm that this request can be shared for a quote.';
    if (field.name === 'project_type') return 'Choose the type of work.';
    if (field.name === 'water_access') return 'Choose the kind of water at the property.';
    if (field.name === 'timeline') return 'Choose when you want the work done.';
    return field.validationMessage || 'Check this field.';
  };

  const reveal = el => {
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    requestAnimationFrame(() => {
      syncDock();
      if (!dock || dock.hidden) return;
      const dockTop = dock.getBoundingClientRect().top;
      const bottom = el.getBoundingClientRect().bottom;
      if (bottom > dockTop - 12) window.scrollBy(0, bottom - dockTop + 16);
    });
  };

  const validateStep = step => {
    trimFields(step);
    clearErrors(step);
    const fields = fieldsIn(step);
    const zip = step.querySelector('#quote_zip');
    if (zip && zip.value && !/^\d{5}$/.test(zip.value)) zip.setCustomValidity('Enter a 5-digit ZIP code.');
    const phone = step.querySelector('#quote_phone');
    if (phone) {
      const problem = phoneProblem(phone.value);
      if (problem) phone.setCustomValidity(problem);
      else phone.value = formatPhone(phone.value);
    }
    const email = step.querySelector('#quote_email');
    if (email && email.value && email.validity.typeMismatch) email.setCustomValidity('Enter a valid email address.');
    const name = step.querySelector('#quote_name');
    if (name && !name.value) name.setCustomValidity('Enter your name.');
    const city = step.querySelector('#quote_city');
    if (city && !city.value) city.setCustomValidity('Enter the city.');

    const radios = {};
    for (const field of fields) {
      if (field.type === 'radio' && field.required) radios[field.name] = true;
    }
    for (const radioName of Object.keys(radios)) {
      if (!form.querySelector('input[name="' + radioName + '"]:checked')) {
        setError(radioName, messageFor({ name: radioName }));
        const group = groupEl(radioName);
        if (group) group.setAttribute('aria-invalid', 'true');
        reveal(errorEl(radioName) || group);
        const first = form.querySelector('input[name="' + radioName + '"]');
        if (first) first.focus({ preventScroll: true });
        return false;
      }
    }

    for (const field of fields) {
      if (field.name === 'email' && !field.value) continue;
      if (!field.checkValidity()) {
        setError(field.name, messageFor(field));
        field.setAttribute('aria-invalid', 'true');
        reveal(errorEl(field.name) || field);
        field.focus({ preventScroll: true });
        return false;
      }
    }
    updateZipNote();
    return true;
  };

  const syncDock = () => {
    if (!dock) return;
    const mobile = window.matchMedia('(max-width: 45.99rem)').matches;
    if (!mobile || index === total - 1) {
      dock.hidden = true;
      document.body.classList.remove('quote-dock-open');
      return;
    }
    const target = nav;
    if (!target) {
      dock.hidden = true;
      document.body.classList.remove('quote-dock-open');
      return;
    }
    const rect = target.getBoundingClientRect();
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    const inView = visible >= rect.height - 2;
    const footer = document.querySelector('footer');
    const footerInView = footer && footer.getBoundingClientRect().top < window.innerHeight - 12;
    const show = !(inView || footerInView);
    dock.hidden = !show;
    document.body.classList.toggle('quote-dock-open', show);
    if (show) document.body.style.setProperty('--quote-dock-h', dock.getBoundingClientRect().height + 'px');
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
    if (submitBtn) submitBtn.hidden = true;
    if (dockBack) dockBack.hidden = index === 0;
    if (dockNext) dockNext.textContent = 'Continue';
    if (progressLabel) progressLabel.textContent = 'Step ' + (index + 1) + ' of ' + total;
    if (progressBar) {
      const width = index === total - 1 ? 75 : ((index + 1) / total) * 100;
      progressBar.style.width = width + '%';
      const track = progressBar.parentElement;
      if (track) track.setAttribute('aria-valuenow', String(index + 1));
    }
    const legend = steps[index].querySelector('legend');
    if (live) live.textContent = 'Step ' + (index + 1) + ' of ' + total + '. ' + ((legend && legend.textContent) || '');
    if (index === total - 1) fillSummary();
    updateSubject();
    updateLift();
    updateZipNote();
    saveDraft();
    if (focus) {
      if (panel) panel.scrollIntoView({ block: 'start' });
      if (legend) {
        legend.setAttribute('tabindex', '-1');
        legend.focus({ preventScroll: true });
      }
    }
    requestAnimationFrame(syncDock);
  };

  const goTo = (step, focus) => {
    const next = Math.max(0, Math.min(total - 1, step));
    if (!applyingHistory && next !== index) history.pushState({ quoteStep: next }, '');
    showStep(next, focus);
  };

  document.documentElement.classList.add('quote-ready');
  form.classList.add('is-enhanced');
  form.noValidate = true;
  if (progress) progress.hidden = false;
  if (nav) nav.hidden = false;

  const params = new URLSearchParams(location.search);
  const cityParam = params.get('city');
  const fromParam = (params.get('from') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 80);
  const restoredStep = restoreDraft();
  if (cityParam && form.elements.city && (!form.elements.city.value || form.elements.city.value === form.elements.city.defaultValue)) {
    form.elements.city.value = cityParam.slice(0, 85);
  }
  if (sourceField) sourceField.value = fromParam || sourceField.value || 'direct';

  history.replaceState({ quoteStep: 0 }, '');
  for (let step = 1; step <= restoredStep; step++) history.pushState({ quoteStep: step }, '');
  showStep(restoredStep, false);

  window.addEventListener('popstate', event => {
    const step = event.state && typeof event.state.quoteStep === 'number' ? event.state.quoteStep : 0;
    applyingHistory = true;
    showStep(step, true);
    applyingHistory = false;
  });

  form.addEventListener('change', event => {
    if (event.target && event.target.name === 'project_type') {
      updateSubject();
      updateLift();
    }
    if (event.target && event.target.name) {
      setError(event.target.name, '');
      const group = groupEl(event.target.name);
      if (group) group.removeAttribute('aria-invalid');
      form.querySelectorAll('[name="' + event.target.name + '"]').forEach(el => el.removeAttribute('aria-invalid'));
    }
    if (event.target && typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
    saveDraft();
  });

  form.addEventListener('input', event => {
    if (event.target && event.target.name) {
      setError(event.target.name, '');
      form.querySelectorAll('[name="' + event.target.name + '"]').forEach(el => el.removeAttribute('aria-invalid'));
    }
    if (event.target && typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
    if (event.target && event.target.name === 'zip') updateZipNote();
    saveDraft();
  });

  const phone = form.querySelector('#quote_phone');
  if (phone) {
    phone.addEventListener('blur', () => {
      phone.value = phone.value.trim();
      if (!phoneProblem(phone.value)) phone.value = formatPhone(phone.value);
      saveDraft();
    });
  }

  form.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.target.tagName === 'TEXTAREA') return;
    if (index < total - 1) {
      event.preventDefault();
      if (nextBtn) nextBtn.click();
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (index === total - 1) {
        if (submitBtn) submitBtn.click();
        return;
      }
      if (!validateStep(steps[index])) return;
      goTo(index + 1, true);
    });
  }
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      if (history.state && history.state.quoteStep === index && index > 0) history.back();
      else goTo(index - 1, true);
    });
  }
  form.querySelectorAll('[data-quote-edit]').forEach(button => {
    button.addEventListener('click', () => goTo(Number(button.getAttribute('data-quote-edit')), true));
  });
  if (dockBack) dockBack.addEventListener('click', () => { if (backBtn) backBtn.click(); });
  if (dockNext) dockNext.addEventListener('click', () => { if (nextBtn) nextBtn.click(); });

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
    updateLift();
    for (let i = 0; i < total; i++) {
      const step = steps[i];
      const wasHidden = step.hidden;
      step.hidden = false;
      const ok = validateStep(step);
      step.hidden = wasHidden;
      if (!ok) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showStep(i, true);
        validateStep(steps[i]);
        return;
      }
    }
    try {
      sessionStorage.setItem(SUMMARY_KEY, JSON.stringify(summaryData()));
      sessionStorage.removeItem(DRAFT_KEY);
    } catch (error) { /* private mode */ }
    showStep(total - 1, false);
  }, true);
})();
