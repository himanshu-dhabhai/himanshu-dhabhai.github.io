# Himanshu Dhabhai · Instructional design portfolio

The Midnight portfolio uses plain HTML, CSS and JavaScript. The complete website is in `docs/`. There is no build step, package installation or ChatGPT dependency.

## Preview on your computer

Open `docs/index.html` in Chrome or Edge. For a local server, run `python -m http.server 8000 --directory docs` from this folder and visit http://localhost:8000/. On Windows you can use `py` in place of `python`.

## First upload

Create a private repository under your own GitHub account. If using the browser, extract the ZIP and drag the entire docs folder, README.md and check.py into the repository upload page. Commit the files to main. Confirm that docs/index.html is visible on GitHub. Keep the private editor, earlier ZIPs, personal notes and credentials outside the repository.

## Publish with Cloudflare Pages

1. Sign into your own account at https://dash.cloudflare.com/ and open Workers & Pages.
2. Start a Pages project using Git integration. Select GitHub and grant access to the portfolio repository only.
3. Select main as the production branch. Choose no framework, leave the root directory at its default, enter `exit 0` for the build command and `docs` for the build output directory.
4. Publishing makes your résumé, email, phone, photographs and project links visible to visitors. Confirm you have permission to distribute the samples. Check all Drive links while signed out.
5. Deploy and open the assigned pages.dev address. Check navigation, mobile layout, résumé download and sample access. The contact form opens the visitor's email application. No email server is configured.
6. Keep a single live deployment. Add a custom domain later in the same project.

If you choose GitHub Pages instead, use Settings → Pages → Deploy from a branch → main → /docs. GitHub Free requires a public repository for this option.

## Edit and publish updates

For a small change, open a file on GitHub, select the pencil, edit and commit to a new branch. Open a pull request, review it and merge it into main when ready. Cloudflare Pages can deploy the new version automatically. Treat preview URLs as public unless access protection is enabled.

| Change | File |
| --- | --- |
| Homepage | docs/index.html |
| Biography | docs/about/index.html |
| Project cards and lessons | docs/projects/index.html |
| Full case study | docs/projects/<project-folder>/index.html |
| Contact information | docs/contact/index.html and repeated links in each footer |
| Résumé | docs/assets/Himanshu_Dhabhai_Resume.pdf |
| Images | docs/assets/ |
| Fonts and layout | docs/style.css |
| Menu, accordions and email draft | docs/main.js |

For no-code updates, open the latest saved Midnight Editor HTML on your computer. Edit and save an editable copy. Export the website ZIP, extract it and replace the contents of docs with that export. Keep the docs folder itself. Review the changes before committing. The editor stores a separate snapshot. Avoid combining direct GitHub edits with older editor exports, which can overwrite newer work.

To add a case manually, copy a case folder, choose a new lowercase hyphenated name, update the page title, preview, description, project links and case content. Duplicate one matching card in docs/projects/index.html, give it a unique ID and update its link, thumbnail, category count and total. Update the back links to the right category.

## Verify or undo

Run `python check.py` from this repository to check local links, images, fragments and fonts. Run `node --check docs/main.js` if Node.js is available. Verify external links separately. To undo an unwanted merged change, revert the pull request on GitHub and merge the revert. Keep a downloaded backup of your last working version.
