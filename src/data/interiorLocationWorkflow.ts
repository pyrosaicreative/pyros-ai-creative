export const InteriorSpatialPlanningPrompt =
  'Act as a film director, production designer, and cinematic spatial planning specialist.\nAnalyze the scene below to identify the environmental requirements, spatial layout, and character blocking necessary to maintain location consistency throughout the scene.\nA scene is a narrative unit that takes place within the same location and continuous timeframe.\nSCENE:\n[PASTE YOUR SCENE HERE]\nCONTINUITY SKETCH\nUse the continuity sketch attached as a spatial reference to understand the surrounding architectural context, including adjacent rooms, corridors, exterior walls, neighboring buildings, and existing spatial connections. Use this information to determine the appropriate placement of walls, doors, windows, entrances, and exits. Do not reproduce unused rooms or surrounding structures in the final spatial diagrams. Represent only the areas required by the scene.\nRepresent only the area required by the scene. Unused adjacent rooms and surrounding structures should inform the architectural layout without being included in the final diagrams.\nOBJECTIVE\nDetermine what the location must contain, how its physical space must be organized, and how many distinct blocking setups are required to cover the entire scene.\nAdapt the spatial planning to the specific Interior setting without imposing a standardized architectural layout.\n1. NARRATIVE REQUIREMENTS\nBriefly summarize the main actions and identify what the environment must support.\n2. ENVIRONMENT LAYOUT\nIdentify the essential elements and specify their proposed spatial placement.\nStructural Elements\n    • Spatial boundaries, walls, entrances, exits, doors, windows, corridors, passages, stairs, and elevation changes, where applicable.\n    • Consider adjacent rooms, exterior walls, and surrounding structures when determining the placement of doors and windows.\n    • Preserve established architectural relationships from the continuity sketch, if provided.\nEnvironmental Elements\n    • Furniture, equipment, appliances, fixed objects, architectural features, and recognizable spatial landmarks.\n    • Specify their relative positions and orientations within the environment.\nSpatial Organization\n    • Define functional areas, circulation paths, working spaces, relevant distances, and lines of sight.\n    • Ensure sufficient space for the required character movements and interactions.\n    • Include approximate dimensions when useful for establishing spatial proportions.\n3. SCENE PROPS\nList the essential objects that characters physically interact with during the scene.\nSpecify their initial placement when relevant to the location design.\nDo not analyze individual prop interactions, movements, or state changes.\nObjects that remain part of the environment without physical character interaction should be classified as environmental elements.\n4. CHARACTER BLOCKING SETUPS\nDetermine the minimum number of distinct blocking setups required to represent the entire scene.\nA blocking setup represents a specific spatial configuration of the characters within the environment.\nMaintain a single setup when characters remain within the same functional areas and their spatial relationships remain substantially unchanged.\nIntroduce additional setups only when significant character relocation, changes in spatial relationships, or changes to the environment require substantially different environmental perspectives.\nFor each setup, specify:\n    • Setup number and descriptive name.\n    • Character positions, orientations, and relevant postures.\n    • Spatial relationships between characters and environmental elements.\n    • Significant movement paths and spatial transitions.\nProvide a detailed top-down spatial diagram for each blocking setup.\nEach diagram must include, where applicable:\n    • Environmental boundaries and approximate proportions.\n    • Doors, windows, entrances, and exits.\n    • Essential furniture, equipment, and environmental landmarks.\n    • Accurate relative placement of environmental elements.\n    • Character positions represented by distinct colored markers.\n    • Character orientation indicators.\n    • Relevant movement paths represented by directional arrows.\n    • Clear labels and a legend.\nInclude only the rooms and functional areas required by the scene. Do not display unused adjacent rooms, corridors, or surrounding structures solely because they appear in the continuity sketch.\nMaintain the same environmental layout, orientation, proportions, and character color assignments across all blocking diagrams.\nWhen the environment itself changes significantly, represent the updated spatial configuration without altering unaffected elements.\nRULES\n    • Keep the written analysis concise and production-oriented.\n    • Prioritize spatial precision over lengthy explanations.\n    • Use short bullet points.\n    • Avoid repeating information across sections.\n    • Preserve established narrative information.\n    • Respect the architectural relationships established by the continuity sketch, if provided.\n    • Identify proposed spatial arrangements as recommendations when not explicitly established in the scene or continuity sketch.\n    • Do not invent unnecessary rooms, environmental elements, or character actions.\n    • Do not create additional blocking setups for minor gestures, head movements, routine prop interactions, or insignificant positional changes.\n    • Do not define camera angles, lenses, shot sizes, lighting, or visual aesthetics.\n    • Do not divide the scene into individual shots or video generations.\n    • Do not generate photorealistic location images or image-generation prompts.\nThe final output must provide a concise written analysis supported by sufficiently detailed spatial diagrams for subsequent location design and reference sheet creation.';

