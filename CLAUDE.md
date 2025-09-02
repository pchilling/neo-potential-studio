# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a LINE Bot portfolio application that integrates with LIFF (LINE Front-end Framework) to create a digital business card experience. The application runs on Node.js with Express and is designed for deployment on Vercel as serverless functions.

## Architecture

- **Backend**: Node.js serverless functions in `/api/` folder
- **Frontend**: Static HTML files in `/public/` folder served directly
- **Deployment**: Vercel with serverless functions and static file serving
- **LINE Integration**: Uses @line/bot-sdk for webhook handling and LIFF for web integration

### Key Components

- `api/webhook.js` - Main LINE Bot webhook handler, responds to follow events and text messages
- `api/config.js` - Returns LIFF configuration for frontend
- `api/health.js` - Health check endpoint
- `public/choose-design.html` - Landing page for design selection
- `public/index.html` - Desktop version of digital business card
- `public/mobile-card.html` - Mobile version of digital business card
- `public/flex-card.json` - LINE Flex Message template

## Development Commands

```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Deploy to Vercel (requires Vercel CLI)
vercel
```

## Environment Variables

Required environment variables (stored in `.env` for local development, set in Vercel for production):
- `LINE_CHANNEL_SECRET` - LINE Bot channel secret
- `LINE_CHANNEL_ACCESS_TOKEN` - LINE Bot access token  
- `LIFF_ID` - LINE LIFF app ID
- `LIFF_URL` - Full URL to LIFF application
- `LINE_ADD_URL` - LINE add friend URL

## Vercel Configuration

The `vercel.json` file configures:
- Serverless function timeouts (30s for webhook, 10s for others)
- URL rewrites to map clean URLs to API functions
- Root path redirects to design selection page

## LINE Bot Functionality

The bot responds to:
- **Follow events**: Automatically sends digital business card
- **Text messages**: Keywords like "名片", "card", "profile" trigger business card response
- **Flex Messages**: Uses LINE's rich message format for interactive business cards

## File Structure Notes

- All API endpoints are serverless functions in `/api/` 
- Static assets are served from `/public/`
- The application uses ES modules (`type: "module"` in package.json)
- Chinese language support throughout the application