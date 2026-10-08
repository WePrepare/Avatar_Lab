# Avatar Lab

A browser-based demo of **realistic AI-generated interviewer avatars with lip-sync**, built on top of [gsplat-talkinghead](https://github.com/NavodPeiris/gsplat-talkinghead) (MIT) and the [LAM avatar model](https://github.com/aigc3d/LAM) (Apache-2.0).

---

## What is this?

Avatar Lab lets you interact with a set of AI-generated interviewer avatars that:

- Render in real time as 3D Gaussian-splat heads inside a web browser (WebGL / Three.js).
- Lip-sync to spoken audio generated from text via the Windows Text-to-Speech engine.
- Are selectable from a gallery — new avatars can be dropped in without code changes.

All faces are **fictional, AI-generated people**. Every avatar is clearly labelled **"AI-generated"** in the UI. No avatar carries any religious, cultural, or political markers.

---

## How to run

```bash
cd demo
npm install
npm run dev
```

Then open **http://localhost:5174** in your browser.

> **Requirements:** Node.js ≥ 18, Windows (for the PowerShell TTS backend). The dev server also acts as a local TTS proxy.

---

## Where avatars live

Avatar bundles are stored as ZIP files in:

```
demo/public/avatars/<Name>.zip
```

The app **auto-discovers** every `.zip` in that folder at startup — no config change needed when you add a new avatar.

---

## How to add a new avatar

1. Read [`AVATAR_CREATION.md`](./AVATAR_CREATION.md) for the full pipeline (portrait → LAM model → gsplat bundle).
2. Use [`tools/install_avatar.py`](./tools/install_avatar.py) to package and install a finished avatar bundle into `demo/public/avatars/`.

---

## Included avatars

| Name   | Bundle file          |
|--------|----------------------|
| Ananya | `Ananya.zip`         |
| Arjun  | `Arjun.zip`          |
| Meghna | `Meghna.zip`         |
| Rohan  | `Rohan.zip`          |

Source portrait photos are in `portraits/`.

---

## Ethics note

All faces in this project are **100% AI-generated** and do not correspond to any real person. They are labelled clearly in the UI. No avatar is given any religious, ethnic, or political association beyond a neutral first name.

---

## Credits & licences

| Component | Licence | Link |
|-----------|---------|------|
| [gsplat-talkinghead](https://github.com/NavodPeiris/gsplat-talkinghead) | MIT | NavodPeiris |
| [@myned-ai/gsplat-flame-avatar-renderer](https://www.npmjs.com/package/@myned-ai/gsplat-flame-avatar-renderer) | MIT | myned-ai |
| [LAM (Large Avatar Model)](https://github.com/aigc3d/LAM) | Apache-2.0 | aigc3d |
| [wav2arkit](https://github.com/aigc3d/wav2arkit) | Apache-2.0 | aigc3d |

This project is a **student research demo** and is not affiliated with or endorsed by any of the above projects.
