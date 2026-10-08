# Interviewer cast (10 faces)

All ten are **fictional, AI-generated people**. Never use a real person's photo. The UI labels every avatar "AI-generated".
Three match the existing personas in `behavioural-demo/docs/PERSONAS.md`; the rest are new and have no persona numbers yet.

| Zip name | Role | Looks | Expression | warmth / strictness |
|---|---|---|---|---|
| `Ananya.zip` | campus recruiter, friendly first round (was Priya) | woman, late 20s, North Indian, fair-wheatish skin, long dark hair worn back, light blazer | relaxed, faint smile, mouth closed | 0.9 / 0.2 |
| `Arjun.zip` | engineering manager, technical round (was Rahul) | man, early 40s, South Indian, deep brown skin, short curly dark hair, light stubble, open-collar shirt and blazer | calm, neutral-friendly | 0.5 / 0.6 |
| `Nandini.zip` | bar-raiser, strict (was Meera) | woman, mid-40s, East Indian (Bengali), medium skin, hair in a tight low bun, dark blazer | composed, no smile | 0.2 / 0.9 |
| `Vikram.zip` | senior panel member (new) | man, early 50s, West Indian, olive skin, grey-streaked hair, short grey beard, formal blazer | serious but courteous | not set |
| `Rohan.zip` | HR / culture-fit round (new) | man, early 30s, North Indian, light-brown skin, short black hair, light stubble, light-blue shirt | warm, friendly | not set |
| `Meghna.zip` | product / case round (new) | woman, mid-30s, light-brown skin, shoulder-length wavy dark hair worn behind the ears, navy top with blazer | thoughtful, neutral | not set |
| `Shalini.zip` | department head / final panel chair (new) | woman, early 50s, South Indian, dark brown skin, silver-streaked black bob, charcoal blazer | calm, authoritative | not set |
| `Neel.zip` | startup / casual round (new) | man, late 20s, Northeast Indian, fair-medium skin, short black hair, clean-shaven, grey sweater under casual blazer | friendly, approachable | not set |
| `Riya.zip` | intern / junior-level round (new) | woman, mid-20s, Gujarati, wheatish skin, long straight black hair worn loose, light-green shirt | curious, attentive | not set |
| `Sameer.zip` | systems / design round (new) | man, late 30s, Maharashtrian, medium-brown skin, short wavy black hair, trimmed moustache, navy checked shirt and blazer | thoughtful, neutral | not set |

Variety is deliberate: age (20s to 50s), gender, skin tone, regional looks and hairstyles, so the cast does not read as one type. Only Ananya, Arjun and Nandini map to existing personas in `behavioural-demo`; the other seven are new.

**Rule: no religious or cultural-religious markers** (no turban, head covering, bindi, religious jewellery) in any portrait, and names are religion-neutral. Variety comes from age, gender, skin tone, regional look and hairstyle only.

## Portrait prompt (fill the bracket for each row)

> Photorealistic studio headshot of a fictional [DESCRIPTION FROM TABLE], [EXPRESSION], mouth closed, looking straight at the camera, eyes fully open, plain light-grey background, soft even lighting from the front, head and shoulders centred, no glasses, no hair covering the face or ears, no hands in frame, no jewellery, head covering or religious symbols.

Example for Ananya:

> Photorealistic studio headshot of a fictional Indian woman in her late 20s, North Indian features, shoulder-length dark hair worn back from the face, wearing a light blazer, soft relaxed expression with a faint smile, mouth closed, looking straight at the camera, eyes fully open, plain light-grey background, soft even lighting from the front, head and shoulders centred, no glasses, no hair covering the face or ears, no hands in frame.

## Picking the portrait to keep
Make about 8 per person. Keep the one that is: frontal (head not turned or tilted), evenly lit, mouth closed, eyes open, ears and forehead visible. Reject anything with teeth showing, glasses, hair across the face, or a strong side light. Save the keeper as `portraits/<Name>.jpg`.

## Next step
Upload each `portraits/<Name>.jpg` to the LAM ModelScope demo, export the web bundle, save it as `demo/public/avatars/<Name>.zip`. See `AVATAR_CREATION.md`.
