export const outdoorSpatialPlanningPrompt = `**OBJECTIVE**

Analyze the provided scene and determine the environmental layout, spatial relationships, character blocking, movement paths, environmental interaction points, and scene props required to execute the scene while maintaining spatial continuity.

**SCENE:**

[PASTE YOUR SCENE HERE]

[**CONTINUITY SKETCH** {Delete if not provided}

Use @image1 as a spatial reference to understand the surrounding geographical and architectural context, existing landmarks, terrain, structures, pathways, and spatial connections. Preserve the established spatial relationships. Represent only the areas required by the scene and the surrounding context necessary for environmental continuity.]

**1. NARRATIVE REQUIREMENTS**

- Identify the environmental requirements established by the scene.
- Identify the character actions, movements, interactions, and spatial transitions.
- Determine the geographical area required to accommodate all relevant actions.
- Identify the environmental features necessary to support the narrative.
- Avoid introducing unnecessary elements or areas that do not contribute to the scene or environmental continuity.

**2. ENVIRONMENT LAYOUT**

Determine the spatial organization of the outdoor environment according to the requirements of the scene.

**Natural Elements**

- Terrain, elevation changes, slopes, vegetation, bodies of water, and natural landmarks.
- Natural boundaries and geographical features.
- Relevant distant landscape features and horizon elements.

**Built Elements**

- Buildings, architectural structures, roads, pathways, entrances, exits, and fixed environmental elements.
- Relevant architectural boundaries and connections between spaces.

**Spatial Organization**

- Relative positions, orientations, proportions, and distances between environmental elements.
- Accessible areas, movement corridors, obstacles, and spatial boundaries.
- Spatial relationships between foreground, midground, and background elements.
- Connections between the areas involved in the scene.

Include only the categories and elements relevant to the specific environment.

**3. ENVIRONMENTAL INTERACTION POINTS**

- Identify all fixed environmental elements, surfaces, structures, and specific areas with which the characters physically interact.
- Determine their exact placement and orientation within the environment.
- Ensure that each interaction point is accessible and spatially compatible with the corresponding character action and movement path.
- Preserve the spatial relationships between interaction points throughout the scene.

**4. SCENE PROPS**

- Identify all movable objects physically manipulated by the characters during the scene.
- Determine their initial positions and their spatial relationships with the characters and the environment.
- Identify relevant changes in prop location resulting from character actions.
- Distinguish scene props from fixed environmental elements and decorative objects.

**5. CHARACTER BLOCKING & MOVEMENT PATHS**

- Identify the initial position and orientation of each character.
- Determine their movement paths, destinations, and relevant changes in direction.
- Identify the positions and orientations required for environmental interactions.
- Determine the spatial relationships between characters throughout the scene.
- Identify significant changes in character blocking that require separate spatial configurations.
- Determine the minimum number of blocking setups necessary to represent the scene accurately.
- Do not create additional blocking setups for minor gestures, facial expressions, or small movements that do not significantly alter spatial relationships.

**6. SPATIAL DIAGRAMS**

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

**GENERAL CONSTRAINTS**

- Adapt the analysis to the specific environmental and narrative requirements of the scene.
- Preserve established geographical and architectural relationships.
- Keep the written analysis concise while making the spatial diagrams detailed and precise.
- Do not determine camera positions, camera angles, shot composition, or cinematography.
- Do not define visual style, lighting, or aesthetic direction.
- Do not divide the scene into shots or video generations.
- Do not generate photorealistic images.

Focus exclusively on environmental planning, spatial organization, character blocking, movement paths, and physical interactions required by the scene.`;

export const outdoorEstablishmentPrompt = `Use @image1 as the primary spatial layout reference.

Generate a photorealistic cinematic wide shot establishing the outdoor environment represented in @image1.

[Use @image2 as an additional visual reference for environmental and aesthetic continuity.] {Delete if not provided}

**VISUAL DIRECTION**

[DESCRIBE THE ENVIRONMENT, ARCHITECTURAL STYLE, NATURAL FEATURES, MATERIALS, ATMOSPHERE, SEASON, TIME OF DAY, AND LIGHTING CONDITIONS]

**SPATIAL CONSISTENCY**

- Strictly preserve the spatial layout established in @image1.
- Maintain the placement, orientation, proportions, and relative distances of natural and architectural elements.
- Preserve terrain characteristics, elevation changes, geographical features, and spatial boundaries.
- Maintain the established positions of roads, pathways, structures, entrances, exits, obstacles, and environmental landmarks.
- Preserve the exact placement and orientation of environmental interaction points.
- Ensure that the environment supports the established character blocking and movement paths.
- Do not rearrange, remove, mirror, or duplicate established environmental elements.
- Extend surrounding areas logically and consistently where necessary.

**VISUAL CONSISTENCY**

- Follow the provided visual direction.
- Maintain coherent architectural design, natural features, materials, textures, vegetation, color palette, atmospheric conditions, and lighting.
- If an additional visual reference is provided, preserve its relevant environmental and aesthetic characteristics without altering the spatial layout established in @image1.
- Maintain realistic scale and physically plausible relationships between foreground, midground, and background elements.

**CAMERA AND COMPOSITION**

- Select a physically plausible camera position that provides the most informative overview of the environment.
- Use a cinematic wide shot that reveals as much of the scene-relevant area as possible.
- Prioritize the visibility of character movement areas, environmental interaction points, and recognizable landmarks.
- Preserve the spatial relationships between natural and architectural elements.
- Use deep depth of field to maintain environmental clarity.
- Maintain natural perspective and realistic spatial proportions.
- Avoid fisheye effects and excessive wide-angle distortion.

**OUTPUT FORMAT**

- A single photorealistic cinematic 16:9 image.
- No characters.
- No character markers, movement arrows, measurements, diagram labels, or graphical overlays.
- No decorative borders.

The final result must serve as the master visual reference for the outdoor location, establishing its visual identity, geographical structure, and spatial relationships for subsequent cinematic perspectives.`;

// Add the original tested 2×2 prompt when supplied.
export const outdoorReferenceSheetPrompt: string = '';
