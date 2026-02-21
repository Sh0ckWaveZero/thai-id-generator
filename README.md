# Thai ID Generator - Chrome Extension

A sleek, dark-mode first Chrome Extension built with React, Vite, and CRXJS to generate valid Thai National ID numbers perfectly formatted for testing purposes.

## Features

- **Valid Thai IDS**: Generates random 13-digit Thai IDs with accurate modulo 11 checksum logic.
- **Premium Aesthetics**: Glassmorphism design system built with custom CSS variables and CSS gradients.
- **One-Click Copy**: Includes a smooth copy-to-clipboard functionality with success animation feedback.
- **Modern Tech Stack**: React + TypeScript + bun + Vite + CRXJS.

## Quick Start

1. Install dependencies:

```bash
bun install
```

2. Start development server:

```bash
bun run dev
```

3. Open Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** (top right corner).
5. Click **Load unpacked** and select the `dist` directory from this project.
6. The extension is now installed. Pin it to your toolbar to use!

## Build for Production

To create an optimized production build:

```bash
bun run build
```

## Project Structure

- `src/popup/` - Extension user interface (React components, CSS)
- `src/lib/` - Core ID generation and checksum logic
- `manifest.config.ts` - Chrome extension configuration
