function Game(min, max) {
  let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min; //например число 56

  return function guessNumber() {
    let userNumber = +prompt(`Угадай число от ${min} до ${max}`);

    if (userNumber > randomNumber) {
      alert('Загаданное число меньше, попробуй ввести другое число');
      guessNumber();
    }
    if (userNumber < randomNumber) {
      alert('Загаданное число больше, попробуй ввести другое число');
      guessNumber();
    }
    if (userNumber === randomNumber) {
      alert('Поздравляю, Вы угадали!!');
      return;
    }
    if (isNaN(userNumber)) {
      alert('Введи число!');
      guessNumber();
    }
  };
}

Game(0, 100)();
