import axios from 'axios';

import {
    TMDB_BASE_URL,
    TMDB_IMAGE_BASE_URL,
    TMDB_API_KEY,
    ENDPOINTS
} from "../constants/urls";

const TMDB_HTTP_REQUEST=axios.create({
    baseURL: TMDB_BASE_URL,
    params:{
        api_key: TMDB_API_KEY
    }
})

export const getNowPlayingMovies = ()=>{
    return TMDB_HTTP_REQUEST.get(ENDPOINTS.NOW_PLAYING_MOVIES);
}

export const getUpcomingMovies = ()=>{
    return TMDB_HTTP_REQUEST.get(ENDPOINTS.UPCOMING_MOVIES);
}

export const getGenres = ()=>{
    return TMDB_HTTP_REQUEST.get(ENDPOINTS.GENRES);
}
export const getMovieById=(movieId)=>{
    return TMDB_HTTP_REQUEST.get(`${ENDPOINTS.MOVIE}/${movieId}`);
}
export const getposter = (path) => `${TMDB_IMAGE_BASE_URL}original${path}`

