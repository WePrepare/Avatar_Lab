# Making a custom (Indian-looking) interviewer avatar

Rule: the face must be an **AI-generated portrait of a person who does not exist**. Never a real person's photo. Label the avatar as AI in the UI (the demo already does).

## 1. Generate the portrait (any image generator)
Prompt template (change age / gender / attire):

> Photorealistic studio headshot of a fictional Indian woman in her 30s, medium-brown skin, dark hair tied back, subtle smile, mouth closed, neutral expression, looking straight at the camera, eyes open, plain light-grey background, soft even lighting, shoulders visible, business-casual blazer, no glasses, no hair covering the face, no hands in frame.

Why those constraints: LAM works best on a frontal, evenly lit face with a closed mouth, open eyes, and nothing covering the face. Make 4 variants (e.g. woman 30s, man 40s, man 50s with grey hair, woman 25) for different interviewer personas.

## 2. Turn the portrait into an avatar zip
LAM (Apache-2.0) one-shot avatar. Use the online demo, which also does the export step:
- ModelScope demo (exports the web-ready bundle): linked from https://github.com/aigc3d/LAM
- HuggingFace Space "3DAIGC/LAM" (preview only)

Local export needs Linux + NVIDIA GPU + Blender >= 4 + FBX SDK (see `tools/AVATAR_EXPORT_GUIDE.md` in the LAM repo); this PC's GTX 1650 (4 GB) is too small for LAM itself.

## 3. Drop it in
Save the exported zip as `demo/public/avatars/<Name>.zip` (e.g. `Nandini.zip`). Reload http://localhost:5174 - it appears in the dropdown automatically.
