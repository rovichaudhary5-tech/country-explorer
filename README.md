# Country Explorer

A React app to browse countries of the world. I built it to practice React, routing and working with an API.

## Features

- Browse 254 countries in a responsive card grid
- Search by name and filter by region
- Details page for each country with flag, capital, population, languages, currencies and border countries
- Loading, error and empty states

## Tech stack

- React (Vite)
- React Router
- REST Countries API v5
- CSS Grid and Flexbox

## How to run it

1. Install the packages: `npm install`
2. Get a free API key at https://restcountries.com/sign-up and add `localhost` to its allowed origins
3. Create a file named `.env.local` in the project folder with this line: `VITE_RC_KEY=your_api_key_here`
4. Start the app: `npm run dev`

## What I learned

- How to fetch a long list from an API a page at a time
- How to show loading, error and empty states
- How to build a details page with a dynamic route
- How to keep an API key out of Git