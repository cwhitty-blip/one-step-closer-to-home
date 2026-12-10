const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const compact = window.matchMedia('(max-width: 46rem)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-collapsed', compact.matches && !open);
}

menu.hidden = false;
setMenu(false);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
compact.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const form = document.querySelector('#interest-form form');

if (form) {
  const fields = form.querySelector('fieldset');
  const topic = form.elements.namedItem('topic');
  const name = form.elements.namedItem('name');
  const status = document.querySelector('#form-status');

  function chooseTopic(value) {
    if ([...topic.options].some((option) => option.value === value)) {
      topic.value = value;
    }
  }

  function readTopic() {
    chooseTopic(new URLSearchParams(location.search).get('topic') ?? '');
  }

  readTopic();
  document.querySelectorAll('a[data-topic]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      chooseTopic(link.dataset.topic);
      history.pushState(null, '', link.href);
      topic.focus();
      fields.scrollIntoView({ block: 'nearest' });
    });
  });
  window.addEventListener('popstate', readTopic);

  name.addEventListener('input', () => name.setCustomValidity(''));
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!name.value.trim()) {
      name.setCustomValidity('Enter a name.');
      name.reportValidity();
      return;
    }
    const selectedTopic = topic.value;
    form.reset();
    chooseTopic(selectedTopic);
    status.textContent = 'Form test complete. No message was sent or saved.';
  });
  window.addEventListener('pagehide', () => {
    form.reset();
    status.textContent = '';
    name.setCustomValidity('');
    readTopic();
  });
  fields.hidden = false;
  fields.disabled = false;
}
