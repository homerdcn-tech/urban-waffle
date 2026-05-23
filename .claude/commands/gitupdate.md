Perform a full GitHub update for this project. Follow every step below in order.

---

## Step 1 — Secret scan (block if found)

Search all tracked files for patterns that indicate leaked secrets. Run:

```bash
grep -rn \
  -e "ANTHROPIC_API_KEY" \
  -e "sk-ant-" \
  -e "ghp_" \
  -e "ghs_" \
  -e "gho_" \
  -e "github_pat_" \
  -e "GITHUB_TOKEN" \
  -e "AWS_SECRET" \
  -e "-----BEGIN.*PRIVATE KEY" \
  -e "password\s*=" \
  -e "passwd\s*=" \
  -e "secret\s*=" \
  --include="*.js" --include="*.ts" --include="*.env" \
  --include="*.json" --include="*.yml" --include="*.yaml" \
  --include="*.html" --include="*.css" --include="*.md" \
  --exclude-dir=".git" --exclude-dir="node_modules" \
  . 2>/dev/null | grep -v "# " | grep -v "example" | grep -v "placeholder"
```

If any real secrets are found, **stop immediately** and tell the user which file and line contains the secret. Do not proceed with any git operations.

Also confirm `.gitignore` exists and covers `.env`, `.env.*`, and `*.local`. If it doesn't exist or is missing those patterns, create or update it before continuing.

---

## Step 2 — Write README.md

Overwrite `README.md` with the content below. Read the current `index.html`, `style.css`, and `script.js` first to ensure descriptions are accurate for this specific project.

Write a README that matches this style: professional, concise sections, bold tech stack labels, bullet-pointed features, no fluff. Model it after the alfredang/ai-cms README structure but adapted for a static frontend site.

The README must include these sections in this order:

1. **H1 title** — "Luxe Interiors"
2. **One-line tagline** — describes the site purpose
3. **Short description paragraph** — 2–3 sentences covering what the site is, who it's for, and what makes it notable
4. **Live Demo** — link to `https://homerdcn-tech.github.io/urban-waffle/`
5. **Tech Stack** — list each with a bold label:
   - **Markup:** HTML5 (semantic, accessible)
   - **Styles:** CSS3 — custom properties, grid, flexbox, `backdrop-filter`
   - **Interactivity:** Vanilla JavaScript (ES2020) — IntersectionObserver, fetch, touch events
   - **Fonts:** Google Fonts — Cormorant Garamond (headings), Inter (UI)
   - **Form API:** FormSubmit (no backend required)
   - **Images:** Unsplash CDN
   - **Deployment:** GitHub Pages via GitHub Actions
6. **Features** — bullet list derived from reading the actual code:
   - Sticky navbar that turns opaque on scroll
   - Animated fade-in on scroll (IntersectionObserver, staggered for grids)
   - Portfolio filter by category + lightbox with keyboard/touch navigation
   - Auto-advancing testimonials slider with dot navigation and swipe support
   - Serverless contact form with inline validation
   - Back-to-top button and WhatsApp floating CTA
   - Fully responsive — mobile-first
7. **Getting Started** — three steps: clone, open `index.html`, optionally set `FORM_EMAIL` in `script.js`
8. **Deployment** — one paragraph: push to `main`, GitHub Actions handles the rest via the Pages workflow
9. **Project Structure** — a small code block showing the three-file layout
10. **License** — MIT

---

## Step 3 — Ensure GitHub Actions workflow is correct

Read `.github/workflows/deploy.yml`. If it already deploys via `actions/deploy-pages@v4` to GitHub Pages on push to `main`, leave it untouched. If it is missing or broken, write a correct workflow that:
- Triggers on push to `main` and `workflow_dispatch`
- Has `pages: write` and `id-token: write` permissions
- Uploads the entire repo root as the Pages artifact
- Deploys with `actions/deploy-pages@v4`

---

## Step 4 — Stage, commit, and push

Run these commands in sequence:

```bash
git add README.md .github/workflows/deploy.yml .gitignore
git status
```

Show the user the staged files and ask for confirmation before committing. Then:

```bash
git commit -m "$(cat <<'EOF'
Update README, ensure Pages workflow, and add secret guardrails

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
EOF
)"
git push origin main
```

If the push is rejected because the remote has changes, run `git pull --rebase origin main` first, then push again.

---

## Step 5 — Update GitHub repository About section

Use the GitHub REST API to update the repo description, homepage URL, and topics. The repo is `homerdcn-tech/urban-waffle`.

Run:

```bash
curl -s -X PATCH \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer ${GITHUB_TOKEN}" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  https://api.github.com/repos/homerdcn-tech/urban-waffle \
  -d '{
    "description": "Luxe Interiors — a luxury interior design landing page built with pure HTML, CSS, and vanilla JavaScript. No framework, no build step.",
    "homepage": "https://homerdcn-tech.github.io/urban-waffle/",
    "topics": ["html", "css", "javascript", "landing-page", "github-pages", "luxury", "interior-design"]
  }'
```

If `GITHUB_TOKEN` is not set in the environment, tell the user:
> Set a `GITHUB_TOKEN` environment variable with a personal access token scoped to `repo` (or `public_repo` for public repos), then re-run `/gitupdate`. You can create one at https://github.com/settings/tokens.

Do not hardcode any token.

---

## Step 6 — Summary

Report back:
- Which files were committed
- The GitHub Pages URL
- Whether the repo About was updated or skipped (token missing)
- Any warnings from the secret scan
