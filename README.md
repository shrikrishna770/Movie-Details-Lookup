# Movie Details Lookup

A simple web app to fetch and display movie or series details using the OMDb API.

## Features

- Search for a movie or series by name
- Displays title, year, type (movie/series), poster image, IMDb rating, and plot summary
- Handles missing posters and not-found responses gracefully

## How to Use

1. Open `index.html` in your web browser.
2. Enter a movie or series name in the input field.
3. Click the `Search` button.
4. Results (title, year, type, poster, rating, and summary) will appear below.

## Files

- `index.html` - Main page and UI
- `style.css` - Styling for the page
- `script.js` - Fetches data from OMDb and updates the UI

## API

- This project uses the OMDb API: `https://www.omdbapi.com/`
- The current demo uses an API key embedded in `script.js` for convenience.
- Example request used in the app: `https://www.omdbapi.com/?t=<MOVIE_NAME>&apikey=<API_KEY>`

**Important:** The API key is included in the repository for demo purposes. For production use, do not commit API keys to source control — use environment variables or a server-side proxy.

## Notes

- If a poster is not available, the app displays a fallback message.
- If the movie/series is not found, an error message is shown.

## Future Enhancements

- Add autocomplete suggestions while typing
- Support search by year or advanced filters
- Show search results (multiple matches) with pagination
- Move API key to a backend or environment variable

---

Enjoy exploring movie details!