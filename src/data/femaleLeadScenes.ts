export const femaleLeadImagePath = '/images/articles/character-consistency/cinematic-workflow/female-lead';

export const femaleLeadScenes = [
  {
    id: 'railway-station',
    title: 'Railway Station',
    description:
      'Compare how different reference sheet designs and AI video models influence facial realism, character identity and visual consistency.',
    imageModel: 'GPT Image 2.6',
    duration: 8,
    examples: [
      {
        model: 'Omni 1.2 Flash',
        reference: 'Standard Reference Sheet',
        image: 'railway-standard.jpg',
        embedUrl: '',
      },
      {
        model: 'Omni 1.2 Flash',
        reference: 'Modified Reference Sheet',
        image: 'railway-modified.jpg',
        embedUrl: '',
      },
      {
        model: 'Seedance 2.5',
        reference: 'Modified Reference Sheet',
        image: 'railway-modified.jpg',
        embedUrl: '',
      },
    ],
    prompt: `Cinematic photoreal live-action, 16:9, 8 seconds, two shots separated by a hard cut.

The woman in @Image 1 is the character and wardrobe reference: young woman, light-brown skin, hazel eyes, long voluminous wavy auburn-brown hair parted slightly to the side, small mole on her left cheek near her mouth, natural makeup with soft pink lips, delicate gold necklace with a small white flower-shaped pendant.

Exact outfit from @Image 1: ankle-length camel/tan wool coat with wide notched lapels and single-button waist closure, cream button-down blouse tucked in, high-waisted wide-leg dark chocolate-brown trousers, dark brown leather belt with gold square buckle, small structured dark brown top-handle leather handbag, pointed-toe dark brown stiletto pumps. Ignore the white studio background and the reference-sheet layout; place her in the location below.

Location: interior of an old European railway station — high vaulted hall, tall stained-glass arched windows, warm amber sunbeams cutting diagonally through drifting dust, worn stone platform, wrought-iron columns and lamps, faint steam.

Mood: solitude, waiting, melancholy. Warm amber and dusty teal palette, 35mm film look, shallow depth of field.

SHOT 1 (0-4s), full body: she stands completely still at the center of the platform, handbag in her left hand, only subtle motion — a slow breath, a faint sway of the coat hem. Blurred commuters walk past in the background without approaching her. Camera slowly dollies forward toward her at chest height.

SHOT 2 (4-8s), medium close-up: she looks off-frame toward a train pulling out, its silver body sliding through the window light; her eyes follow it, then her gaze drops slightly downward as she presses her lips together and holds back emotion, a few strands of hair moving.

Camera very slow push-in, soft rack focus from the passing train to her face.

Ambient audio only: echoing footsteps, low train rumble, muffled distant announcement. No dialogue, no on-screen text, no subtitles.`,
  },

  {
    id: 'rainy-window',
    title: 'Rainy Window',
    description:
      'An intimate emotional sequence exploring facial micro-expressions, natural skin texture and extreme close-up details.',
    imageModel: 'GPT Image 2.6',
    duration: 8,
    examples: [
      {
        model: 'Omni 1.2 Flash',
        reference: 'Cinematic Reference Sheet',
        image: 'rainy-window.jpg',
        embedUrl: '',
      },
    ],
    prompt: `@Image 1 is the identity reference for the woman: chestnut-brown hair in a loose messy bun with strands framing her face, brown-hazel eyes, light complexion, a small mole on her left cheek near the mouth, an oversized cream ribbed knit crewneck sweater with dropped shoulders, and wide-leg taupe trousers. Use only her face, hair and wardrobe; ignore the white studio background, the grey panel dividers and the multi-panel layout.

Setting: a quiet apartment living room on a rainy late afternoon at golden hour. A large window fills the left side of the frame, rain running down the glass in slow beads and wavering trails, the city outside a soft grey blur. Warm low golden light from a lamp inside the room meets the cool grey daylight of the rain.

Shot 1, 0:00 to 0:04, medium shot: 50mm at seated eye level inside the room, three-quarter from just behind her left shoulder so the rain-streaked window dominates the left of frame. She sits on a low chair beside the window, knees together, hands resting still on her lap, head turned toward the glass, her face nearly in profile toward camera. She gazes out at the rain, blinks slowly once, her chest rising with one quiet breath, a faint wistful half-smile fading from her mouth. The camera pushes in very slowly, almost imperceptibly. Hard cut at 0:04.

Shot 2, 0:04 to 0:08, extreme close-up: 100mm macro, her left eye filling the frame, eyelashes damp and dark, the wet surface of the eye glossy, the blurred window and drifting rain trails reflected inside the brown-hazel iris, warm golden light along her cheekbone and a single strand of hair across her temple. A tear swells along the lower lash line, gathers into a bead, breaks away and slides slowly down her cheek, catching the light. She blinks once, slowly, and the wet line on her skin continues downward. Slight handheld micro-drift.

Look: photorealistic live-action, cinematic 35mm film grain, shallow depth of field, soft anamorphic falloff, warm golden key against cool rainy daylight, muted nostalgic grade, natural skin texture with visible pores and fine hairs, no beauty retouching.

Audio: rain drumming softly on the glass, low muffled room tone, distant rain outside, one soft exhale. No dialogue, no music.

Continuity: the same woman, the same cream sweater, the same window and light in both shots; the cut moves from her watching the rain to the tear already forming in that same moment.`,
  },

  {
    id: 'ocean-cliff',
    title: 'Ocean Cliff',
    description:
      'A continuous cinematic close-up exploring natural emotional transitions, facial realism and golden-hour lighting.',
    imageModel: 'GPT Image 2.6',
    duration: 6,
    examples: [
      {
        model: 'Omni 1.2 Flash',
        reference: 'Cinematic Reference Sheet',
        image: 'ocean-cliff.jpg',
        embedUrl: '',
      },
    ],
    prompt: `Cinematic close-up, 6 seconds, single continuous shot, photoreal live-action film look, 16:9.

SUBJECT: the same woman as in @Image 1 — long wavy brown hair, light brown eyes, natural warm skin with visible pores and fine texture, minimal natural makeup. She wears the same sleeveless high-neck top with pleated brown-and-beige tie-dye texture and the small dried-flower corsage pinned on the left side of the chest. Ignore the multi-angle layout and the printed labels of the reference image; render only a single live-action frame of this woman.

LOCATION: a rocky cliff above the sea at sunset, the ocean horizon far behind her, out of focus. Ocean wind pushing strands of hair across her cheek.

SHOT: tight close-up on her face and shoulders, 85mm lens, shallow depth of field, she is framed three-quarter with the glowing horizon out of frame to her left, so her gaze is directed off-camera.

ACTION and EMOTION, in order: she looks away toward the off-screen horizon, eyes wet and glassy with unshed tears catching the low sun; her lips tremble very slightly, then she takes one slow deep breath — chest and shoulders rising, eyes closing halfway for a moment — and as she exhales a barely perceptible smile begins to form at the corners of her mouth; her jaw softens, she turns her face a few degrees toward the light, blinking once. Acceptance and quiet hope. No speaking, no lip-sync, mouth closed except for the faint smile.

LIGHT: low golden-hour sun raking from camera left, warm amber rim light on her hair and cheekbone, soft sky-blue fill on the shadow side, skin highlights slightly blown near the sun edge, sun flare haze drifting across the lens.

CAMERA: slow subtle push-in with delicate handheld micro-drift, no cuts, no zoom snaps, gentle focus breathing; ends slightly closer on her wet eyes and the emerging smile.

STYLE: cinematic film still in motion, natural color science, warm highlights, soft contrast, fine 35mm grain, no stylization, no slow motion.

AUDIO: natural diegetic ambience only — waves breaking on rocks below, steady ocean wind, one distant gull. No dialogue, no voice, no music, no narration. No text, no captions, no watermarks, no extra people.`,
  },

  {
    id: 'art-gallery',
    title: 'Art Gallery',
    description:
      'Explore natural body movement, wardrobe consistency and facial identity across different camera framings.',
    imageModel: '',
    duration: 8,
    examples: [
      {
        model: 'Omni 1.2 Flash',
        reference: 'Cinematic Reference Sheet',
        image: 'art-gallery.jpg',
        embedUrl: '',
      },
    ],
    prompt: `Create an 8-second photorealistic cinematic sequence, 16:9, 1080p, natural real-time movement.

CHARACTER REFERENCE

Use only @image1, the character reference sheet. Use its facial close-up to preserve facial identity, eyes, skin texture, and distinctive features. Use its front full-body view to preserve the exact outfit, accessories, proportions, and hairstyle. Maintain the same character consistently across both shots. Do not reproduce the reference sheet layout.

ENVIRONMENT

An elegant, quiet contemporary art gallery with dark charcoal walls, a black ceiling, small warm ceiling spotlights, and a polished dark floor reflecting the lights. Large framed abstract paintings in ivory, gray, and muted earth tones line both walls. Thin black barrier posts stand near the artworks. A large pale abstract painting with small ochre and blue accents hangs on the wall at screen right. No other visitors.

[00:00–00:03]

Begin with an eye-level wide full-body shot looking down the gallery. The woman walks slowly toward the camera from the middle distance, with relaxed arms and a natural, subtle arm swing. Her hair and clothing move gently with her steps. She looks toward the paintings on screen right with quiet curiosity.

The camera smoothly tracks backward and slightly sideways, allowing her to grow gradually larger in frame while revealing the large painting on the right wall.

[00:03–00:04.50]

She slows down beside the large painting at screen right and comes to a natural stop. She turns her head toward it, keeping her shoulders relaxed and her hands down. The camera gently reframes into a medium shot, placing her on the left and the painting on the right.

[00:04.50–00:06]

Hold the medium shot as she silently studies the painting. Her expression is calm and thoughtful. Subtle breathing and tiny eye movements convey attention. She does not touch the artwork or look at the camera. The camera settles into a nearly static composition.

[00:06–00:08]

Hard cut to an eye-level three-quarter close-up of the same woman, framed from the upper chest upward. Preserve her screen-right eyeline toward the painting, now offscreen. The gallery and ceiling lights become softly blurred behind her.

Her thoughtful expression gradually softens into a very slight, natural closed-mouth smile. No teeth. Minimal head movement, realistic skin texture, and subtle facial motion. Hold the close-up until the end.

VISUAL CONTINUITY

Warm, soft gallery lighting on her face, subdued colors, realistic shadows, and natural floor reflections. Moderate depth of field in the walking shot; shallow depth of field in the final close-up. Preserve facial identity and every outfit detail across the cut.

No dialogue, exaggerated expressions, additional cuts, transitions, slow motion, text, or watermarks.`,
  },
];
