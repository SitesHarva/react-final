import  axios from "axios";
import type {IMoviesResponse} from "../models/IMoviesResponse.ts";
import type {IGenre} from "../models/IGenre.ts";
import type {IMovieDetails} from "../models/IMovieDetails.ts";

const url = 'https://api.themoviedb.org/3';
const image_url = 'https://image.tmdb.org/t/p/w500';

const token = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZTUxN2M0M2VhNjcxZTkzMDMwYTk4YjQyYzg0Y2UzMSIsIm5iZiI6MTc2MzQ4ODM0NS4yMzcsInN1YiI6IjY5MWNiMjU5NmRkMzEyYWRkYmI3ZDVjNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gFWyixgPs7_vuuF3i7Br73mLE0cAzApkvpNQYYsSOgU'

const axiosInstance = axios.create({
    baseURL: url,
    headers: {
        Authorization: token,
        'Content-Type': 'application/json'
    },
});

export const movieService = {
    getAllMovies: (page: number = 1, genreId: number | null = null) =>
        axiosInstance.get<IMoviesResponse>('/discover/movie', {params: {page, with_genres: genreId || undefined}}),

    getGenres: () =>
        axiosInstance.get<{genres: IGenre[]}>('/genre/movie/list'),

    searchMovies: (query: string, page: number = 1) =>
        axiosInstance.get<IMoviesResponse>('/search/movie', {params: {query, page}}),

    getMovieDetails: (id: number) =>
        axiosInstance.get<IMovieDetails>(`/movie/${id}`),

    getPosterUrl: (path: string | null): string =>
        path ? `${image_url}${path}` : 'https://via.placeholder.com/500x750?text=No+Poster',
};