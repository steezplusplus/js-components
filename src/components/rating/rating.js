import './rating.css';

export function mountRating($root, { initRating = 0, numStars = 5 }) {
  if (!($root instanceof HTMLElement)) {
    throw new Error('Rating root not found');
  }

  if (!Number.isInteger(numStars) || numStars < 1 || numStars > 10) {
    throw new Error('Number of stars must be >= 1 and <= 10');
  }

  if (
    !Number.isInteger(initRating) ||
    initRating < 0 ||
    initRating > numStars
  ) {
    throw new Error('Init rating must be an integer >= 0 and <= numStars');
  }

  $root.dataset.component = 'rating';

  const render = (rating) => {
    const stars = [];
    for (let i = 1; i <= numStars; i++) {
      const star = document.createElement('button');
      star.textContent = i <= rating ? '★' : '☆';
      stars.push(star);

      star.addEventListener('click', () => {
        render(rating === i ? 0 : i);
      });
    }
    $root.replaceChildren(...stars);
  };

  render(initRating);
}
