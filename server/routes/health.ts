import { eventHandler } from "h3"

// Figala's health check (figala.toml: health = "/health").
export default eventHandler(() => ({ ok: true }));
