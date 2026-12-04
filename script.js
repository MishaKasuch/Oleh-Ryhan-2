function copyButtonText(button) {
      // 1. Отримуємо текст, написаний на кнопці
      const textToCopy = button.innerText;

      // 2. Копіюємо його в буфер обміну
      navigator.clipboard.writeText(textToCopy).then(() => {
        // 3. Візуально повідомляємо користувача (змінюємо колір та текст на 1.5 сек)
        button.classList.add('copied');
        button.innerText = 'Скопійовано!';

        setTimeout(() => {
          button.classList.remove('copied');
          button.innerText = textToCopy;
        }, 1500);
      }).catch(err => {
        console.error('Не вдалося скопіювати текст: ', err);
      });
    }
