# Final Documentation Draft

This is the working draft for the Word and PDF document. The final section list must be checked against the examination paper, which has not been supplied yet.

## Implementation decisions

### Phase 1
- **Separate applications:** `frontend/` and `backend/` have their own dependencies, so each can be deployed independently.
- **No nodemon:** Node.js has a built-in `--watch` option, so an extra package is unnecessary.
- **Tailwind CSS 4:** it uses the official `@tailwindcss/vite` plugin and one CSS import. This version does not need `tailwind.config.js` or a PostCSS configuration.
- **`app.js` and `server.js`:** the first configures Express and the second starts it, which keeps each file focused.
- **Fixed frontend port:** Vite must use port 5173 because the backend's CORS setting allows that exact origin.
