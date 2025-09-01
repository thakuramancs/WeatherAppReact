# React Weather App

A simple and stylish weather application built with React. It fetches and displays the current temperature, wind speed, elevation, and wind direction for a selected city using the Open-Meteo API.

## Features

-   **City Selection:** Choose from a dropdown of major cities.
-   **Real-time Weather Data:** Displays up-to-date temperature.
-   **Additional Details:** Shows wind speed, elevation, and wind direction.
-   **Responsive Design:** A clean and modern UI that looks great on all devices.
-   **Dynamic Data Fetching:** Automatically updates weather information when a new city is selected.

## Screenshot

![WeatherApp/weatherApp/public/Screenshot 2025-09-01 at 7.43.59 PM.png](WeatherApp/weatherApp/public/Screenshot 2025-09-01 at 7.43.59 PM.png) 

## Tech Stack

-   **Frontend:** [React](https://reactjs.org/)
-   **Styling:** CSS3
-   **APIs:** 
    -   [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
    -   [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or yarn) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/react-weather-app.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd weatherApp
    ```
3.  **Install NPM packages:**
    ```sh
    npm install
    ```
4.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if specified).

## Project Structure

```
/src
|-- App.css       # Styles for the application
|-- App.jsx       # Main React component with all logic
|-- main.jsx      # Entry point of the React application
```

## How It Works

The application uses the `useState` hook to manage the selected city and weather data. The `useEffect` hook triggers an API call to the Open-Meteo service whenever the selected city changes.

1.  The Geocoding API is called to get the latitude and longitude for the selected city.
2.  Using these coordinates, the Weather Forecast API is called to get the current weather conditions.
3.  The state is updated with the new data, and the UI re-
