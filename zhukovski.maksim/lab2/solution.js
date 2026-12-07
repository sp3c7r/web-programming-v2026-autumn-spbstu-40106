export function isPangram(text, alphabet = 'ru') {
  if (typeof text !== 'string') {
    throw new TypeError('Ожидается строка');
  }

  const alphabets = {
    ru: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
    en: 'abcdefghijklmnopqrstuvwxyz',
  };

  if (!Object.hasOwn(alphabets, alphabet)) {
    throw new RangeError('Поддерживаются алфавиты ru и en');
  }

  const lettersInText = new Set(text.toLowerCase());
  return [...alphabets[alphabet]].every((letter) => lettersInText.has(letter));
}
