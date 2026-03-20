# Poem Master

A fan-poem generator web app. Enter any website URL and the app scrapes its text, then generates a three-line poem from the words found on the page.

## How It Works

1. User enters a website URL into the input box
2. Clicks "GET POEM" to send the URL to a Heroku backend
3. The backend scrapes the page, cross-references a 60,000+ word dictionary, and generates poem verses
4. A random verse is selected and displayed on screen

## Usage

Open `index.html` in a browser. No build step required.

> **Note:** The poem generation depends on a Heroku backend
> (`hidden-waters-99407.herokuapp.com`). If the backend is offline or the
> Heroku dyno has been decommissioned, the generator will not return results.

## Tech Stack

- Vanilla HTML / CSS / JavaScript
- [Axios](https://axios-http.com/) (CDN) — HTTP requests to the backend
- Heroku backend — scraping and poem generation API

## Licence

CC BY-NC-SA 4.0 — see [LICENSE](LICENSE) for details.
