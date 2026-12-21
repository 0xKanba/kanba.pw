# FFMT5 Trading Rules Viewer

Standalone HTML/CSS/JavaScript viewer for locally captured Finotive Funding account rules.

## Run locally

```bash
python -m http.server 3009 --bind 127.0.0.1
```

Open `http://127.0.0.1:3009/ffmt5/` after placing this folder in the kanba.pw repository.

## Features

- English (default) and Arabic with live LTR/RTL direction switching.
- Appearance follows the browser by default, with manual light/dark cycling.
- Local account-rule pages with cached navigation and no backend.
- Responsive layout for phones, tablets, and desktop.
- Search metadata, social preview metadata, and SVG favicon.

The 52 rule fragments under `data/` are the content source. `assets/icons.svg` contains the SVG symbols referenced by those fragments. No framework, package installation, or external runtime is required.
