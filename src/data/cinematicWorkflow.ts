export const imagePath = '/images/articles/character-consistency/cinematic-workflow';
export const baseUrl = '/filmmaking-library/character-consistency';
export const expressUrl = '/filmmaking-library/character-consistency/express-workflow';

export const characterCreationPrompt = `Create a hyper-realistic photo of a [AGE]-year-old [WOMAN / MAN / PERSON], with [EYE COLOR] eyes and [HAIR DESCRIPTION].

DISTINCTIVE FEATURES:

[DESCRIBE ANY DISTINCTIVE FEATURES HERE, such as tattoos, scars, piercings, beauty marks, moles, freckles, or birthmarks. Specify the exact location and side when relevant.]

Front view, medium shot, neutral expression, no teeth, looking directly at the camera.

Realistic skin texture, baby hair, natural facial detail, and authentic human appearance. Keep all distinctive features clearly visible and anatomically correct. Soft natural lighting, photorealistic quality. Ratio 3:4`;

export const referenceSheetPrompt = `Create a photorealistic character reference sheet of the person in @image1, wearing the outfit described below. The result should look like a professional studio photography session featuring the same individual from multiple angles.

HAIR

[describe hair //OR// 100% as in @image1 //OR// STYLE: as in @image1; COLOR: as in @image2]

OUTFIT

[DESCRIBE THE COMPLETE OUTFIT HERE //OR// 100% as in @image2 //OR// use the following images as 100% reference for her outfit: top @image2; bottom @image3, footwear @image4]

FACIAL IDENTITY
Use the uploaded photograph @image1 as the facial identity reference. Preserve the person's facial identity, bone structure, facial proportions, eyes, nose, lips, jawline, natural asymmetry, skin tone, age, and distinctive facial features. Follow the HAIR section for the specified hairstyle and hair color.
Keep the person's recognizable facial appearance unchanged. The new outfit, studio lighting, and enhanced skin rendering should not alter their identity.

NATURAL SKIN REALISM
Render authentic, unretouched human skin with natural surface variations, even if the reference photograph appears unusually smooth or digitally processed.
Introduce subtle, anatomically plausible skin characteristics that make the person look naturally photographed rather than digitally perfected.

Include:

•   Fine, irregular skin pores with natural variations in size and density, particularly around the nose, cheeks, forehead, and
chin.

•   Very mild uneven pigmentation around the cheeks, nose, and under-eye area, with subtle variations in skin tone.

•   Fine translucent vellus hair (peach fuzz) along the cheeks, temples, and jawline, catching the studio light naturally.

•   Subtle natural sebum reflections on the forehead, nose, and upper cheeks, with soft, irregular highlights.

•   Delicate fine lines and natural skin folds appropriate to the person's age.

•   Realistic lips with fine vertical texture, natural color variation, and subtle moisture.

•   Natural under-eye texture, including delicate folds and slight tonal variations.

EYES AND FACIAL MICRODETAILS
Render detailed, lifelike eyes with naturally defined iris fibers, subtle limbal rings, realistic sclera, and gentle moisture along the lower eyelids.
Individual upper and lower eyelashes should be visible, with natural variations in length, thickness, curvature, and spacing.
Eyebrows should show individual hairs growing in realistic directions.
Hair should have natural strand separation, varied thickness, subtle flyaway hairs, and realistic light interaction.
Include fine, delicate baby hairs along the forehead, temples, and natural hairline, with irregular lengths, soft density variations, and realistic growth directions. These hairs should blend naturally into the main hairstyle without creating an artificially perfect or overly defined hairline.

LOCKED FACIAL DETAILS
Maintain the same natural pigmentation patterns, facial hair distribution, and distinctive skin characteristics across all visible angles.
The added microdetails should be subtle and integrated into the skin, not exaggerated, painted on, or artificially sharpened.

EXACT CHARACTER SHEET LAYOUT
Create one professional 16:9 landscape character reference sheet with five adjacent vertical panels arranged horizontally.
The first four panels occupy approximately 68% of the image width. The fifth panel occupies the remaining 32%.

LEFT SECTION — FOUR FULL-BODY VIEWS
All four full-body views must show the same character wearing the identical outfit, standing naturally with relaxed arms and consistent body proportions.

Arrange them in this exact order:
PANEL 1 — FRONT: Full-body frontal view, facing directly toward the camera, showing the entire character from head to toe.
PANEL 2 — SIDE: Full-body 90-degree left-facing side profile, showing the complete silhouette, hairstyle, clothing, and footwear.
PANEL 3 — THREE QUARTER: Full-body right three-quarter front view, approximately 45 degrees toward the camera, revealing facial depth and outfit construction.
PANEL 4 — BACK: Full-body rear view, facing completely away from the camera, showing the hairstyle, back of the outfit, and footwear.

All four figures must appear at approximately the same height and scale, with their feet aligned along the same horizontal floor level.
Center each figure within its panel, leaving a small margin above the head and beneath the shoes.

RIGHT SECTION — LARGE FACIAL CLOSE-UP
The fifth panel features a large, front-facing head-and-shoulders studio portrait of the same character.
The portrait must show the entire head, complete hairstyle, forehead, ears, jawline, and chin without cropping.
Leave a small amount of breathing room above the hair and along both sides of the head. Slightly widen the framing if necessary.
Show the neck, shoulders, and upper portion of the specified outfit.
The face should occupy most of the available panel space while remaining completely visible.
Use a neutral, relaxed expression, direct eye contact, and a naturally closed mouth with no visible teeth.

Render the face with exceptionally realistic photographic detail, emphasizing natural pores, fine vellus hair, subtle pigmentation, eyelashes, iris structure, and authentic skin reflectance.

CLOTHING CONSISTENCY
Reproduce the specified outfit faithfully in every view, maintaining identical colors, materials, fit, proportions, stitching, seams, pockets, buttons, zippers, and accessories.
Preserve any specified graphics, lettering, logos, embroidery, or distinctive design elements in their correct positions.
Front designs must remain on the front, back details must remain on the back, and accessories must maintain their proper placement.
Render realistic fabric thickness, natural folds, detailed material textures, and physically believable garment construction.

CAMERA AND OPTICAL CHARACTER Professional high-resolution studio photography with natural proportions and refined photographic detail.
Use an 85mm portrait-lens perspective for the full-body views, with accurate anatomy and clear clothing detail.
For the facial close-up, use the photographic character of a Schneider Kreuznach 110mm LS f/5.6 medium-format portrait lens, with natural microcontrast, detailed skin rendering, and smooth tonal transitions.

STUDIO LIGHTING
Soft, controlled professional studio lighting inspired by a defocused Broncolor Para 133.
Use a large, slightly directional key light balanced with a gentle fill light, revealing natural facial contours and fine skin texture without creating harsh shadows.
Light should interact naturally with the skin's uneven surface, creating subtle highlights on pores, fine facial hair, and natural skin oils.
Keep eye catchlights realistic, soft, and consistent.
Maintain balanced exposure and consistent lighting across all five panels.

NEUTRAL GRAY STUDIO BACKGROUND
Use a clean, seamless, neutral medium-gray photography studio cyclorama with a target background color of #808080 (RGB 128, 128, 128) across the entire character reference sheet.
The gray must be strictly achromatic, with no warm, cool, blue, green, or brown color casts.
Maintain consistent background color, brightness, and tonal appearance across all five panels, including the facial close-up.
The gray studio floor and backdrop should blend naturally, with no visible corners, horizon lines, environmental objects, background texture, gradients, or vignetting.
Allow only soft, subtle grounding shadows beneath the shoes.
Keep the background exposure independent of the subject lighting to preserve the specified neutral gray appearance.

PANEL DIVIDERS AND LABELS
Separate the five panels with thin, subtle light-gray vertical lines (#B0B0B0).
Place small, centered, uppercase black labels beneath each panel:

FRONT
SIDE
THREE QUARTER
BACK
CLOSE-UP

Use clean, minimalist sans-serif typography.
The full-body labels appear below the shoes. The CLOSE-UP label appears in a narrow neutral gray strip (#808080) beneath the portrait, matching the background color of the entire character reference sheet.
No additional text, headers, decorative borders, or watermarks.

FINAL RESULT
A cohesive, ultra-photorealistic five-view character reference sheet featuring the same recognizable person, consistent outfit details, authentic human skin, natural photographic imperfections, and professional studio lighting against a seamless, uniform neutral gray background (#808080).

The skin should appear naturally imperfect and alive, never waxy, airbrushed, overly polished, or artificially textured.

Ratio 16:9`;

