# Mostafa Mahmoodian Darvishani — Personal Portfolio

A responsive, single-page portfolio introducing Mostafa's work across IT, data science, artificial intelligence, and bioinformatics. The site uses plain HTML, CSS, and JavaScript and is designed to deploy on GitHub Pages without a build step or application dependencies.

## Run locally

Open `index.html` in a browser, or start a local static server from this directory:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Personalize the site

Edit `content.js` to update the About introduction, interests, experience, education, skills, strengths, and languages. Add verified projects in `index.html` and `script.js`; do not add unverified claims or profile links. Replace `images/mosiblack.jpg` only with the original portrait or another image provided by Mostafa.

## GitHub Pages deployment

The workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages after each push to `main`, or when manually started from the Actions tab.

1. Create a public repository named `mosidrv.github.io` under the `mosidrv` account.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source if it is not already selected.
4. Confirm the **Deploy portfolio to GitHub Pages** workflow succeeds. The site is then available at <https://mosidrv.github.io/>.

No build command or package installation is needed.
