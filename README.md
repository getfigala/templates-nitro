# Nitro on Figala

Nitro server routes on the node-server preset: a small, fast server with file-based routing.

[![Deploy to Figala](https://figala.dev/button.svg)](https://figala.dev/deploy?template=nitro)

## Deploy

- The button above: a new repository in your GitHub account, a Figala project, the first deployment.
- Or with the CLI: `npx figala templates deploy nitro --repo my-app`.
- Or ask your AI agent: "Deploy the Figala Nitro template".

Every push to the repository deploys. `figala.toml` describes the service; the health check is `/health`.

## Start editing

Edit `server/routes/index.ts` and push.
