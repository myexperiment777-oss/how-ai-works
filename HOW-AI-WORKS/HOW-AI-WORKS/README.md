# HOW AI WORKS

A static, beginner-friendly interactive AI learning website built with HTML, CSS and vanilla JavaScript.

## Run it on your computer

1. Download and unzip `HOW-AI-WORKS.zip`.
2. Open the `HOW-AI-WORKS` folder.
3. Double-click `index.html` to open it in a modern browser.
4. Internet is only needed for the optional Google Fonts. The lessons and demos run locally.

## Files

- `index.html` — page structure and learning content.
- `style.css` — responsive layout, colors, typography and animations.
- `script.js` — navigation, search, theme, visualizers, playground and quiz.
- `assets/favicon.svg` — browser tab icon.

## Publish with GitHub Pages

1. Sign in to GitHub and create a **new public repository** named `how-ai-works` (or another name).
2. On the repository page, choose **Add file → Upload files**.
3. Upload the contents of this folder: `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
   - Important: `index.html` must be at the repository's top level, not inside another nested folder.
4. Commit the upload.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait for GitHub to publish. The Pages screen will show your website address.

## Test checklist

- Open the site and check the top navigation links.
- Resize the browser to phone width and open the hamburger menu.
- Try the search icon and search for “tokens”.
- Switch between dark and light themes, then refresh to check that the theme is remembered.
- In the AI workflow section, click each stage.
- In the playground, try each tab and each demo button.
- In the quiz, select each difficulty, answer questions and finish a quiz.
- Check the browser console (F12 → Console) if anything appears broken.

## Notes about the demonstrations

The playground is intentionally made from local JavaScript and fixed illustrative examples. It does not call a live language model, train a production machine-learning model, or inspect uploaded images. The token splitter is deliberately simpler than production tokenizers. The sample prediction percentages and training curve are teaching illustrations, not measured model outputs.

## Accessibility and performance

The page uses semantic sections, labelled controls, responsive CSS and a reduced-motion media query. The neural-network background is decorative. The optional Google Fonts connection can be removed from the `<head>` if you prefer system fonts and no external font request.
