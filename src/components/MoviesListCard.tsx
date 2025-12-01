import type {IMovie} from "../models/IMovie.ts";
import type {FC} from "react";
import {Link} from "react-router";
import {movieService} from "../services/movieService.ts";
import {StarsRating} from "./StarsRating.tsx";
import {GenreBadge} from "./GenreBadge.tsx";

interface IProps {
    movie: IMovie;
    genreMap: Map<number, string>;
}

export const MoviesListCard: FC<IProps> = ({movie, genreMap}) => {
    const genres = movie.genre_ids
        .slice(0, 3)
        .map(id => genreMap.get(id))
        .filter(name => name);

    return (
        <div>
            <Link to={`/movie/${movie.id}`}>
                <img className='Poster-Image' src={movieService.getPosterUrl(movie.poster_path)} alt={movie.title}/>

                <div className='MoviesListCard'>
                    <div className='Card-Content'>
                        <h3>{movie.title}</h3>
                        <StarsRating rating={movie.vote_average}/>

                        <p>{movie.overview.substring(0, 80)}</p>

                        <div className='Genre-Container'>
                            {genres.map((name, index) => (
                                <GenreBadge key={index} name={name!}/>
                            ))};
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}