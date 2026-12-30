export const ExteriorSpatialPlanningPrompt = `OBJECTIVE
Analyze the provided scene and determine the environmental layout, spatial relationships, character blocking, movement paths, environmental interaction points, and scene props required to execute the scene while maintaining spatial continuity.

SCENE:
[PASTE YOUR SCENE HERE]

[CONTINUITY SKETCH - Delete if not provided]
[Use @image1 as a spatial reference to understand the surrounding geographical and architectural context, existing landmarks, terrain, structures, pathways, and spatial connections. Preserve the established spatial relationships. Represent only the areas required by the scene and the surrounding context necessary for environmental continuity.]

1. NARRATIVE REQUIREMENTS
- Identify the environmental requirements established by the scene.
- Identify the character actions, movements, interactions, and spatial transitions.
- Determine the geographical area required to accommodate all relevant actions.
- Identify the environmental features necessary to support the narrative.
- Avoid introducing unnecessary elements or areas that do not contribute to the scene or environmental continuity.

2. ENVIRONMENT LAYOUT
Determine the spatial organization of the Exterior environment according to the requirements of the scene.

Natural Elements
- Terrain, elevation changes, slopes, vegetation, bodies of water, and natural landmarks.
- Natural boundaries and geographical features.
- Relevant distant landscape features and horizon elements.

Built Elements
- Buildings, architectural structures, roads, pathways, entrances, exits, and fixed environmental elements.
- Relevant architectural boundaries and connections between spaces.

Spatial Organization
- Relative positions, orientations, proportions, and distances between environmental elements.
- Accessible areas, movement corridors, obstacles, and spatial boundaries.
- Spatial relationships between foreground, midground, and background elements.
- Connections between the areas involved in the scene.
Include only the categories and elements relevant to the specific environment.

3. ENVIRONMENTAL INTERACTION POINTS
- Identify all fixed environmental elements, surfaces, structures, and specific areas with which the characters physically interact.
- Determine their exact placement and orientation within the environment.
- Ensure that each interaction point is accessible and spatially compatible with the corresponding character action and movement path.
- Preserve the spatial relationships between interaction points throughout the scene.

4. SCENE PROPS
- Identify all movable objects physically manipulated by the characters during the scene.
- Determine their initial positions and their spatial relationships with the characters and the environment.
- Identify relevant changes in prop location resulting from character actions.
- Distinguish scene props from fixed environmental elements and decorative objects.

5. CHARACTER BLOCKING & MOVEMENT PATHS
- Identify the initial position and orientation of each character.
- Determine their movement paths, destinations, and relevant changes in direction.
- Identify the positions and orientations required for environmental interactions.
- Determine the spatial relationships between characters throughout the scene.
- Identify significant changes in character blocking that require separate spatial configurations.
- Determine the minimum number of blocking setups necessary to represent the scene accurately.
- Do not create additional blocking setups for minor gestures, facial expressions, or small movements that do not significantly alter spatial relationships.

6. SPATIAL DIAGRAMS
Generate a detailed top-down spatial diagram of the environment for each required blocking setup.
Each diagram must include, where applicable:
- The complete environmental layout required by the scene.
- Natural and architectural elements in their correct positions and orientations.
- Relevant terrain features and elevation changes.
- Roads, pathways, entrances, exits, obstacles, and accessible areas.
- Recognizable environmental landmarks.
- Environmental interaction points.
- Relevant scene prop positions.
- Distinct colored markers representing each character.
- Character orientation arrows.
- Directional movement paths.
- Relevant starting positions, destinations, and interaction locations.
- Approximate dimensions and distances where useful.
- Clear labels and a legend.

Maintain a consistent geographical orientation, spatial scale, and environmental layout across all diagrams.
The diagrams must be detailed enough to serve as reliable spatial references for subsequent environment generation and location consistency.

GENERAL CONSTRAINTS
- Adapt the analysis to the specific environmental and narrative requirements of the scene.
- Preserve established geographical and architectural relationships.
- Keep the written analysis concise while making the spatial diagrams detailed and precise.
- Do not determine camera positions, camera angles, shot composition, or cinematography.
- Do not define visual style, lighting, or aesthetic direction.
- Do not divide the scene into shots or video generations.
- Do not generate photorealistic images.

Focus exclusively on environmental planning, spatial organization, character blocking, movement paths, and physical interactions required by the scene.`;

