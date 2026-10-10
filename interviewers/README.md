# The interviewers' faces

All 39 interviewers of the mock interview (M06's personas), each with a talking
3D head, its photo, and the portrait both were made from. Made in this lab's
look (`../CAST.md`), for the platform's interview room.

Every face is a **fictional person**: an AI-generated portrait, never a photo
of anyone real, labelled "AI" wherever it is shown. Academic use only — see
[ATTRIBUTION.md](ATTRIBUTION.md) (LAM's weights are CC BY-NC 4.0, FLAME is
non-commercial).

## What is here

| Folder | What | Used by |
|---|---|---|
| `heads/<persona>.zip` | The 3D head: ~20,000 Gaussians on a FLAME rig (`offset.ply`, `skin.glb`, `animation.glb`, `vertex_order.json`, `meta.json` naming its portrait) | the browser renderer (`@myned-ai/gsplat-flame-avatar-renderer`), lip-synced from the voice's own audio |
| `stills/<persona>.webp` | The photo: the head's crop, background removed, 512 px | every place an interviewer is pictured; the room's tile until the head is ready |
| `portraits/` | The portrait each head was made from (4 are the team's own, below) | rebuilding a head |
| `portraits.json` | The prompt template, sizes, seeds and each persona's description | `tools/make_faces.py` |
| `tools/` | The builder, as of Voice_Engine `d2d1618` (the working copy lives there, in `scripts/`) | rebuilding |

To put the faces back on a machine without rebuilding them, copy `heads/*.zip`
and `stills/*.webp` into Voice_Engine's `Backend/backend_M11_Voice_Engine/faces/`;
M11 serves them at `/v1/voice/faces/<persona>.zip` and `.webp`.

## How they were made

1. **Portrait** — FLUX.1-schnell (Q4, through stable-diffusion.cpp on the
   integrated GPU with Vulkan) from `portraits.json`: this lab's prompt, the
   persona's age, look and manner (gender and expression from its `voice_id`).
   Ananya, Arjun, Sameer and Vikram use the team's own portraits.
2. **Check** — 68 face landmarks: mouth closed, eyes open, facing the camera,
   eyes level (calibrated on the team's ten portraits). A portrait that fails
   is made again with the next seed; seeds already turned down are skipped.
3. **Head** — LAM (single image → Gaussian head on FLAME), on the CPU, about
   three minutes a head; the still is cut from the same crop.

## No religious markers

The first prompt said "no jewellery, no bindi, no head covering or religious
symbols". FLUX schnell runs without a negative prompt, and naming a thing
draws it: seven of the first 28 faces came out with a bindi or a tilak. The
prompt now describes the look instead ("unadorned: bare ears, bare neck, a
clear bare forehead and uncovered hair") and the seven were made again. Four
keep a dot of two or three pixels between the brows (Shreya, Ritu, Neha,
Divya) — reviewed and accepted. `build_face.py` measures a forehead mark
(`forehead_mark` in its check) but does not reject on it yet.

## The cast

| Persona | Name | Title | Voice | Portrait |
|---|---|---|---|---|
| `bar_raiser` | Arjun | Bar Raiser | `en-IN-male-neutral` | team (`portraits/`) |
| `cn_divya` | Divya | Site Reliability Engineer | `en-IN-female-warm` | generated |
| `cn_imran` | Imran | Principal Engineer | `en-IN-male-brisk` | generated |
| `cn_manoj` | Manoj | Network Engineer | `en-IN-male-neutral` | generated |
| `db_harish` | Harish | Data Platform Lead | `en-IN-male-brisk` | generated |
| `db_kavya` | Kavya | Backend Developer | `en-IN-female-warm` | generated |
| `db_neha` | Neha | Database Engineer | `en-IN-female-neutral` | generated |
| `dl_nikhil` | Nikhil | Deep Learning Engineer | `en-IN-male-neutral` | generated |
| `dl_shreya` | Shreya | NLP Research Engineer | `en-IN-female-warm` | generated |
| `dl_tanvir` | Tanvir | Computer Vision Lead | `en-IN-male-brisk` | generated |
| `dsa_ananya` | Ananya | Software Engineer | `en-IN-female-warm` | team (`portraits/`) |
| `dsa_farah` | Farah | Tech Lead | `en-IN-female-brisk` | generated |
| `dsa_rohit` | Rohit | Senior Software Engineer | `en-IN-male-neutral` | generated |
| `friendly_recruiter` | Meera | Campus Recruiter | `en-IN-female-warm` | generated |
| `hr_deepak` | Deepak | HR Business Partner | `en-IN-male-neutral` | generated |
| `hr_generalist` | Sunita | HR Partner | `en-IN-female-neutral` | generated |
| `hr_nisha` | Nisha | Campus Hiring Manager | `en-IN-female-warm` | generated |
| `hr_ritu` | Ritu | Talent Acquisition Lead | `en-IN-female-warm` | generated |
| `impatient_senior` | Vikram | Staff Engineer | `en-IN-male-brisk` | team (`portraits/`) |
| `methodical_engineer` | Priya | Senior Engineer | `en-IN-female-neutral` | generated |
| `mgr_lata` | Lata | Director of Engineering | `en-IN-female-neutral` | generated |
| `mgr_sanjay` | Sanjay | Engineering Manager | `en-IN-male-measured` | generated |
| `ml_deshpande` | Dr. Deshpande | Research Scientist | `en-IN-female-measured` | generated |
| `ml_isha` | Isha | Data Scientist | `en-IN-female-warm` | generated |
| `ml_sameer` | Sameer | Applied Scientist | `en-IN-male-brisk` | team (`portraits/`) |
| `ml_varun` | Varun | Machine Learning Engineer | `en-IN-male-neutral` | generated |
| `oop_karthik` | Karthik | Software Architect | `en-IN-male-measured` | generated |
| `oop_rahul` | Rahul | Tech Lead | `en-IN-male-brisk` | generated |
| `oop_sneha` | Sneha | Senior Java Developer | `en-IN-female-warm` | generated |
| `os_aditi` | Aditi | Infrastructure Engineer | `en-IN-female-warm` | generated |
| `os_karan` | Karan | Staff Engineer | `en-IN-male-brisk` | generated |
| `os_narayan` | Dr. Narayan | Associate Professor | `en-IN-male-measured` | generated |
| `os_suresh` | Suresh | Systems Engineer | `en-IN-male-measured` | generated |
| `professor` | Dr. Raghavan | Professor | `en-IN-male-measured` | generated |
| `proj_murthy` | Professor Murthy | Professor of Computer Science | `en-IN-male-measured` | generated |
| `startup_founder` | Kabir | Founder | `en-IN-male-casual` | generated |
| `sys_arvind` | Arvind | Performance Engineer | `en-IN-male-measured` | generated |
| `sys_pooja` | Pooja | Backend Engineer | `en-IN-female-warm` | generated |
| `sys_zoya` | Zoya | Engineering Manager | `en-IN-female-neutral` | generated |
