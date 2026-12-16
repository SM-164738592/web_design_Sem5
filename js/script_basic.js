
console.log('Скрипт загружен! Какое счастье!');

document.addEventListener('DOMContentLoaded', () => {
  const sendButton = document.getElementById('sendForm');
  const nameInput  = document.getElementById('form__name');
  const emailInput = document.getElementById('form__email');
  const telInput   = document.getElementById('form__tel');

  const MODAL_DURATION = 3000; // время показа в мс

  // Тексты сообщений для каждого типа модального окна
  const MODAL_MESSAGES = {
    1: 'Заказ сделан! Описание заказа выслали Вам на почту',
    2: 'Ошибка! Имя от 2 до 30 символов',
    3: 'Ошибка! Неверная электронная почта',
    4: 'Ошибка! Неверный номер телефона'
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_REGEX = /^\+7\d{10}$/;

  let modalOverlay = null;
  let modalTimer   = null;

  /* ---------- Проверка формы ---------- */

  // Возвращает тип результата: 1 - ок, 2 - имя, 3 - почта, 4 - телефон
  function validateForm() {
    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();
    const tel   = telInput.value.trim();

    const nameOk  = name.length >= 2 && name.length <= 30;
    const emailOk = EMAIL_REGEX.test(email);
    const telOk   = tel === '' || PHONE_REGEX.test(tel); // поле необязательное
	
	console.log(JSON.stringify(tel), typeof tel, PHONE_REGEX.test(tel));

    // Подсветка полей с ошибками
    nameInput.classList.toggle('is-invalid', !nameOk);
    emailInput.classList.toggle('is-invalid', !emailOk);
    telInput.classList.toggle('is-invalid', !telOk);

    if (!nameOk)  return 2;
    if (!emailOk) return 3;
    if (!telOk)   return 4;
    return 1;
  }

  /* ---------- Модальное окно ---------- */

  function showModal(type) {
    closeModal(); // закрываем предыдущее, если оно было

    modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';

    modalOverlay.innerHTML = `
		<div class="modal modal--type-${type}" role="dialog" aria-modal="true">
			<p class="m_normal"></p>
		</div>
    `;
    modalOverlay.querySelector('.m_normal').textContent = MODAL_MESSAGES[type];

    // Закрытие при клике вне окна (на затемнённый фон)
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    document.body.appendChild(modalOverlay);
	centerModal(modalOverlay.querySelector('.modal'));

    // Автоматическое закрытие через 3 секунды
    modalTimer = setTimeout(closeModal, MODAL_DURATION);
  }

  function closeModal() {
    clearTimeout(modalTimer);
    modalTimer = null;
    if (modalOverlay) {
      modalOverlay.remove();
      modalOverlay = null;
    }
  }

  /* ---------- Обработчик кнопки ---------- */

  sendButton.addEventListener('click', (e) => {
    e.preventDefault();
    const resultType = validateForm();
    showModal(resultType);
	console.log('Кликнули', resultType);
  });
});




/* Центрирует модальное окно по горизонтали: */

function centerModal(modal) {
  const container = modal.parentElement;
  if (!container) return;

  // Сбрасываем горизонтальные margin, чтобы корректно измерить ширину
  modal.style.marginLeft = '0';
  modal.style.marginRight = '0';

  const modalWidth = modal.getBoundingClientRect().width;
  if (!modalWidth) return; // окно скрыто (display: none) - пропускаем

  modal.style.position = 'absolute';
  modal.style.left = '50%';
  modal.style.transform = 'translateX(-50%)';
}

/** Применяет центрирование ко всем элементам с классом modal */
function centerAllModals() {
  document.querySelectorAll('.modal').forEach(centerModal);
}

// При загрузке страницы и при изменении размера окна браузера
document.addEventListener('DOMContentLoaded', centerAllModals);
window.addEventListener('resize', centerAllModals);