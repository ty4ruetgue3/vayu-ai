# VAYU AI — Version 2 (Premium, responsive, installable web app)

## Included
- Premium dark navy / teal interface
- Responsive desktop, tablet and mobile layouts
- Overview dashboard with AQI gauge and pollutant snapshot
- 24-hour forecast chart and hourly summary
- Explore-air educational section
- VAYU Assistant demo with rule-based answers
- About page explaining SDG 13 project purpose
- City search and browser geolocation
- PWA manifest, SVG app icon and service worker shell cache

## Run locally
The simplest test is to open `index.html` in a modern browser. City search and live data need an internet connection. Browser location and PWA installation work best when served over HTTPS or localhost.

### Optional local server
If Python is installed, open a terminal in this folder and run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish online
1. Create a GitHub account and a new public or private repository named `vayu-ai`.
2. Upload all four files (`index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`) to the repository root.
3. In Vercel, choose Add New → Project, import the `vayu-ai` repository, and deploy with the default static settings.
4. Open the deployed HTTPS URL on a phone. Use the browser's Add to Home Screen / Install option.

## Data and scientific limitations
- Uses Open-Meteo Geocoding and Air Quality APIs.
- AQI displayed is **US AQI**, not India's CPCB National AQI. The two scales and breakpoints are not interchangeable.
- Air-quality data is model-based (CAMS) and can differ from nearby physical monitoring stations.
- Forecast is a data-provider forecast, not a VAYU-trained AI forecast.
- VAYU Assistant currently uses deterministic rule-based guidance, not a connected generative AI model.
- Pollutant bars are visual indicators only; they are not regulatory compliance scores.
- This is an educational prototype, not a certified monitoring instrument, medical device or emergency alert service.

## Next AI milestone
Train and evaluate a separate tabular model using timestamped, labelled historical PM2.5/PM10/NO2/SO2/O3 and weather data. Use chronological train/validation/test splits, report suitable classification metrics (macro F1, per-class precision/recall, confusion matrix) and compare against a simple baseline. Only then label the classifier as VAYU's trained AI model.
