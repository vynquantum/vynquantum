# VynQuantum Custom Landing Page

This repository contains the source code for the custom-built landing page and redirection engine for **VynQuantum**. The project is hosted on GitHub Pages and integrated into the primary website builder via an iframe.

## 🚀 Overview
The goal of this project is to provide a highly customizable, code-first interface that handles dynamic content and automated redirection logic for the VynQuantum community.

## 🛠 Features
- **Dynamic Redirects:** Custom JavaScript logic to route users based on the day of the week or a Google Sheets schedule.
- **Custom UI:** Fully responsive HTML5 and CSS3 design tailored for the coaching brand.
- **Iframe Optimized:** Designed to be embedded within the `portal.vynquantum.com` environment.

## 📁 Project Structure
- `index.html`: The main entry point for the landing page.
- `styles.css`: Custom styling for branding and layout.
- `script.js`: Contains the redirection logic and API integrations.
- `/assets`: Images, logos, and icons.

## 🔧 Setup & Deployment
1. **Local Development:**
   - Clone the repo: `git clone https://github.com/[YOUR-USERNAME]/[REPO-NAME].git`
   - Open `index.html` in any modern browser.
2. **Deployment:**
   - Changes pushed to the `main` branch are automatically deployed to GitHub Pages.
   - **Live URL:** `https://[YOUR-USERNAME].github.io/[REPO-NAME]/`

## 🔗 Integration Instructions
To display this code within the VynQuantum website builder, use the following embed code:

```html
<iframe 
    src="https://[YOUR-USERNAME].github.io/[REPO-NAME]/" 
    style="width:100%; height:100vh; border:none;"
    allow="fullscreen">
</iframe>