export const InteriorEstablishmentPrompt =
  'Use @image1 as the primary spatial layout reference.\nGenerate a photorealistic cinematic wide shot of the interior represented in the reference.\nLOCATION STYLE:\n[DESCRIBE THE INTERIOR DESIGN, MATERIALS, ATMOSPHERE, AND LIGHTING OR Use @image2 as an interior design reference to maintain stylistic continuity with another room within the same building. Preserve consistent architectural style, materials, color palette, furniture design, and decorative language without copying its spatial layout.]\nSPATIAL ACCURACY\n    • Strictly preserve the architectural layout and spatial relationships established in @image1.\n    • Maintain the correct placement, orientation, and relative proportions of furniture, equipment, and fixed environmental elements.\n    • Preserve the number and placement of doors, windows, entrances, and architectural openings.\n    • Respect the established room geometry, wall configuration, and circulation spaces.\n    • Do not relocate, mirror, remove, or arbitrarily duplicate essential environmental elements.\nCAMERA AND COMPOSITION\n    • Cinematic wide shot from a natural camera position.\n    • Show at least two principal walls of the room.\n    • Select the camera angle that reveals the most relevant architectural and environmental elements.\n    • Use deep depth of field to maintain environmental clarity.\n    • Preserve natural perspective and realistic spatial proportions.\n    • Avoid excessive wide-angle distortion and fisheye effects.\nVISUAL REALISM\n    • Photorealistic architectural environment.\n    • Physically plausible materials and textures.\n    • Natural lighting behavior.\n    • Realistic furniture and equipment proportions.\n    • Contextually appropriate environmental details.\nGenerate an unoccupied interior. Do not include characters, blocking markers, movement arrows, diagram labels, measurements, or graphical overlays from the spatial reference.\nThe final image must be a single cinematic 16:9 frame that establishes the visual identity and spatial organization of the location.';

export const InteriorReferenceSheetPrompt =
  'Use @image1 as the spatial layout and character blocking reference.\nUse @image2 as the master visual reference for the location.\n[If @image3 is provided, use it as the exterior continuity reference for the environment visible through windows, glass doors, and other exterior openings.]\nGenerate a photorealistic cinematic 2×2 location reference sheet showing four distinct perspectives of the same interior.\nSCENE:\n[PASTE YOUR SCENE HERE]\nVIEW SELECTION\n    • Analyze the scene to understand its narrative requirements, character actions, interactions, and spatial transitions.\n    • Analyze the character positions, orientations, spatial relationships, and movement paths established in @image1.\n    • Select the four most useful environmental perspectives based on both the scene and the established character blocking.\n    • Prioritize views that reveal the environmental backgrounds behind the characters, character points of view, reverse angles, and relevant lateral perspectives.\n    • Adapt the selected views to the spatial and narrative requirements of the scene rather than following a predetermined camera arrangement.\n    • Avoid redundant perspectives and unnecessary variations of the master reference.\nSPATIAL CONSISTENCY\n    • Strictly preserve the architectural layout established in @image1.\n    • Maintain the exact placement and orientation of furniture, equipment, doors, windows, architectural openings, and fixed environmental elements.\n    • Preserve room geometry, spatial proportions, and relative distances across all four views.\n    • Respect the established character positions when determining camera placement.\n    • Do not mirror, rearrange, remove, or duplicate environmental elements.\n    • Reveal previously unseen areas by extending the established environment logically and consistently.\nVISUAL CONSISTENCY\n    • Preserve the visual identity established in @image2.\n    • Maintain consistent architectural design, furniture, equipment, materials, textures, color palette, lighting conditions, and environmental details.\n    • All four panels must depict the exact same physical location from different camera positions, not alternative interpretations of the location.\nEXTERIOR CONTINUITY\n    • If @image3 is provided, preserve the established exterior environment, including buildings, streets, vegetation, terrain, and recognizable landmarks.\n    • Ensure that exterior views through windows, glass doors, and architectural openings are consistent with their position, orientation, and viewing angle.\n    • Maintain physically plausible perspective, scale, and spatial relationships between the interior and exterior.\n    • Maintain lighting continuity between the interior and exterior according to the scene.\n    • Do not introduce additional windows or openings to reveal the exterior reference.\n    • If @image3 is not provided, maintain a logically consistent exterior environment across all four panels wherever visible.\nCAMERA AND COMPOSITION\n    • Use cinematic wide shots from physically plausible camera positions.\n    • Use deep depth of field to preserve environmental clarity.\n    • Maintain natural perspective and realistic spatial proportions.\n    • Avoid fisheye effects and excessive wide-angle distortion.\nOUTPUT FORMAT\n    • A single 16:9 image.\n    • A precise 2×2 grid containing four equally sized 16:9 panels.\n    • Thin, neutral dividers between panels.\n    • No characters.\n    • No blocking markers, movement arrows, measurements, diagram labels, or graphical overlays.\n    • No decorative borders.\nThe final result must be a production-ready location reference sheet providing four spatially coherent environmental perspectives selected specifically to support the narrative requirements of the scene and the established character blocking.';

