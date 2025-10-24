let favorites = [];
let nextId = 1;

export function addFavoriteMovie(movieId, title) {
  const newFavorite = {
    id: String(nextId++),
    movieId: String(movieId),
    title,
    addedAt: new Date().toString(),
  };
  favorites.push(newFavorite);
  return newFavorite;
}

export function getFavorites() {
  return favorites;
}

export function removeFavoriteMovie(movieId) {
  const newFavorites = favorites.filter(favorite => favorite.id !== movieId);
  favorites = newFavorites;
  console.log( `The movie ${movieId} was removed`);
  return true;
}
