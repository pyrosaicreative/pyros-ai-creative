
/* =========================================
   PYROS AI CREATIVE
   EXPRESS CHARACTER CONSISTENCY WORKFLOW
   ========================================= */

export const imagePath = '/images/articles/character-consistency/express-workflow';

export const flowUrl = 'https://labs.google/fx/tools/flow';

export const tutorialUrl =
  '/tutorials/character-consistency-express-image-workflow';

export const cinematicUrl =
  '/articles/character-consistency/cinematic-workflow';

/* =========================================
   CHARACTER REFERENCE SHEET PROMPT
   ========================================= */

export const referenceSheetPrompt = `Use the attached @image1 as the sole source of character identity and design.

Create a professional AAA game and feature film production character turnaround sheet of this exact character.

Preserve the character with maximum fidelity, including facial identity, age, ethnicity or species, body proportions, hairstyle, facial hair, clothing, armor, accessories, weapons, materials, colors, textures, patterns, construction details, and every distinctive design element visible in the reference image.

Do not redesign, reinterpret, beautify, simplify, modernize, or alter the character in any way.

If any area is partially hidden or not visible, reconstruct it conservatively using only the established visual language of the existing design. Never invent new stylistic elements, accessories, patterns, or materials.

Arrange the output as a perfectly aligned 4×2 grid with consistent spacing between panels.

Top row — Full Body Orthographic Turnaround:

• Front View
• Left Profile
• Right Profile
• Back View

Show the complete body from head to feet in all four top-row panels.

The character must remain in a perfectly neutral A-pose with arms slightly separated from the torso, relaxed fingers, feet shoulder-width apart, and identical body proportions in every panel.

Use true orthographic production views with no perspective distortion and identical scale across all four views.

Bottom row — Head Reference:

• Front Close-up
• Left Profile Close-up
• Right Profile Close-up
• Back of Head Close-up

Maintain identical facial proportions, hairstyle, ears, beard, makeup, scars, wrinkles, jewelry, helmets, crowns, hair ornaments, and every visible facial feature across every head view.

In all four head close-ups, preserve the skin tone and undertones shown in the reference. Render visible skin with true-to-life color and crisp, natural texture, including fine pores and subtle tonal variation where visible.

All clothing, armor, fabrics, leather, metals, embroidery, seams, straps, belts, pouches, boots, gloves, capes, fur, weapons, and accessories must remain identical in construction, placement, scale, materials, and colors across every view. Items attached to the body must remain attached in exactly the same position.

Use a seamless studio background with a solid neutral gray color (sRGB HEX #B0B0B0). Keep the same flat, uniform gray across all eight panels, including the floor beneath the character. Do not introduce gradients, vignetting, visible corners, floor transitions, textures, or environmental elements.

Illuminate the character using a balanced three-point soft studio lighting setup with large diffused softboxes, producing soft natural shadows, neutral color reproduction, and clearly visible materials without dramatic contrast.

Render the sheet using a true production-reference presentation with crisp edges, perfectly centered composition, consistent scale, realistic anatomy, photorealistic materials, and exceptional geometric consistency.

Do not include action poses, perspective shots, cinematic framing, environmental elements, props, labels, text, logos, watermarks, borders, or cropping.

Every panel must depict the exact same character. The finished sheet should read as one unified production turnaround created for a professional game or VFX studio rather than eight independently generated images.`;

/* =========================================
   PROFESSIONAL PROFILE PICTURE PROMPT
   ========================================= */

export const profilePicturePrompt = `Use the attached Express Character Reference Sheet as the identity reference.

Preserve the character's facial features, hairstyle, eye color, skin tone, facial proportions, and overall appearance exactly as shown in the reference sheet.

The character is wearing [OUTFIT] or [the same outfit shown in the reference sheet].

BACKGROUND: [Example: Central Park]

Close-up portrait.
Framed from the upper chest to the top of the head.
Body angled approximately 30°–45° toward the camera.
Head slightly turned toward the camera.
Looking slightly away from the lens.
Natural relaxed expression.
Soft genuine smile.
Relaxed shoulders.
Golden hour natural lighting.
85mm portrait lens.
Shallow depth of field.
Soft cinematic bokeh.
Photorealistic.
Editorial lifestyle photography.
Natural skin texture.
Natural colors.
No heavy retouching.
No beauty filters.
High-end commercial photography.
Portrait composition.`;

/* =========================================
   EXPRESS IMAGE PROMPT TEMPLATE
   ========================================= */

