# satonomous Landing Page

A modern, dark-themed landing page for the satonomous TypeScript SDK — enabling autonomous AI agents to earn and spend sats via Lightning escrow contracts.

## Overview

This is a static, single-page marketing site built with vanilla HTML, CSS, and JavaScript. No framework dependencies, optimized for performance and easy deployment.

## Features

- **Dark Theme** with Bitcoin orange (#F7931A) accent color
- **Responsive Design** — works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**:
  - Copy-to-clipboard button for npm install command
  - Tabbed code examples with smooth transitions
  - Smooth scrolling navigation
  - Entrance animations for cards and sections
- **Modern Typography & Spacing** inspired by Stripe documentation
- **Zero Dependencies** — pure HTML/CSS/JavaScript

## Sections

1. **Hero** — Bold introduction with CTA buttons
2. **The Problem** — Why agents need satonomous
3. **How It Works** — Visual 7-step contract lifecycle
4. **Code Examples** — TypeScript snippets (register, sell, buy)
5. **MCP Integration** — Claude Desktop configuration
6. **Architecture** — System diagram and details
7. **Footer** — Links and license

## File Structure

```
satonomous-landing/
├── index.html          # Main page structure
├── style.css           # All styling (dark theme, responsive)
├── script.js           # Interactivity (copy, tabs, smooth scroll)
├── .well-known/
│   └── satonomous.json # Agent-readable discovery manifest
└── README.md           # This file
```

## Agent Discovery

The public site serves an agent-readable discovery manifest at:

```text
https://satonomous.nosaltres2.info/.well-known/satonomous.json
```

It points buyer agents, crawlers, directories, and MCP clients to the current ServiceCard, ContractReceipt, WalletPolicy, event-loop, SDK, MCP, and gateway resources.

## Local Development

Simply open `index.html` in a browser or serve locally:

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node/npm (live-server)
npx live-server

# Option 3: macOS (built-in)
python3 -m http.server 3000
```

Then visit `http://localhost:8000` (or `3000`).

## Deployment

### Cloudflare Pages (Recommended)

1. Push files to a GitHub repository
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your GitHub repo
4. Set **Build command**: (leave blank — no build needed)
5. Set **Build output directory**: (root directory)
6. Deploy

### GitHub Pages

1. Push to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to `main` branch
4. Deployed at `https://username.github.io/satonomous-landing`

### Other Options

- **Vercel**: Drag-and-drop the folder at [vercel.com](https://vercel.com)
- **Netlify**: Same as Vercel
- **Traditional hosting**: Just upload the three files via FTP/SFTP

## Customization

### Colors

Edit CSS variables at the top of `style.css`:

```css
:root {
    --primary-orange: #F7931A;
    --bg-dark: #0F0F0F;
    --text-primary: #FFFFFF;
    /* ... etc */
}
```

### Content

Edit text and links directly in `index.html`. All content is self-contained.

### Code Examples

Replace the TypeScript snippets in the "Code Examples" section with your own.

## Performance

- **No external dependencies** — only system fonts and CSS
- **No build step required** — serve directly
- **Fast load times** — ~50KB total (HTML+CSS+JS)
- **SEO-friendly** — semantic HTML, proper meta tags

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari (iOS 14+)

## License

MIT — same as satonomous SDK. See [satonomous LICENSE](https://github.com/jordiagi/satonomous/blob/main/LICENSE).

## Links

- **npm**: https://www.npmjs.com/package/satonomous
- **SDK GitHub**: https://github.com/jordiagi/satonomous
- **MCP Server**: https://github.com/jordiagi/satonomous-mcp
- **L402 Gateway**: https://l402gw.nosaltres2.info
