export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovies = async ({ query }: {query: string }) => {
    const endpoint = '/discover/movie?sort_by=popularity.desc';

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,

    });

    if(!response.ok) {
        throw new Error('Failed to fetch movies');
    }
}


// const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYTNhZGFiODMzYjNhZTBmM2Y3ZTZjMWRjNGE5MzE0YyIsIm5iZiI6MTc3NDQ4NjE3Mi45NDgsInN1YiI6IjY5YzQ4MjljZWYwZDIzZGI4MjE0NjM1NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VHUv9lzy-751Su831czkiY79VuieSA0Ywz9lLCPhqKo'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));