# Sync code to GitHub (`shahronit/Ronit-Shah-Portfolio-1`)

The Cloud Agent pushes to **Origin** automatically. For **github.com**, the VM needs that repo on its git token (Cursor **repo access grant** or `GITHUB_TOKEN` secret).

## Quick push (recommended)

On your machine, with [GitHub CLI](https://cli.github.com/) logged in as **shahronit**:

```bash
git clone https://origin.cursor.com/git/ronit-shah/tmp-2744db7e2a392519.git portfolio
# — or pull the branch you already use in Cursor Cloud Agents —

cd portfolio
git remote add github https://github.com/shahronit/Ronit-Shah-Portfolio-1.git 2>/dev/null || true
git push -u github main
```

## Push from a git bundle (no Origin access)

If you have the agent’s bundle artifact (`ronit-portfolio-main.bundle`):

```bash
git clone ronit-portfolio-main.bundle -b main Ronit-Shah-Portfolio-1
cd Ronit-Shah-Portfolio-1
git remote add origin https://github.com/shahronit/Ronit-Shah-Portfolio-1.git
git push -u origin main
```

## With a personal access token (Cloud Agent)

1. Cursor → Secrets → add **`GITHUB_TOKEN`** (classic PAT, `repo` scope).
2. Ask the agent to run `npm run publish:github`, or run it locally with the token exported.

## Cloud Agent git credentials (recommended)

1. Connect **shahronit** under [Cursor Integrations → GitHub](https://cursor.com/dashboard).
2. When the agent asks for **repo access**, approve `shahronit/Ronit-Shah-Portfolio-1` so the VM token can `git push`.
3. `.cursor/environment.json` lists this repo under `repositoryDependencies` so future environment builds inherit access.

## Grant Cursor GitHub write access (optional)

[GitHub App installations](https://github.com/settings/installations) → **Cursor** → enable **Ronit-Shah-Portfolio-1** with read/write.