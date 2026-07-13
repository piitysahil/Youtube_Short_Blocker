# Youtube_Short_Blocker

A lightweight browser extension designed to reclaim your attention by completely disabling YouTube Shorts. This tool removes the Shorts tab, hides Shorts from your feed, and intercepts URL navigations to prevent mindless scrolling loops.

## Features
* **Total Visual Blackout:** Hides the Shorts shelf, sidebar links, and video cards using modern CSS `:has()` selectors.
* **Navigation Trapdoor:** Instantly redirects you to the YouTube homepage if you accidentally click a Shorts link.
* **Custom Interactive UI:** Features a YouTube-inspired popup menu with a toggle switch to enable/disable the blocker on the fly.
* **Privacy First:** Runs entirely locally in your browser. No data collection, no tracking.

## Tech Stack
* **HTML/CSS:** For the custom popup UI and DOM manipulation.
* **JavaScript (ES6):** For the logic trapdoor and state management.
* **Chrome Extension API (Manifest V3):** For browser integration and local storage.

## Installation (Developer Mode)
1. Download or clone this repository.
2. Open your browser and navigate to the extensions page (`chrome://extensions/` or `edge://extensions/`).
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the folder containing these files.
5. Pin the extension to your toolbar and flip the switch to block Shorts!

## Author
**Sahil**
