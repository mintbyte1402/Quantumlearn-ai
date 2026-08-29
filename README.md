# QuantumLearn AI

Marketing / landing site for **QuantumLearn AI**, an AI-based interactive quantum
algorithm learning platform (SIH2026 idea submission).

Plain HTML/CSS/JS — no build step, no dependencies. The single-qubit simulator in
the "Live demo" section runs real complex-amplitude gate math in the browser
(Hadamard, Pauli-X/Y/Z, and measurement), not a canned animation.

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy with GitHub Pages

1. Create a new GitHub repository and push this folder to it:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: QuantumLearn AI landing page"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Source → Deploy from a branch**, pick
   `main` and `/ (root)`, then save.
3. Your site will be live at `https://<your-username>.github.io/<your-repo>/`
   within a minute or two.

## Structure

```
.
├── index.html      # all page markup and content
├── styles.css      # design tokens + layout + component styles
├── script.js       # single-qubit state simulator (complex amplitude math)
└── README.md
```

## Notes

- The "View on GitHub" links in the nav/footer point to `https://github.com/` —
  update them to your actual repo URL once it's pushed.
- Colors, type, and layout are defined as CSS custom properties at the top of
  `styles.css` if you want to reskin it.

## License

MIT
