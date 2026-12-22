import { eventHandler } from "h3"

// Learn more: https://nitro.build/guide/routing
export default eventHandler(() => {
  return `<meta charset="utf-8">
<h1>Nitro on Figala</h1>
<p>Edit <code>server/routes/index.ts</code> and push: every push deploys.</p>`;
});
