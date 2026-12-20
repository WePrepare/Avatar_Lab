# The mentors' faces

The four mentors of the talk after an interview (M16 Counselor, `counselors.json`),
each with a talking 3D head, its photo and the portrait both were made from.
Built on 2026-10-29 with the same builder and look as the interviewers
([`../interviewers/README.md`](../interviewers/README.md)).

Every face is a **fictional person**: an AI-generated portrait, never a photo
of anyone real, labelled "AI" wherever it is shown. Academic use only: LAM's
weights are CC BY-NC 4.0 and FLAME is non-commercial, the same terms as
[`../interviewers/ATTRIBUTION.md`](../interviewers/ATTRIBUTION.md).

| Folder | What |
|---|---|
| `heads/<persona>.zip` | The 3D head (`offset.ply`, `skin.glb`, `animation.glb`, `vertex_order.json`, `meta.json`) |
| `stills/<persona>.webp` | The photo, 512 px, background removed |
| `portraits/<persona>.png` | The portrait each head was made from |

| Persona | Name | Voice |
|---|---|---|
| `counsel_kabir` | Kabir | `en-IN-male-casual` |
| `counsel_prakash` | Prakash | `en-IN-male-measured` |
| `counsel_sunita` | Sunita | `en-IN-female-warm` |
| `counsel_tara` | Tara | `en-IN-female-warm` |

Until 2026-12-20 these four lived only on one laptop, in Voice_Engine's
gitignored `faces/` folder; they are here so every machine can have them.