export const groupScenePrompt = `Cinematic 10-second live-action sequence, 16:9, 35mm anamorphic look, warm golden-hour backlight, shallow depth of field, fine film grain, steady naturalistic camera.

Setting: overgrown ruins of an ancient Roman temple on a coastal cliff — broken marble columns, a crumbling archway, ivy and thin bioluminescent vines over the stone, dry grass and wildflowers, hazy low sun, warm amber light with soft teal shadows, dust and embers drifting in the air.

The four characters walk side by side in one straight line, shoulder to shoulder, directly toward the camera, front-facing for the whole clip. No cuts, no close-ups: all four stay visible in frame the entire time.

Left to right in the line: @Image 1, @Image2, @Image3, @Image4.

@Image 1 woman: long wavy brown hair, light brown eyes, sleeveless high-neck pleated top with brown-and-beige tie-dye pattern and a small dried-flower bouquet pinned on the left side, wide-leg dark brown trousers, brown leather belt, brown pointed-toe heels.

Walk: slow elegant model glide, spine straight, chin slightly lifted, hips leading, dried flowers swaying with each step.

@Image2 transformed man: short messy dark brown hair, light stubble, the viewer-right half of his face pale grey-blue with bark-like veined texture, pointed ear, glowing pale blue eye, dark charcoal biomechanical skin-tight suit with raised vine patterns and a jagged asymmetric neckline, dark textured boots.

Walk: heavy and predatory, shoulders rolling forward, head slightly low, glowing eye fixed on the lens, one hand flexing open and closed.

@Image3 gladiator: tanned skin, dark curly cropped hair, full beard and moustache, light green eyes, thin scar through his right eyebrow, dark brown leather cuirass with bronze buckles, lion-head pauldron on his shoulder, tattered deep-crimson tunic, studded leather strips at the waist, leather bracers, brown leather caligae.

Walk: broad chest-forward military march, wide arm swing, leather creaking, waist strips slapping his thighs.

@Image4 punk: messy light hair, blue eyes, stubble, small cross tattoo under his left eye, white tank top with black skull graphic, distressed black cargo pants with silver chains, black combat boots, tattooed arms, silver chain necklace and small silver hoop earring.

Walk: loose street swagger, weight shifting from side to side, slight knee bounce, chain jingling, faint confident smirk.

Camera, one continuous take:

0:00–0:04 — wide front shot at eye height, camera retreating at their walking pace, all four framed head to toe in the ruined courtyard, sun flaring between the columns, dust and embers drifting past the lens.

0:04–0:08 — the retreat slows and the camera eases into a steady medium shot (waist up), still perfectly front-on and level, all four faces and torsos in frame side by side, backlight rimming hair, shoulders and armour, they keep walking toward the lens in a shared rhythm while each keeps their own gait.

0:08–0:10 — the camera holds that medium framing, drifting slightly closer, letting the walk breathe; the four keep advancing in step, calm and resolved expressions, embers crossing the frame. Straight-on front views only, faces always visible, horizon level, camera at eye height.

Exact faces, hairstyles and outfits as in the reference sheets: ignore their white studio background, the multiple panels and the FRONT / SIDE / THREE QUARTER / BACK / CLOSE-UP text labels. Natural skin texture, cohesive cinematic color grade.

Ambient audio only: wind, footsteps on stone, distant fire crackle, low orchestral tension, no dialogue. No on-screen text, no captions, no watermark.`;