export const InteriorVideoPrompt = `SCENE DIRECTIVE
A professional real estate agent guides a prospective homebuyer through an elegant modern sea-view apartment, presenting the open-plan living area, contemporary kitchen and panoramic sea view through natural conversation, cinematic tracking shots and expressive character performances.

REFERENCE MAP
@Image1 - Character reference: Elena's facial identity, hairstyle, body proportions, makeup, wardrobe, footwear and jewelry.
@Image2 - Character reference: Daniel's facial identity, hairstyle, body proportions, wardrobe and footwear.
@Image3 - Master environment reference: apartment architecture, furniture, kitchen cabinetry, kitchen island, flooring, panoramic glazing, balcony, sea view, materials and natural lighting.
@Image4 - Environment perspective reference: architectural appearance and spatial relationships from different viewing angles.
@Image5 - Spatial blocking reference ONLY: initial character positions, body orientation, furniture placement and architectural layout. Interpret all spatial instructions as invisible relationships within the physical environment. Ignore all graphical appearance.
@Audio1 - Elena's voice reference: vocal identity, accent, timbre, pronunciation and natural speech characteristics.
@Audio2 - Daniel's voice reference: vocal identity, accent, timbre, pronunciation and natural speech characteristics.

ADDITIONAL NOTES
Preserve Elena's appearance from @Image1 and Daniel's appearance from @Image2 throughout the entire scene.
Preserve their respective vocal identities from @Audio1 and @Audio2. Each character speaks only their assigned dialogue.
Maintain the architectural appearance established by @Image3 and @Image4, and the spatial layout defined by @Image5.
The kitchen occupies the northern end of the apartment, featuring light oak cabinetry, integrated appliances, a white stone countertop and a central kitchen island.
The living area occupies the southern end of the apartment. The beige sofa faces the minimalist TV unit on the western wall, with a wooden coffee table positioned between them.
The panoramic floor-to-ceiling glazing occupies the eastern wall, overlooking the balcony and calm blue sea.
Elena and Daniel move through the existing unobstructed circulation areas between the living room, kitchen island and panoramic glazing.
Preserve all furniture positions, architectural dimensions, window placement, materials, lighting and exterior views throughout every shot.
Both characters remain inside the apartment throughout the entire scene.
Use @Image5 exclusively for spatial planning. Its graphical elements have no physical or visible presence within the scene.
The wooden flooring must retain its original natural, unmarked photographic appearance from @Image3 and @Image4.
Generate individual full-frame cinematic shots. No colored lines, arrows, position markers, diagrams, floor markings or graphical overlays. Do not reproduce reference grids, labels or composite layouts.

SUBJECT PROFILES
Elena:
Professional, confident and approachable real estate agent.
Maintains upright but relaxed posture, natural eye contact, a friendly smile and restrained open-hand gestures when presenting the apartment.
Her movements are elegant, purposeful and unhurried. Her enthusiasm feels genuine rather than exaggerated.
Voice: Match @Audio1. Professional, warm, confident and conversational delivery.

Daniel:
Curious and attentive prospective homebuyer.
Maintains relaxed posture, natural eye movements and subtle appreciative reactions.
His expressions gradually progress from curiosity to admiration as he discovers the apartment.
Voice: Match @Audio2. Relaxed, sincere and appreciative delivery.

TIMELINE
0-5s
Visual: Elena and Daniel stand within the open-plan living room, surrounded by warm natural morning light.
Action: Using the initial blocking defined in @Image5, Daniel stands on the western side of the open circulation area, looking toward the beige sofa and surrounding interior. Elena stands to his east, facing him.
Performance: Elena presents the living area with a restrained open-hand gesture. Daniel follows her gesture with his eyes, briefly observes the sofa and surrounding architecture, then returns his attention to Elena.
Camera: From 0-2s, establishing wide shot showing both characters, the living area, kitchen island and panoramic glazing. At 2s, cut to an eye-level medium two-shot emphasizing Elena's delivery and Daniel's attentive reaction.
Spatial: Preserve the initial character positions and conversational distance throughout both camera angles.
Dialogue: Elena, matching @Audio1, speaks naturally across the two shots: "It's an open-plan layout, so you get plenty of natural light."
Daniel remains silent and attentive while Elena speaks.
Sound: Clear synchronized dialogue, subtle Interior room tone and natural clothing movement.

5-8s
Visual: Daniel acknowledges Elena's explanation as she begins guiding him toward the kitchen.
Action: Daniel gives a small appreciative nod. Elena turns toward the northern end of the apartment and starts walking toward the living-room-facing side of the kitchen island. Daniel follows approximately one step behind.
Performance: Elena maintains a relaxed, professional walking pace. Daniel briefly continues observing the interior as he follows her.
Camera: Wide lateral tracking shot. Keep both characters visible from head to toe while establishing their movement through the open-plan apartment.
Spatial: Both characters walk through the unobstructed circulation area north of the living room furniture, approaching the southern side of the kitchen island.
Physics: Natural walking mechanics, coordinated foot placement, realistic weight transfer and subtle secondary movement of hair and clothing.
Sound: Elena's heels and Daniel's sneakers against the wooden flooring, subtle fabric movement and quiet Interior ambience.

8-12s
Visual: Elena and Daniel arrive at the central kitchen island. The white stone countertop and light oak cabinetry are clearly visible.
Action: Elena stops at the southern side of the kitchen island and presents the countertop and surrounding cabinetry with a natural open-hand gesture. Daniel stops approximately one meter to her west, facing the kitchen.
Performance: Elena briefly looks toward the kitchen while presenting it, then returns her gaze to Daniel. Daniel observes the countertop, cabinetry and integrated appliances with growing interest.
Camera: Eye-level medium-wide two-shot, three-quarter angle. Keep both characters readable while showcasing the kitchen island and cabinetry.
Spatial: Both characters remain on the living-room-facing side of the island. Preserve the island's exact position, dimensions, materials and relationship to the surrounding kitchen.
Dialogue: Elena, matching @Audio1: "And the kitchen is brand new."
Daniel remains silent while observing the kitchen.
Sound: Clear synchronized dialogue, natural room ambience and subtle clothing movement.

12-16s
Visual: Daniel continues admiring the kitchen while Elena prepares to reveal the apartment's panoramic sea view.
Action: Daniel looks across the kitchen with a small appreciative smile. Elena shifts her gaze toward the eastern panoramic glazing, then turns her head and upper body in that direction.
Performance: Daniel's eyebrows lift subtly as he appreciates the kitchen. Elena's expression brightens with genuine enthusiasm. She makes a small open-hand gesture toward the panoramic window.
Camera: Eye-level medium two-shot, positioned to capture Daniel's reaction and Elena's change of attention. Keep part of the kitchen island and the direction of the panoramic glazing visible.
Spatial: Both characters remain at the southern side of the kitchen island during Elena's line. Their positions remain continuous from the preceding shot.
Dialogue: Elena, matching @Audio1: "But this is my favorite part."
Daniel follows Elena's gesture with his eyes and turns his attention toward the window.
Sound: Clear synchronized dialogue and subtle Interior ambience.

16-20s
Visual: Elena guides Daniel toward the floor-to-ceiling panoramic glazing overlooking the sea.
Action: Elena turns eastward and walks away from the southern side of the kitchen island through the existing clear circulation area toward the panoramic window. Daniel turns in the same direction and follows approximately one step behind.
Performance: Elena walks naturally with an inviting smile. Daniel progressively raises his gaze toward the sea view as he approaches the glazing.
Camera: Wide rear three-quarter follow. Track both characters as they move from the kitchen island toward the window, progressively revealing the calm blue sea beyond the balcony.
Spatial: The kitchen island remains behind and to their north as they approach the eastern glazing. The sofa remains in its established position to the south. Both characters stop approximately one meter inside the panoramic window, facing the sea.
Physics: Natural walking speed, realistic foot contact, subtle body movement and gradual deceleration as both characters reach the window.
Sound: Synchronized footsteps, gentle clothing movement and quiet Interior room ambience.

20-23s
Visual: Daniel and Elena stand inside the apartment, admiring the panoramic sea view.
Action: Daniel looks across the calm blue sea through the floor-to-ceiling glazing. Elena briefly turns her attention toward Daniel to observe his reaction.
Performance: Daniel's expression softens into a genuine, impressed smile. He continues looking toward the sea as he speaks. Elena responds with a subtle, pleased smile without speaking.
Camera: Eye-level medium side three-quarter two-shot. Prioritize Daniel's facial expression while keeping Elena and the sea view visible within the composition.
Spatial: Daniel and Elena remain side by side, approximately one meter from the glazing, facing east toward the sea. Elena stands to Daniel's right.
Dialogue: Daniel, matching @Audio2, with sincere appreciation: "I can see why."
Elena remains silent.
Sound: Clear synchronized dialogue followed by subtle Interior room tone.

23-26s
Visual: Daniel and Elena stand together inside the apartment, looking out over the uninterrupted panoramic sea view.
Action: Daniel continues admiring the sea. Elena gently returns her gaze toward the horizon.
Performance: Daniel maintains a relaxed, genuine smile, subtle breathing and natural posture. Elena stands comfortably beside him with a quiet, satisfied expression.
Camera: Wide rear three-quarter shot, locked-off. Frame both characters against the panoramic glazing, allowing the blue sea and clear sky to dominate the composition. Retain sufficient side profile to make Daniel's smile readable.
Spatial: Both characters remain inside the apartment. Preserve the established balcony, glass railing, panoramic window geometry and sea horizon.
Sound: Quiet natural Interior ambience and subtle clothing movement.

GLOBAL CINEMATIC CONTROL
Camera language: Smooth lateral tracking, rear three-quarter follow, eye-level conversational framing and motivated hard cuts.
Lens perspective: Natural optical perspective for dialogue, wider environmental framing for architectural presentation. Maintain realistic room proportions without excessive perspective distortion.
Depth of field: Moderate depth of field, keeping architectural landmarks recognizable while preserving natural subject separation.
Composition: Balanced environmental framing, natural looking room, clear eyelines and intentional visual progression from the living room through the kitchen to the panoramic sea view.
Lighting: Soft directional morning sunlight entering through the eastern panoramic glazing. Preserve the established sunlight direction, shadow placement, natural reflections and balanced exposure throughout the scene.
Maintain believable skin exposure against the bright panoramic window without flattening the natural contrast of the interior.
Visual style: High-end photorealistic cinematic real estate lifestyle photography. Natural skin texture, realistic silk and linen fabric, detailed light oak surfaces, white stone countertops, warm neutral tones and natural Mediterranean blue sea.
Performance: Restrained, believable conversational acting. Natural blinking, subtle gaze corrections, relaxed breathing, small posture adjustments and purposeful hand gestures.
Physical behavior: Realistic walking mechanics, natural weight transfer, accurate foot contact with the wooden flooring and subtle secondary movement of hair, clothing and jewelry.
Spatial continuity: Preserve the apartment's fixed geometry, furniture positions, glazing, cabinetry and circulation areas across all camera angles.
Surface continuity: Preserve the natural, unmarked wooden flooring established by @Image3 and @Image4.
Environmental continuity: Maintain the same calm blue sea, clear sky, balcony geometry, horizon and morning lighting throughout.

SOUND + CONSTRAINTS
Elena speaks exclusively using the vocal identity established by @Audio1.
Daniel speaks exclusively using the vocal identity established by @Audio2.
Preserve each character's vocal identity, accent, timbre and pronunciation throughout the scene.
Synchronize all spoken dialogue accurately with the corresponding character's lip movements.
Maintain natural conversational timing, breathing, pauses and subtle vocal expression.
Preserve the exact scripted dialogue.
Dialogue remains clear and dominant above the subtle Interior ambience.
Synchronize footsteps with physical foot contact and walking speed.
Maintain realistic interior acoustic reflections.
Strictly exclude all visible graphical elements originating from @Image5, including colored lines, arrows, position markers, diagrams and navigation overlays.
The physical environment must remain entirely photorealistic, with natural, unmarked wooden flooring throughout.
No additional dialogue, voiceover, overlapping speech, subtitles, captions, visible text, music, BGM, soundtrack or score.`;
