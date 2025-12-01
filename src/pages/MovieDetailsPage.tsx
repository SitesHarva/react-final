import {type FC, useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import type {IMovieDetails} from "../models/IMovieDetails.ts";
import {movieService} from "../services/movieService.ts";
import { Link } from "react-router-dom";
import {StarsRating} from "../components/StarsRating.tsx";
import {GenreBadge} from "../components/GenreBadge.tsx";

export const MovieDetailsPage: FC = () => {
    const {id} = useParams<{ id: string }>();
    const [movie, setMovie] = useState<IMovieDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const movieId = Number(id);

    useEffect(() => {
        if (!movieId) return;
        setLoading(true);
        movieService.getMovieDetails(movieId).then(response => {
            setMovie(response.data);
        }).catch(error => console.log('error', error))
            .finally(() => setLoading(false));
    }, [movieId]);

    if (loading) return <div>Завантаження деталей</div>;
    if (!movie) return <div>Фільм не знайдено</div>

    return (
        <div className='Movie-Detail-Container'>
            <Link to='/'>Назад до списку</Link>
            <div className='Detail-Content-Wrapper'>
                <img src={movieService.getPosterUrl(movie.poster_path)} alt={movie.title}/>
            </div>
            <div>
                <h2>{movie.title} ({new Date(movie.release_date).getFullYear()})</h2>
                <p>{movie.tagline}</p>

                <StarsRating rating={movie.vote_average} />
                <p>{movie.overview}</p>
                <div>
                    {movie.genres.map(genre => (
                        <GenreBadge key={genre.id} name={genre.name}/>
                    ))}
                </div>
                <ul>
                    <li>Тривалість: {movie.runtime} хв.</li>
                    <li>Бюджет: ${movie.budget.toLocaleString()}</li>
                    <li>Дата виходу:{movie.release_date}</li>
                </ul>
            </div>
        </div>
    )

}