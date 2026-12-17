import './rating.css';

export function mountRating(root, initRating = 0, numStars = 5) {
  if (!(root instanceof HTMLElement)) {
    throw new Error('Rating root not found');
  }

  if (initRating < 0 || initRating > numStars) {
    throw new Error('Init rating must be >= 0 and <= numStars ');
  }

  if (numStars < 1 || numStars > 10) {
    throw new Error('Number of stars must be >= 1 and <= 10');
  }

  root.dataset.component = 'rating';
  let rating = initRating;

  const render = (rating) => {
    const stars = [];
    for (let i = 0; i < numStars; i++) {
      const star = document.createElement('button');
      star.textContent = i < rating ? '★' : '☆';
      stars.push(star);

      star.addEventListener('click', () => {
        rating = i + 1;
        render(rating);
      });
    }
    root.replaceChildren(...stars);
  };

  render(rating);
}
