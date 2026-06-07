# Netflix-Style Portfolio — Ramansh Kaushik

A Netflix-inspired personal portfolio with profile selection (Recruiter, Developer, Adventurer, Stalker) and browse-style content rows.

## Live Demo

Deploy to **GitHub Pages** (Settings → Pages → Source: `main` branch, root folder).

Your site will be at: `https://<username>.github.io/portfolio/`

## Profile URLs (after starting local server)

| Profile | URL |
|---------|-----|
| Splash intro | http://localhost:8080 |
| Recruiter | http://localhost:8080/profile/recruiter/ |
| Developer | http://localhost:8080/profile/developer/ |
| Adventurer | http://localhost:8080/profile/adventurer/ |
| Stalker | http://localhost:8080/profile/stalker/ |

## Local Preview

```bash
cd c:\Users\user\Desktop\portfolio
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080) — click **RAMANSH** on the intro, then choose a profile.

## Project Structure

```
portfolio/
├── index.html              # "Who's Watching?" profile picker
├── profile/
│   ├── recruiter/          # Recruiter-focused view
│   ├── developer/          # Developer-focused view
│   ├── adventurer/         # Explorer view
│   └── stalker/            # Contact-heavy view
├── css/netflix.css
├── js/
│   ├── data.js             # All portfolio content (edit here)
│   └── app.js
└── assets/
    ├── certs/              # Certificate images
    └── resume/             # PDF resume
```

## Add Your Certificate Images

Save your certificate screenshots in `assets/certs/` with these filenames:

| File | Certificate |
|------|-------------|
| `cert-mckinsey.png` | McKinsey.org Forward Program |
| `cert-columbia.png` | Machine Learning I — Columbia |
| `cert-oracle.png` | Oracle OCI AI Foundations |
| `cert-linkedin-genai.png` | Microsoft & LinkedIn GenAI |
| `cert-deloitte.png` | Deloitte Data Analytics (Forage) |
| `cert-bcg-genai.png` | BCG X GenAI Simulation |
| `cert-tata-genai.png` | TATA GenAI Data Analytics |
| `cert-uptricks.png` | Uptricks ML Internship |
| `cert-dubai.png` | One Million Prompter — Dubai |
| `cert-ibm.png` | IBM AI Fundamentals |

## Add Your Resume

Place your PDF at:

```
assets/resume/Ramansh_Kaushik_Resume.pdf
```

## Customize Content

Edit `js/data.js` to update:

- LinkedIn & GitHub URLs
- Projects, experience, certifications
- Profile-specific row ordering
- Hero images and taglines

## Deploy to GitHub

```bash
git init
git add .
git commit -m "Add Netflix-style portfolio"
git branch -M main
git remote add origin https://github.com/<username>/portfolio.git
git push -u origin main
```

Then enable GitHub Pages in repository settings.
