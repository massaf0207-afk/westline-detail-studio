const quoteForm = document.querySelector('#quote-form');

if (quoteForm) {
  const fields = ['customer-name', 'email', 'vehicle'].map((id) => document.getElementById(id));
  const service = document.querySelector('#service');
  const notes = document.querySelector('#notes');
  const status = document.querySelector('#quote-status');
  const result = document.querySelector('#quote-result');
  const summary = document.querySelector('#quote-summary');
  const download = document.querySelector('#download-request');
  let requestUrl;
  const preselected = new URLSearchParams(window.location.search).get('service');

  if ([...service.options].some((option) => option.value === preselected)) {
    service.value = preselected;
  }
  document.querySelector('#preview-quote').disabled = false;

  function clearPreview() {
    if (requestUrl) {
      URL.revokeObjectURL(requestUrl);
      requestUrl = undefined;
    }
    download.removeAttribute('href');
    result.hidden = true;
    status.textContent = '';
  }

  quoteForm.addEventListener('input', (event) => {
    if (fields.includes(event.target)) event.target.setCustomValidity('');
    clearPreview();
  });

  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    fields.forEach((field) => {
      field.setCustomValidity(field.value.trim() ? '' : 'Please fill in this field.');
    });
    if (!quoteForm.reportValidity()) return;

    const entries = [
      ['Name', fields[0].value.trim()],
      ['Email', fields[1].value.trim()],
      ['Vehicle', fields[2].value.trim()],
      ['Service', service.selectedOptions[0].textContent],
      ['Notes', notes.value.trim() || 'None provided.']
    ];

    clearPreview();
    summary.replaceChildren();
    entries.forEach(([label, value]) => {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      summary.append(term, description);
    });
    const content = ['Westline Detail Studio — demo request', '',
      ...entries.map(([label, value]) => label + ': ' + value),
      '', 'Class project sample. No request was sent.'].join('\n');
    requestUrl = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    download.href = requestUrl;
    result.hidden = false;
    status.textContent = 'Preview ready. You can download a copy.';
    document.querySelector('#result-title').focus();
  });
}

const presentation = document.querySelector('[data-presentation]');
if (presentation) {
  const slides = [...presentation.querySelectorAll('.slide')];
  const controls = document.querySelector('.slide-controls');
  const previous = document.querySelector('#previous-slide');
  const next = document.querySelector('#next-slide');
  const counter = document.querySelector('#slide-counter');
  let current = 0;

  function showSlide(index, focusTitle = false) {
    current = index;
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    counter.textContent = 'Slide ' + (current + 1) + ' of ' + slides.length;
    if (focusTitle) slides[current].querySelector('h2').focus();
  }

  controls.hidden = false;
  showSlide(0);
  previous.addEventListener('click', () => showSlide(current - 1, true));
  next.addEventListener('click', () => showSlide(current + 1, true));
}
