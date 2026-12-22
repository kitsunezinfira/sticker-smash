# Expo (StickerSmash) Project Rules

## Environment & Tooling
- OS: Windows (no Linux environment). Use Windows-compatible commands (PowerShell / Git Bash) and avoid bash-only syntax unless explicitly confirmed.
- Package installation: Always use `npx expo install <package>` instead of `npm install` or `yarn add` to keep versions compatible with the current Expo SDK.

## Testing & Deployment Constraints
- Previewing: Changes are tested on a physical iOS device via **Expo Go** and `eas update`. Do NOT add native modules that break Expo Go compatibility without asking first.
- Protected configs: `eas.json` and `app.config.js` are already configured (including GitHub build triggers and EAS profiles). Do NOT modify them unless explicitly requested.

## Coding Guidelines
- Stack: React Native, Expo, TypeScript (Expo Router if applicable).
- Keep changes minimal, modular, and strictly focused on the requested task.
- Always explain any new dependency before adding it.
- When asked for a multi-step feature, propose a brief plan first (which files will be created/edited) before editing code.