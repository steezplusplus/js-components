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

  let rating = initRating;
  const stars = [];

  const render = () => {
    for (let i = 0; i < stars.length; i++) {
      const isSelected = i < rating;
      stars[i].textContent = isSelected ? '★' : '☆';
    }
  };

  for (let i = 1; i <= numStars; i++) {
    const star = document.createElement('button');
    star.type = 'button';
    star.textContent = '☆';
    stars.push(star);

    star.addEventListener('click', () => {
      rating = i;
      render();
    });
  }

  $root.replaceChildren(...stars);
  render();
}