export const expressImagePrompt = `Using the attached character reference sheet, generate a photorealistic image while preserving the character's identity exactly.

Character from the attached reference sheet

ACTION
[Describe what the character is doing.]

LOCATION
[Describe the environment or setting.]

COMPOSITION (choose an option)
Close-up, Extreme Close-up, Headshot, Portrait, Medium Shot, Medium Close-up, Medium Full Shot, Full Body Shot, Wide Shot, Extreme Wide Shot, Over-the-Shoulder Shot, Low Angle Shot, High Angle Shot, Eye-Level Shot, Dutch Angle, Top-Down View, Bird's-Eye View, Worm's-Eye View, Side Profile, Three-Quarter View, Front View, Back View, Dynamic Action Shot, Cinematic Frame.

CAMERA (choose an option)
Sony A7R V, Canon EOS R5, Nikon Z8, Fujifilm GFX100 II, Leica M11, Hasselblad X2D, RED V-Raptor, ARRI Alexa Mini LF, 24mm lens, 35mm lens, 50mm lens, 85mm portrait lens, 135mm telephoto, Macro lens, Wide-angle lens, Anamorphic lens, f/1.2, f/1.4, f/1.8, f/2.8, f/4.

LIGHTING (choose an option)
Natural daylight, Golden Hour, Blue Hour, Overcast Soft Light, Window Light, Soft Studio Lighting, Three-Point Lighting, Rembrandt Lighting, Butterfly Lighting, Split Lighting, Rim Lighting, Backlighting, Volumetric Lighting, Cinematic Lighting, Neon Lighting, Moody Low-Key Lighting, Bright High-Key Lighting, Soft Diffused Lighting, Dramatic Chiaroscuro.

EXPRESSION & BODY LANGUAGE
[Describe facial expression, pose and body language.]

HAIRSTYLE
Keep exactly as shown in the reference sheet.

OR

[Describe the hairstyle.]

WARDROBE
Keep exactly the outfit shown in the reference sheet.

OR

[Describe clothing, accessories and footwear.]

DEPTH OF FIELD (choose an option)
Very Shallow Depth of Field, Shallow Depth of Field, Moderate Depth of Field, Deep Focus, Everything in Sharp Focus, Cinematic Background Blur, Strong Bokeh, Soft Bokeh, Subject Isolation.

COLOR GRADING (choose an option)
Kodak Portra 400, Kodak Gold 200, Kodak Vision3, Fujifilm Pro 400H, Fujifilm Velvia, Cinematic Teal & Orange, Warm Natural Tones, Cool Desaturated Look, Moody Film Look, Neutral Editorial, High Contrast Black & White.

QUALITY
Ultra photorealistic, editorial photography, premium commercial quality, natural skin texture, realistic lighting, realistic hair strands, sharp eyes, physically accurate materials, high detail, professional color grading.

PRESERVE
Maintain facial identity, facial proportions, hairstyle, body proportions, skin tone, eye color, distinctive facial features, age appearance and overall appearance exactly as shown in the reference sheet.

Do not alter the character's identity.`;

/* =========================================
   EXAMPLE — LIFESTYLE CAFÉ SCENE
   ========================================= */

export const cafeScenePrompt = `Using the attached character reference sheet, generate a photorealistic image while preserving the character's identity exactly.

Character from the attached reference sheet is sitting by the window of a cozy café, reading a book while holding a cup of coffee.

LOCATION
A warm and inviting café in SoHo, New York. Large side window overlooking the street, wooden table, soft natural décor, subtle background activity, cozy atmosphere.

COMPOSITION
Medium Shot

CAMERA
Sony A7R V, 85mm portrait lens, f/1.8

LIGHTING
Window Light, Natural Daylight

EXPRESSION & BODY LANGUAGE
Relaxed natural posture. Sitting comfortably by the window with shoulders relaxed. Looking down at the book or out the window, never looking at the camera. Soft peaceful expression with a subtle genuine smile.

HAIRSTYLE
Keep exactly as shown in the reference sheet.

WARDROBE
Keep exactly the outfit shown in the reference sheet.

DEPTH OF FIELD (choose an option)
Very Shallow Depth of Field, Shallow Depth of Field, Moderate Depth of Field, Deep Focus, Everything in Sharp Focus, Cinematic Background Blur, Strong Bokeh, Soft Bokeh, Subject Isolation.

COLOR GRADING (choose an option)
Kodak Portra 400, Kodak Gold 200, Kodak Vision3, Fujifilm Pro 400H, Fujifilm Velvia, Cinematic Teal & Orange, Warm Natural Tones, Cool Desaturated Look, Moody Film Look, Neutral Editorial, High Contrast Black & White.

QUALITY
Ultra photorealistic, editorial photography, premium commercial quality, natural skin texture, realistic lighting, realistic hair strands, sharp eyes, physically accurate materials, high detail, professional color grading.

PRESERVE
Maintain facial identity, facial proportions, hairstyle, body proportions, skin tone, eye color, distinctive facial features, age appearance and overall appearance exactly as shown in the reference sheet.

Do not alter the character's identity.`;

/* =========================================
   PYROS EXPRESS IMAGE PROMPT BUILDER
   ========================================= */

export const promptBuilder = `Use the PYROS Express Image Prompt Template to create a complete image-generation prompt based on the photo idea I provide.

I will send you the idea in my next message.

Only write the image-generation prompt. Never generate or create an image.

Reply only: “OK” and wait for my idea.

PYROS Express Image Prompt Template

${expressImagePrompt}`;

/* =========================================
   PROMPT BUILDER — SANTORINI EXAMPLE
   ========================================= */

export const santoriniExamplePrompt = `Rewrite the following idea using the PYROS Express Image Prompt Template provided above. Do not generate or create an image. Only write the final image-generation prompt.

Idea / Action:
She is walking through a lively seaside street while holding a small camera. She stops to look at a colorful storefront and smiles naturally.

Location:
A charming street in Santorini, Greece, with whitewashed buildings, blue details, bougainvillea, and the Aegean Sea visible in the distance.

Wardrobe:
A lightweight white linen dress, flat leather sandals, a woven shoulder bag, delicate gold jewelry, and sunglasses.`;
