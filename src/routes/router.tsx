import {createBrowserRouter} from "react-router";
import {MoviesPage} from "../pages/MoviesPage.tsx";
import {MovieDetailsPage} from "../pages/MovieDetailsPage.tsx";
import App from "../App.tsx";

export const routes = createBrowserRouter([
    {path:'/', element: <App/>, children: [
            {path: '/', element: <MoviesPage/>, index:true},
            {path: 'movie/:id', element: <MovieDetailsPage/>, index:true}
        ]},
]);