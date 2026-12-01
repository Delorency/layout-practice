export const getRandomPhrase = (phrases) => {
  if (phrases.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * phrases.length);
  const selected = phrases[randomIndex];
  const remaining = phrases.filter((_, index) => index !== randomIndex);

  return { selected, remaining };
};

export const makeEvenRowsBold = (container, selector) => {
  if (!container) return;
  
  const elements = container.querySelectorAll(selector);
  
  elements.forEach((el, index) => {
    if ((index + 1) % 2 === 0) {
      el.style.fontWeight = 'bold';
    } else {
      el.style.fontWeight = 'normal';
    }
  });
};