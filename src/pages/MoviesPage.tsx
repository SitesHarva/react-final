import {type FC, useCallback, useEffect, useState, useMemo} from "react";
import type {IMovie} from "../models/IMovie.ts";
import {movieService} from "../services/movieService";
import {MoviesListCard} from "../components/MoviesListCard";
import {SearchForm} from "../components/SearchForm";
import {GenreBadge} from "../components/GenreBadge";
import type {IGenre} from "../models/IGenre.ts";

const UserInfo: FC = () => (
    <div className='User-Info'>
        <span className='User-Name'>User</span>
        <div className='User-Avatar'></div>
    </div>
)

export const MoviesPage: FC = () => {
    const [movies, setMovies] = useState<IMovie[]>([]);
    const [genres, setGenres] = useState<IGenre[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);

    const genreMap = useMemo(() => {
        return new Map<number, string>(genres.map(genre => [genre.id, genre.name]));
    }, [genres]);

    useEffect(() => {
        movieService.getGenres().then(result => {
            setGenres(result.data.genres);
        }).catch(error => {console.error(error)});
    }, []);

    useEffect(() => {
        setLoading(true);
        const fetch = searchQuery
            ? movieService.searchMovies(searchQuery, currentPage)
            : movieService.getAllMovies(currentPage, selectedGenreId);

        fetch.then(response => {
            setMovies(response.data.results);
            setTotalPages(response.data.total_pages);
        }).catch(error => {
            console.error("Помилка завантаження фільмів:", error);
            setMovies([]);
        })
            .finally(() => setLoading(false));

    }, [currentPage, searchQuery, selectedGenreId]);

    const handleGenreClick = useCallback((id: number) => {
        const newId = id === selectedGenreId ? null : id;
        setSelectedGenreId(newId);
        setCurrentPage(1);
        setSearchQuery('');
    }, [selectedGenreId, setSelectedGenreId, setCurrentPage, setSearchQuery]);

    const handleSearch = useCallback((query: string) => {
        setSearchQuery(query);
        setSelectedGenreId(null);
        setCurrentPage(1);
    }, [setSearchQuery, setSelectedGenreId, setCurrentPage]);

    const handlePageChange = useCallback((direction: 'next' | 'prev') => {
        if (direction === 'next' && currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        } else if (direction === 'prev' && currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    }, [currentPage, totalPages]);

    return (
        <div className='Page-Container'>
            <header className='App-Header'>
                <h1>Movies</h1>
                <UserInfo />
            </header>

            <SearchForm onSearch={handleSearch} />

            <div className='Genre-Container' style={{ textAlign: 'center' }}>
                {genres.map(genre => (
                    <GenreBadge
                        key={genre.id}
                        name={genre.name}
                        onClick={() => handleGenreClick(genre.id)}
                        isActive={genre.id === selectedGenreId}
                    />
                ))}
            </div>

            {loading && <div>Завантаження фільмів...</div>}

            <div className='Movies-Grid'>
                {movies.map(movie => (
                    <MoviesListCard key={movie.id} movie={movie} genreMap={genreMap} />
                ))}
            </div>

            <div className='Pagination-Controls'>
                <button
                    onClick={() => handlePageChange('prev')}
                    disabled={currentPage === 1}
                >
                    &lt; Попередня
                </button>
                <span className="Page-Info">Сторінка {currentPage} з {totalPages}</span>
                <button
                    onClick={() => handlePageChange('next')}
                    disabled={currentPage >= totalPages}
                >
                    Наступна &gt;
                </button>
            </div>
        </div>
    );
}