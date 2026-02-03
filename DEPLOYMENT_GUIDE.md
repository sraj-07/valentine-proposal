# 💝 Valentine Proposal Website - Deployment Guide

## What's Been Set Up

Your Valentine proposal website is ready with the following features:

1. **Interactive Proposal Flow**
   - Playful "Do you like me?" question with moving buttons
   - Love meter slider (goes up to 10,000%!)
   - Final proposal question
   - Beautiful celebration animation

2. **Response Tracking** ✨
   - All interactions are automatically tracked
   - Responses saved in browser's localStorage
   - Admin panel to view responses at `/admin.html`

3. **Background Music**
   - Pre-configured with romantic music
   - Auto-play enabled (browser permitting)

## Files Overview

- `index.html` - Main proposal page (share this URL)
- `admin.html` - Admin panel to view responses (keep this private!)
- `config.js` - Customize your messages and colors here
- `tracker.js` - Response tracking system
- `script.js` - Main functionality
- `styles.css` - Styling
- `theme.js` - Theme configuration

## How to Deploy to Netlify (Recommended)

### Option 1: Drag & Drop (Easiest)

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up for a free account
3. Click "Add new site" → "Deploy manually"
4. Drag and drop your entire `valentine` folder
5. Wait for deployment (takes ~30 seconds)
6. Your site will be live at: `https://random-name.netlify.app`
7. Click "Site settings" → "Change site name" to customize the URL

### Option 2: GitHub + Netlify (Automatic Updates)

1. Create a new GitHub repository
2. Push your code:
   ```bash
   git add .
   git commit -m "Valentine proposal website"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. Go to [Netlify](https://www.netlify.com/)
4. Click "Add new site" → "Import an existing project"
5. Connect your GitHub account
6. Select your repository
7. Click "Deploy site"

## How to View Responses

### Method 1: Admin Panel (Same Device)
1. Open `https://your-site.netlify.app/admin.html` on your device
2. You'll see all responses tracked in localStorage
3. Auto-refreshes every 5 seconds

### Method 2: Export Data
1. Open the admin panel
2. Click "Export JSON" to download all responses
3. Share the JSON file with yourself via email/cloud

## Important Notes

⚠️ **Response Tracking Limitation**: 
- Responses are saved in the browser's localStorage on HER device
- To view responses, you need access to the same browser/device
- For remote tracking, you'll need to set up a backend (see Advanced Setup below)

## Advanced Setup: Remote Response Tracking

To track responses remotely, you can use one of these free services:

### Option A: Formspree (Easiest)
1. Go to [Formspree.io](https://formspree.io)
2. Sign up for free account
3. Create a new form
4. Copy your form endpoint URL
5. Open `tracker.js` and replace `YOUR_FORMSPREE_ENDPOINT_HERE` with your URL
6. Uncomment the fetch code in the `sendToServer` function

### Option B: Google Sheets (Free)
1. Use a service like [SheetDB](https://sheetdb.io) or [Sheet.best](https://sheet.best)
2. Follow their setup instructions
3. Update the `sendToServer` function in `tracker.js`

## Customization

Edit `config.js` to customize:
- Valentine's name
- Questions and messages
- Colors and animations
- Background music URL

## Testing

1. **Local Testing**: Open `index.html` in your browser
2. **Admin Panel**: Open `admin.html` to see tracked responses
3. **Mobile Testing**: Test on mobile before sharing!

## Sharing the Link

Once deployed, share the main URL (not the admin URL):
- Main site: `https://your-site.netlify.app/`
- Admin panel: `https://your-site.netlify.app/admin.html` (keep private!)

## Troubleshooting

**Music not playing?**
- Some browsers block autoplay. User needs to click "Play Music" button

**Responses not showing?**
- Check the browser console (F12) for errors
- Make sure you're viewing admin.html on the same device

**Site not updating?**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- On Netlify, trigger a new deploy

## Next Steps

1. Customize the messages in `config.js`
2. Deploy to Netlify
3. Test the site thoroughly
4. Share the link with your Valentine! 💝

Good luck! 🍀
