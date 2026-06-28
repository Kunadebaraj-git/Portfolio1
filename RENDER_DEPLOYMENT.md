# Deploying to Render

To host your portfolio website on Render, you can deploy it as a **Static Site**. Follow these step-by-step instructions.

---

## Step 1: Push Your Code to GitHub

Render links directly to a GitHub repository to enable automatic deployments whenever you push changes.

1. **Initialize Git** in your local project folder:
   ```bash
   git init
   ```

2. **Commit all files**:
   ```bash
   git add .
   git commit -m "feat: neon cyberpunk brutalist portfolio website"
   ```

3. **Create a new, empty repository** on [GitHub](https://github.com/new). Name it something like `portfolio` or `kuna-debaraj-portfolio`. Make sure to leave it public/private without adding README, .gitignore, or license (since we already have them).

4. **Link your local folder to GitHub** and push (replace `<YOUR_GITHUB_URL>` with your actual repository URL):
   ```bash
   git branch -M main
   git remote add origin <YOUR_GITHUB_URL>
   git push -u origin main
   ```

---

## Step 2: Configure Render for Hosting

1. **Log in** to the [Render Dashboard](https://dashboard.render.com/) (logging in using your GitHub account is recommended).

2. Click the blue **New +** button in the top right and select **Static Site**.

3. **Connect your repository**: Under "Connect a repository", find and select your newly created GitHub repository. (If you don't see it, make sure Render has permissions to access your GitHub repositories).

4. **Configure Deployment Settings**:
   * **Name**: Choose a unique name (e.g., `kuna-debaraj-portfolio`)
   * **Branch**: `main`
   * **Build Command**: `npm run build`
   * **Publish Directory**: `dist`

5. Click **Create Static Site** at the bottom of the page.

---

## Step 3: Access Your Live Website

Render will start building and bundling your React app using Vite:
- Once the log shows `Uploading build...` followed by `Live`, your website is successfully deployed!
- Render will display your live URL in the top left of the dashboard (e.g., `https://kuna-debaraj-portfolio.onrender.com`).
- Moving forward, **any changes you commit and push to GitHub will automatically trigger a rebuild and redeployment on Render**.
