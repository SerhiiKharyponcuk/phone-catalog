import store from 'store2';

const answers = store.namespace('nice-gadgets.worksheet.v1');
const note = document.querySelector('.web-note');

function showStorageNotice() {
  note.textContent =
    'Браузер обмежує збереження. Перед закриттям вкладки роздрукуй сторінку 11 через Ctrl + P.';
}

if (answers.isFake()) showStorageNotice();

for (const field of document.querySelectorAll('#worksheet input')) {
  const key = field.getAttribute('aria-label');
  field.value = answers.get(key, '');
  field.addEventListener('input', () => {
    try {
      answers.set(key, field.value);
    } catch {
      showStorageNotice();
    }
  });
}