export const ExteriorEstablishmentPrompt = `Use @image1 as the primary spatial layout reference.
Generate a photorealistic cinematic wide shot establishing the Exterior environment represented in @image1.

[Use @image2 as an additional visual reference for environmental and aesthetic continuity.] {Delete if not provided}

VISUAL DIRECTION
[DESCRIBE THE ENVIRONMENT, ARCHITECTURAL STYLE, NATURAL FEATURES, MATERIALS, ATMOSPHERE, SEASON, TIME OF DAY, AND LIGHTING CONDITIONS]

SPATIAL CONSISTENCY
- Strictly preserve the spatial layout established in @image1.
- Maintain the placement, orientation, proportions, and relative distances of natural and architectural elements.
- Preserve terrain characteristics, elevation changes, geographical features, and spatial boundaries.
- Maintain the established positions of roads, pathways, structures, entrances, exits, obstacles, and environmental landmarks.
- Preserve the exact placement and orientation of environmental interaction points.
- Ensure that the environment supports the established character blocking and movement paths.
- Do not rearrange, remove, mirror, or duplicate established environmental elements.
- Extend surrounding areas logically and consistently where necessary.

VISUAL CONSISTENCY
- Follow the provided visual direction.
- Maintain coherent architectural design, natural features, materials, textures, vegetation, color palette, atmospheric conditions, and lighting.
- If an additional visual reference is provided, preserve its relevant environmental and aesthetic characteristics without altering the spatial layout established in @image1.
- Maintain realistic scale and physically plausible relationships between foreground, midground, and background elements.

CAMERA AND COMPOSITION
- Select a physically plausible camera position that provides the most informative overview of the environment.
- Use a cinematic wide shot that reveals as much of the scene-relevant area as possible.
- Prioritize the visibility of character movement areas, environmental interaction points, and recognizable landmarks.
- Preserve the spatial relationships between natural and architectural elements.
- Use deep depth of field to maintain environmental clarity.
- Maintain natural perspective and realistic spatial proportions.
- Avoid fisheye effects and excessive wide-angle distortion.

OUTPUT FORMAT
- A single photorealistic cinematic 16:9 image.
- No characters.
- No character markers, movement arrows, measurements, diagram labels, or graphical overlays.
- No decorative borders.

The final result must serve as the master visual reference for the Exterior location, establishing its visual identity, geographical structure, and spatial relationships for subsequent cinematic perspectives.`;

export const ExteriorReferenceSheetPrompt = `Use @image1 as the spatial layout and character blocking reference.
Use @image2 as the master visual reference for the location.
Generate a photorealistic cinematic 2×2 location reference sheet showing four distinct perspectives of the same Exterior environment.

SCENE:
[PASTE YOUR SCENE HERE]

VIEW SELECTION
- Analyze the scene to understand its narrative requirements, character actions, interactions, and spatial transitions.
- Analyze the character positions, orientations, spatial relationships, movement paths, destinations, and environmental interaction points established in @image1.
- Select the four most useful environmental perspectives based on both the scene and the established character blocking.
- Prioritize views that reveal the environmental backgrounds behind the characters, character points of view, reverse angles, and relevant lateral perspectives.
- Include perspectives that support character movement along established paths and interactions with the environment.
- Adapt the selected views to the spatial and narrative requirements of the scene rather than following a predetermined camera arrangement.
- Avoid redundant perspectives and unnecessary variations of the master reference.

SPATIAL CONSISTENCY
- Strictly preserve the geographical and architectural layout established in @image1.
- Maintain the exact placement and orientation of natural elements, buildings, structures, roads, pathways, entrances, exits, and environmental landmarks.
- Preserve terrain characteristics, elevation changes, spatial proportions, and relative distances across all four views.
- Maintain the established placement and orientation of environmental interaction points.
- Respect the established character positions and movement paths when determining camera placement.
- Do not mirror, rearrange, remove, or duplicate environmental elements.
- Reveal previously unseen areas by extending the established environment logically and consistently.

VISUAL CONSISTENCY
- Preserve the visual identity established in @image2.
- Maintain consistent architectural design, natural features, vegetation, materials, textures, color palette, atmospheric conditions, and environmental details.
- Preserve the established season, time of day, weather conditions, and natural light direction.
- Maintain consistent geographical relationships between foreground, midground, and background elements.
- Preserve the identity and geographical placement of distant landmarks, landscape features, and skyline elements while adapting their apparent positions, scale, and visibility to each camera perspective.
- All four panels must depict the exact same physical location from different camera positions, not alternative interpretations of the location.

CAMERA AND COMPOSITION
- Use cinematic wide shots from physically plausible camera positions.
- Use deep depth of field to preserve environmental clarity.
- Maintain natural perspective, realistic spatial proportions, and physically plausible parallax.
- Respect terrain elevation, environmental obstacles, and architectural boundaries when positioning the cameras.
- Avoid fisheye effects and excessive wide-angle distortion.

OUTPUT FORMAT
- A single 16:9 image.
- A precise 2×2 grid containing four equally sized 16:9 panels.
- Thin, neutral dividers between panels.
- No characters.
- No blocking markers, movement arrows, measurements, diagram labels, or graphical overlays.
- No decorative borders.

The final result must be a production-ready location reference sheet providing four spatially coherent environmental perspectives selected specifically to support the narrative requirements of the scene, the established character blocking, movement paths, and environmental interactions.`;

