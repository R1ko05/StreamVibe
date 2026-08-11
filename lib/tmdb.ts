const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const getMoviesByCategory = async (genreId: number) => {
    try {
        if (!TMDB_API_KEY) {
            console.warn("⚠️ TMDB API Key is missing. Please set NEXT_PUBLIC_TMDB_API_KEY in your .env.local file");
            return [];
        }
        
        const res = await fetch(
            `${BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}&language=en-US`
        );
        
        if (!res.ok) {
            throw new Error(`API Error: ${res.status} ${res.statusText}`);
        }
        
        const data = await res.json();
        const results = data?.results || [];
        
        // Возвращаем только 4 первых постера для сетки 2x2
        return results.slice(0, 4).map((m: any) => `https://image.tmdb.org/t/p/w500${m.poster_path}`);
    } catch (error) {
        console.error("Error fetching movies by category:", error);
        return [];
    }
};