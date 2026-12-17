# Thumula Builds — Freelance Portfolio

A multi-page, responsive freelance portfolio for Thumula Bhashana.

## Pages
- `index.html` — homepage and service overview
- `services.html` — AI, RAG, agents, web apps and Python/ML services
- `work.html` — filterable project portfolio
- `about.html` — profile, skills and education
- `contact.html` — project enquiry form (opens a prefilled email draft)
- `project-mediflow.html` — MediFlow AI case study
- `project-repopilot.html` — RepoPilot case study

## Run locally
Open `index.html` in a browser, or run a local static server:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy to GitHub Pages
1. Create a new GitHub repository, e.g. `thumula-freelance-portfolio`.
2. Upload the contents of this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Your site will be available at the GitHub Pages URL shown in Settings → Pages.

## Before publishing
- Verify all live demo and GitHub links.
- Add a professional headshot or project screenshots if you want them; the current design uses CSS-built abstract project previews so it works without extra image assets.
- The contact form creates an email draft to `thumula.bhashana@gmail.com`; it does not send automatically.
- Update the copy, service scope and availability to match what you can currently deliver.