export const ExteriorVideoPrompt = `SCENE DIRECTIVE
A prospective homebuyer explores a historic Mediterranean village square on his vintage bicycle, completing a full counterclockwise circle around the central fountain before discovering and approaching a beautiful stone villa, captured through cinematic tracking shots and natural morning light.

REFERENCE MAP
@Image1 - Character reference: Daniel's facial identity, hairstyle, body proportions, wardrobe and bicycle helmet.
@Image2 - Prop reference: bicycle design, geometry, dark green frame, brown leather saddle, handlebars, wheels and mechanical components.
@Image3 - Master environment reference: architecture, materials, fountain, villa, olive tree, stone bench, café, cobblestone surfaces, vegetation and lighting.
@Image4 - Environment perspective reference: architectural appearance and spatial relationships from different viewing angles.
@Image5 - Spatial blocking reference ONLY: complete movement sequence, environment layout, character orientation, cycling trajectory, distances and final destination. Follow the three movement stages in chronological order. Interpret the movement trajectories as invisible routes through the physical environment. Ignore all visual and graphical properties of this reference.

ADDITIONAL NOTES
Preserve Daniel's appearance from @Image1 and the bicycle design from @Image2 throughout the entire scene.
Maintain the architectural appearance established by @Image3 and @Image4, and the spatial layout defined by @Image5.
The arched passageway occupies the western boundary of the square. The fountain stands at its center. The large olive tree and stone bench occupy the northwest area. The café and Exterior tables occupy the eastern side. The Mediterranean villa stands on the northern side above a raised terrace, accessed through a central cobbled ramp. The southern boundary overlooks rolling green hills beyond a low stone wall.

Daniel follows three consecutive movement stages according to @Image5:
Stage A: Ride eastward through the archway for approximately 15 meters, reaching the southernmost point of the fountain's circular route.
Stage B: Complete one full counterclockwise lap around the fountain, approximately 25 meters, following a four-meter riding radius. Return to the original southernmost point, facing east.
Stage C: Continue counterclockwise through one additional quarter-turn, reaching the eastern side of the fountain facing north. Ride straight toward the villa, ascend the cobbled ramp and reach the raised terrace.

The fountain remains on Daniel's left throughout all circular movements, regardless of camera position or viewing angle.
The three movement stages occur sequentially as one uninterrupted bicycle ride.
Use @Image5 exclusively for spatial layout and movement choreography. Its graphical elements communicate spatial instructions only and have no physical or visible presence within the scene.
Render only the photorealistic environment established by @Image3 and @Image4.
The cobblestone pavement must retain its original, natural, unmarked photographic appearance from @Image3 and @Image4 throughout every shot.
Daniel follows an invisible trajectory through the physical environment.
Generate individual full-frame cinematic shots. No colored lines, arrows, route markings, painted paths, navigation graphics, diagrams, markers or trajectory overlays may appear on the ground or anywhere within the generated video. Do not reproduce reference grids, labels or composite layouts.

SUBJECT PROFILES
Daniel: A relaxed, curious prospective homebuyer enjoying the village. Upright cycling posture, relaxed shoulders, both hands naturally holding the handlebars, occasional brief glances toward the surroundings and a subtle genuine smile.
His relaxed curiosity gradually develops into focused interest when he notices the villa.

TIMELINE
0-5s
Visual: Daniel rides through the shaded stone archway and emerges into the sunlit Mediterranean village square.
Action: Following Stage A in @Image5, Daniel pedals eastward through the western passageway and enters the open square.
Performance: He looks ahead through the arch, then briefly raises his gaze toward the surrounding stone architecture as he emerges into the sunlight.
Camera: Wide shot, rear three-quarter follow. The stone arch frames Daniel and the village beyond. Smooth forward tracking follows him into the square.
Spatial: The fountain remains ahead and to Daniel's left. The southern boundary wall remains to his right.
Sound: Rolling tires over cobblestones, subtle bicycle mechanics, birdsong and increasingly audible fountain water.

5-8s
Visual: Daniel crosses the southern portion of the square, with the fountain, olive tree and traditional stone buildings visible beyond him.
Action: He continues eastward according to Stage A in @Image5, reaching the southernmost point of the circular route.
Performance: Daniel observes the surrounding architecture with a relaxed smile before returning his gaze to his direction of travel.
Camera: Eye-level long shot, smooth lateral tracking. Keep Daniel's complete body and bicycle visible while retaining recognizable architectural landmarks.
Spatial: Daniel finishes this beat facing east, approximately four meters south of the fountain's center, with the fountain directly to his left.
Sound: Continuous tire noise, gentle bicycle mechanics and flowing fountain water.

8-12s
Visual: Daniel begins his full counterclockwise lap, cycling around the southeastern and eastern portions of the fountain.
Action: Following Stage B in @Image5, Daniel gradually steers left, progressing from an eastward direction to a northward direction.
Performance: He briefly observes the café and its Exterior tables while maintaining controlled cycling motion.
Camera: Eye-level front three-quarter tracking shot, moving smoothly ahead of Daniel.
Spatial: Daniel passes along the eastern side of the fountain. From the front-facing camera perspective, the fountain appears on the right side of the frame, on Daniel's own left. The café appears on the opposite side.
Physics: Natural inward bicycle lean, coordinated steering and weight transfer throughout the turn.
Sound: Flowing fountain water, rolling tires and subtle pedal mechanics.

12-16s
Visual: Daniel continues around the northern half of the fountain, passing between the fountain and the villa before approaching the olive tree.
Action: Following Stage B in @Image5, Daniel continues counterclockwise, progressing from north-facing to west-facing and beginning the turn toward the south.
Performance: He briefly admires the surrounding traditional stone architecture and the large olive tree, maintaining a natural smile.
Camera: Wide lateral tracking shot. Keep the complete bicycle visible and use the fountain, olive tree and stone bench as recognizable spatial landmarks.
Spatial: The fountain remains on Daniel's left. The olive tree and stone bench remain fixed in their established northwest positions.
Sound: Continuous fountain water, light birdsong, rolling tires and gentle wind through the olive leaves.

16-20s
Visual: Daniel rides along the western side of the fountain toward the panoramic southern boundary of the square.
Action: He continues southward before smoothly curving eastward around the southwestern portion of the fountain, completing one full counterclockwise lap according to Stage B in @Image5.
Performance: Daniel briefly admires the rolling green hills beyond the low stone wall before returning his gaze to his cycling path.
Camera: Long shot, rear three-quarter follow, looking toward the southern landscape. Follow Daniel's movement through the final curve.
Spatial: While Daniel rides southward, the fountain remains on his left and the distant hills lie ahead of him. At 20s, Daniel returns to the original southernmost point of the circular route, facing east.
Physics: Continuous coordinated pedaling, gradual steering, realistic bicycle lean and stable ground contact.
Sound: Fountain ambience, natural bicycle mechanics and soft countryside ambience.

20-24s
Visual: Daniel continues around the southeastern quarter of the fountain as the Mediterranean villa becomes the main visual focal point.
Action: Following Stage C in @Image5, Daniel completes one additional counterclockwise quarter-turn and aligns the bicycle northward toward the villa.
Performance: His eyes acquire the villa first, followed by a subtle head movement. His expression brightens with curiosity. His pedaling cadence gradually slows.
Camera: Rear three-quarter follow. Gradually reveal the villa directly ahead while keeping Daniel visible in the foreground.
Spatial: The fountain remains on Daniel's left throughout the turn. The café remains on his right. The villa stands approximately thirteen meters ahead when he completes the curve.
Sound: Fountain water, rolling bicycle tires, a gradual reduction in mechanical cycling rhythm and soft village ambience.


24-28s
Visual: Daniel rides toward the villa's central cobbled access ramp. The stone façade becomes increasingly prominent.
Action: He straightens the handlebars and follows the northbound approach defined in Stage C of @Image5. Upon reaching the ramp, he pedals with slightly increased effort to ascend the gentle incline.
Performance: His gaze remains directed toward the villa entrance. His torso leans subtly forward as the bicycle climbs.
Camera: Wide rear follow. Use the existing stone boundaries of the ramp to visually guide attention toward the villa's wooden entrance.
Spatial: The fountain recedes behind Daniel to his left. The café remains to the east. Daniel travels along the center of the ramp.
Physics: Realistic uphill cycling effort, slightly stronger pedal pressure, continuous wheel contact and gradual forward weight transfer.
Sound: Tires rolling against inclined cobblestones, synchronized bicycle mechanics and increasingly distant fountain water.

28-30s
Visual: Daniel reaches the raised terrace in front of the Mediterranean villa.
Action: He gradually slows, gently applies the brakes and comes to a controlled stop short of the wooden entrance. He remains seated on the bicycle, placing one foot on the cobblestones for balance.
Performance: Daniel raises his gaze toward the villa with a small, satisfied smile.
Camera: Long shot, side three-quarter angle. Frame Daniel and the complete bicycle against the villa's stone façade, with portions of the village square visible behind him.
Spatial: Daniel ends on the raised terrace, facing the villa entrance, at the final destination defined by Stage C in @Image5.
Physics: Smooth deceleration, realistic braking, natural weight transfer and stable stationary balance.
Sound: Bicycle mechanics gradually settle, leaving soft birdsong, distant fountain water and gentle village ambience.

GLOBAL CINEMATIC CONTROL
Camera language: Smooth lateral tracking, front three-quarter tracking, rear follow and motivated hard cuts that preserve movement continuity.
Lens perspective: Natural optical perspective with moderate depth of field. Maintain readable environmental landmarks and consistent architectural proportions.
Composition: Balance Daniel's presence with the surrounding architecture. Use the archway as a natural frame, the fountain as a recurring spatial anchor and the existing architectural structure of the villa ramp to guide visual attention toward the final destination.
Lighting: Warm directional morning sunlight matching @Image3. Maintain consistent sunlight direction, shadow placement, natural exposure and believable transitions between shade and sunlight.
Visual style: High-end photorealistic cinematic lifestyle photography. Natural skin texture, realistic limestone surfaces, detailed cobblestones, muted Mediterranean greens, terracotta rooftops and clear blue sky.
Surface continuity: Preserve the original natural and unmarked cobblestone surfaces established by @Image3 and @Image4 across every camera angle, shot and movement stage.
Physical behavior: Accurate wheel rotation proportional to travel speed, coordinated pedal movement, stable bicycle geometry, believable tire contact with cobblestones, realistic steering, inward lean during turns, natural body adjustments and subtle movement of linen fabric.
Environmental behavior: Continuous flowing fountain water, natural ripples and subtle olive leaf movement in the morning breeze.

SOUND + CONSTRAINTS
Continuous natural Mediterranean village ambience.
Synchronize bicycle sounds with wheel rotation, pedaling, cobblestone contact and braking.
Maintain natural sound perspective as Daniel approaches, circles and moves away from the fountain.
Preserve a single continuous movement sequence across all cinematic cuts.
Complete exactly one full counterclockwise fountain lap before beginning the additional quarter-turn toward the villa.
Strictly exclude all visible graphical elements originating from @Image5, including colored trajectory lines, directional arrows, route markings, painted paths, diagrams, position markers and navigation overlays.
The physical environment must remain entirely photorealistic, with natural, unmarked cobblestone pavement throughout the complete generation.
No dialogue, voiceover, subtitles, captions, visible text, music, BGM, soundtrack or score.`;
