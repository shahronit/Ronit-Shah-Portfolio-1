# Sync code to GitHub (`shahronit/Ronit-Shah-Portfolio-1`)

The Cloud Agent pushes to **Origin** automatically. GitHub needs your **shahronit** credentials.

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

## Grant Cursor GitHub write access (optional)

If you use Cursor’s GitHub integration: [GitHub App installations](https://github.com/settings/installations) → **Cursor** → enable **Ronit-Shah-Portfolio-1** with read/write.