export const imagePath = '/images/articles/camera-shot-sizes';

export const videoId = 'ptiDRX7W7DY';

export const guideUrl =
  'https://shop.pyrosaicreative.com/products/9-camera-shot-sizes-ai-filmmaking-guide-prompts-worksheets';

export interface ShotSize {
  slug: string;
  name: string;
  abbreviation: string;
  diagram: string;
  example: string;
  summary: string;
  definition: string;
  uses: string[];
  narrative: string;
  sequence: string;
  aiTip: string;
  useCards?: {
    title: string;
    description: string;
    image: string;
  }[];

  moods?: {
    title: string;
    description: string;
  }[];

  narrativeConclusion?: string;

  sequencePoints?: {
    title: string;
    description: string;
  }[];

  prompt?: string;
}

export const shotSizes: ShotSize[] = [
  {
    slug: 'extreme-wide-shot',
    name: 'Extreme Wide Shot',
    abbreviation: 'EWS',
    diagram: 'extreme-wide-shot.png',
    example: 'EWS.jpg',

    summary: 'Establish the environment and communicate scale, distance and atmosphere.',

    definition:
      'An extreme wide shot (EWS), also known as an extreme long shot (ELS), is a camera shot size in which the surrounding environment dominates the frame. Characters appear relatively small within the composition or may not be visible at all.\n\nAt this scale, facial expressions and subtle body movements become difficult to read. Instead, the audience interprets the scene through the setting, atmosphere, composition, and the relationship between the subject and their surroundings.',

    uses: ['Establish the location.', 'Communicate scale.', 'Reveal distance.', 'Capture large-scale action.'],

    useCards: [
      {
        title: 'Establish the Location',
        description:
          'Introduce the geographical context of a scene and help the audience understand where the story takes place. Recognizable landmarks can provide a sense of orientation throughout the sequence.',
        image: 'ews-location.png',
      },
      {
        title: 'Communicate Scale',
        description:
          'Emphasize the size of an environment, structure, or subject by including a familiar point of reference. The contrast between different elements helps the audience understand their relative proportions.',
        image: 'ews-scale.png',
      },
      {
        title: 'Reveal Distance',
        description:
          'Show the physical separation between a character and their destination. Keeping both visible within the same composition helps communicate the extent of a journey and the challenges that may lie ahead.',
        image: 'ews-distance.png',
      },
      {
        title: 'Capture Large-Scale Action',
        description:
          'Reveal events that unfold across an extensive area. Keeping multiple points of action within the frame allows the audience to understand their spatial relationships and the overall scale of the event.',
        image: 'ews-action.png',
      },
    ],

    narrative:
      'Although an extreme wide shot creates a sense of visual distance between the audience and the character, it can still communicate powerful emotions.\n\nMuch of its emotional impact comes from the way the character is positioned within the environment. Negative space, lighting, composition, movement, and the presence or absence of other people can all influence how the audience interprets the scene.',

    moods: [
      {
        title: 'Isolation',
        description:
          'A solitary figure surrounded by an expansive, empty environment can appear disconnected from the world around them.',
      },
      {
        title: 'Uncertainty',
        description:
          'A character standing at the intersection of several paths can suggest hesitation or a lack of direction.',
      },
      {
        title: 'Vulnerability',
        description:
          'Placing a small character within an overwhelming environment can emphasize how powerless or exposed they feel.',
      },
      {
        title: 'Contemplation',
        description: 'A still figure overlooking a quiet landscape can create a moment of reflection.',
      },
      {
        title: 'Romance',
        description:
          'Two characters walking together through a vast landscape can communicate intimacy through their closeness and shared movement.',
      },
      {
        title: 'Wonder',
        description: 'The contrast between a human figure and a spectacular environment can convey discovery and awe.',
      },
    ],

    narrativeConclusion:
      'An extreme wide shot does not automatically communicate a particular emotion. Its emotional meaning depends on what the filmmaker includes in the frame and how those elements relate to one another.',

    sequence:
      'An extreme wide shot can serve different narrative purposes depending on its position within a sequence.',

    sequencePoints: [
      {
        title: 'Opening a scene',
        description: 'Establish the location before introducing the characters through closer framing.',
      },
      {
        title: 'Transitioning between locations',
        description: 'Give the audience geographical context as the story moves into a new environment.',
      },
      {
        title: 'Revealing the bigger picture',
        description: 'Expand the audience’s view to reveal information that was previously outside the frame.',
      },
      {
        title: 'Closing a scene',
        description:
          'Return to the wider environment to emphasize departure, separation, or the consequences of an event.',
      },
      {
        title: 'Controlling the pace',
        description:
          'Hold an extreme wide shot after an intense sequence to create a quieter moment and allow the audience to reflect.',
      },
    ],

    aiTip:
      'Start with “Extreme wide shot”, then describe what fills the frame, where the subject appears, and what gives us a sense of scale or distance. For video, add how the subject moves and what the camera does during the shot.',

    prompt:
      'Extreme wide shot of a lone explorer crossing an immense desert toward an ancient temple carved into a monumental sandstone cliff. The explorer appears as a tiny figure in the lower left third of the frame. Towering rock formations, vast sand dunes, and the distant temple dominate the composition. The camera slowly pulls back as the explorer continues walking toward the temple, revealing the enormous scale of the surrounding landscape. Fine sand drifts across the ground, while warm late-afternoon sunlight casts long shadows across the dunes. The scene conveys a sense of discovery, adventure, and monumental scale.',
  },

  {
    slug: 'wide-shot',
    name: 'Wide Shot',
    abbreviation: 'WS',
    diagram: 'wide-shot.png',
    example: 'WS.jpg',

    summary: 'Show characters, their surroundings and how the action unfolds within a space.',

    definition:
      'A wide shot (WS), also known as a long shot (LS), frames characters together with a substantial portion of their surroundings. Standing characters are generally visible from head to toe, with enough space around them to reveal the environment in which the action takes place.\n\nUnlike an extreme wide shot, where the environment dominates the composition, a wide shot gives characters a more prominent presence. Their movements, posture, gestures, and interactions become easier to recognize while the spatial context remains visible.\n\nThis makes the wide shot particularly effective for communicating blocking — the positioning and movement of characters within a scene.',

    uses: [
      'Show multiple characters.',
      'Establish direction and movement.',
      'Connect multiple actions.',
      'Show how the environment shapes action.',
    ],

    useCards: [
      {
        title: 'Show Multiple Characters',
        description:
          'Establish who is involved in the scene and how the characters are distributed throughout the environment. Keeping several people visible allows the audience to follow simultaneous actions within a single composition.',
        image: 'ws-characters.jpg',
      },
      {
        title: 'Establish Direction and Movement',
        description:
          'Keep the character, their route, and their destination visible within the frame. This helps the audience understand where the character is going and how they navigate the space.',
        image: 'ws-movement.jpg',
      },
      {
        title: 'Connect Multiple Actions',
        description:
          'Show how the movements of different characters relate to one another. A shared composition makes timing, coordination, and physical interactions easier to understand.',
        image: 'ws-action.jpg',
      },
      {
        title: 'Show How the Environment Shapes Action',
        description:
          "Reveal the physical features of a location that influence a character's behavior. Architecture, furniture, obstacles, and available space can all contribute to how an action unfolds.",
        image: 'ws-environment.jpg',
      },
    ],

    narrative:
      "Wide shots communicate emotion through the relationship between characters, their body language, and the space they occupy. The environment can also reveal information about a character's lifestyle, profession, social position, or circumstances.",

    moods: [
      {
        title: 'Tension and Emotional Distance',
        description:
          'Increasing the physical separation between characters can suggest conflict, discomfort, or a weakening emotional connection.',
      },
      {
        title: 'Connection and Intimacy',
        description:
          'Reducing the space between characters and orienting their bodies toward one another can communicate affection, trust, or cooperation.',
      },
      {
        title: 'Power and Status',
        description:
          "A character's position within the composition, their posture, and the space they occupy can establish a visual hierarchy.",
      },
      {
        title: 'Vulnerability',
        description:
          'Exposed surroundings, defensive posture, and limited physical protection can make a character appear powerless or uncomfortable.',
      },
    ],

    narrativeConclusion:
      'The emotional meaning of a wide shot depends not only on what the characters do, but also on how they are positioned within the environment and in relation to each other.',

    sequence:
      'Use a wide shot to establish spatial relationships, maintain action continuity, re-establish the scene after changes in blocking, and reveal changes in character relationships.',

    sequencePoints: [
      {
        title: 'Establish Spatial Relationships',
        description:
          'Introduce the positions of characters and important environmental elements before developing the action.',
      },
      {
        title: 'Maintain Action Continuity',
        description:
          'Hold the wide shot when multiple movements need to be understood together without interrupting their spatial relationship.',
      },
      {
        title: 'Re-establish the Scene',
        description: 'Return to a wide composition after characters enter, leave, or reposition themselves.',
      },
      {
        title: 'Reveal Changes in Relationships',
        description: 'Show how the distance, orientation, or positioning of characters has changed during the scene.',
      },
    ],

    aiTip:
      'Start with “Wide shot” and describe where each character is positioned in relation to a visible part of the setting. If they move, specify who moves, where they go, and what the camera keeps in view.',

    prompt:
      'Wide shot of two detectives searching an abandoned industrial workshop. One detective stands beside a cluttered workbench on the left, while the other examines a metal cabinet on the right. Both characters are visible from head to toe, with the surrounding machinery, concrete floor, and central aisle clearly visible. The first detective picks up a document from the workbench and walks across the aisle toward their partner, who turns to face them. The camera remains stationary, keeping both characters and their movements within the frame. Soft daylight enters through dusty industrial windows, creating a subdued atmosphere of mystery and investigation.',
  },
  {
    slug: 'full-shot',
    name: 'Full Shot',
    abbreviation: 'FS',
    diagram: 'full-shot.png',
    example: 'FS.jpg',
    summary:
      'Capture the entire body of a character to emphasize costume, posture, movement, and physical performance.',
    definition:
      "A full shot (FS) captures a character's entire body, from the top of their head to their feet, leaving a small amount of space above and below them. The character occupies most of the frame's height and becomes the primary visual focus.\n\nWhile the surroundings remain visible, the emphasis shifts toward the character's physical appearance, posture, gestures, and movements.\n\nThe full shot is particularly effective when the entire body contributes to the storytelling. It allows filmmakers to communicate information through costume, physical performance, and body language.",

    uses: [
      'Reveal costume and character design.',
      'Capture a complete physical action.',
      'Show choreography and performance.',
      'Deliver physical comedy.',
    ],

    useCards: [
      {
        title: 'Reveal Costume and Character Design',
        description:
          'Present the complete silhouette of a character, including clothing, footwear, accessories, and physical appearance. Costume design can communicate identity, profession, social status, and personality without dialogue.',
        image: 'fs-costume.png',
      },
      {
        title: 'Capture a Complete Physical Action',
        description:
          'Keep the entire body visible when an action depends on coordination, balance, strength, or physical effort. This allows viewers to understand the preparation, execution, and completion of the movement.',
        image: 'fs-action.png',
      },
      {
        title: 'Show Choreography and Performance',
        description:
          'Preserve the relationship between the feet, torso, arms, and head during coordinated movements. The framing should accommodate the full range of the performance without cutting off important gestures.',
        image: 'fs-choreography.png',
      },
      {
        title: 'Deliver Physical Comedy',
        description:
          "Make physical humor readable by keeping both the action and the character's reaction visible. The audience can observe body movement, changes in balance, and attempts to recover from unexpected situations.",
        image: 'fs-comedy.jpg',
      },
    ],

    narrative:
      'The full shot reveals emotion through the way characters carry themselves. Their stance, balance, gestures, and use of physical space can communicate an internal state before a single word is spoken.',

    moods: [
      {
        title: 'Power and Confidence',
        description:
          'A grounded stance, relaxed shoulders, and controlled movements can communicate authority and self-assurance.',
      },
      {
        title: 'Theatrical Presence',
        description: 'An open silhouette and expressive gestures can emphasize charisma, energy, or dramatic presence.',
      },
      {
        title: 'Tension and Anticipation',
        description:
          'A rigid posture, tightened muscles, or forward-shifted body weight can suggest that a character is preparing to react.',
      },
      {
        title: 'Confinement',
        description:
          'Restricted movements and physical boundaries close to the body can create a sense of discomfort or entrapment.',
      },
      {
        title: 'Vulnerability',
        description:
          'A closed posture, lowered head, and hesitant movements can make a character appear insecure or emotionally exposed.',
      },
      {
        title: 'Isolation',
        description:
          'Separating a character from their surroundings through lighting or placement can emphasize emotional solitude, even when the body dominates the frame.',
      },
    ],

    narrativeConclusion:
      'The full shot encourages the audience to interpret emotion through physical performance rather than relying primarily on facial expressions.',

    sequence:
      'Use a full shot to introduce a character, show an uninterrupted physical action, or reveal a change in attitude through body language.',

    sequencePoints: [
      {
        title: 'Introduce a Character',
        description: 'Reveal their complete appearance, costume, posture, and distinctive way of moving.',
      },
      {
        title: 'Show an Uninterrupted Physical Action',
        description:
          'Maintain the framing when the preparation, execution, and follow-through of a movement are important to the story.',
      },
      {
        title: 'Reveal a Change in Attitude',
        description:
          "Use the full shot when a shift in posture, stance, or movement communicates a change in the character's emotional state.",
      },
    ],

    aiTip:
      'Start with “Full shot” and specify that the character is visible from head to toe throughout the clip. Describe the action in order and include enough room for the largest movement.',

    prompt:
      'Full shot of a professional boxer training alone inside a dimly lit boxing gym. The boxer occupies most of the frame’s height, with a small amount of space above his head and beneath his boxing shoes. He raises his gloves into a defensive stance, takes a controlled step forward, performs a quick combination of punches against a heavy bag, then steps back and returns to his original stance. The camera remains stationary, keeping his head, gloves, torso, legs, and feet visible throughout the entire movement. Warm overhead lighting highlights his silhouette against the dark industrial interior, emphasizing his physical technique, balance, and determination.',
  },

  {
    slug: 'medium-full-shot',
    name: 'Medium Full Shot',
    abbreviation: 'MFS',
    diagram: 'medium-full-shot.png',
    example: 'MFS.jpg',

    summary:
      'Keep facial expressions, hand gestures, posture, and environmental context visible within the same composition.',

    definition:
      'A medium full shot (MFS), also known as a medium long shot (MLS), frames a character from approximately the knees up. It keeps the face, hands, and posture visible while retaining enough of the surrounding environment to give the action context.\n\nAt this framing distance, the audience can follow hand gestures, changes in stance, and facial expressions within the same composition.\n\nThe medium full shot is particularly useful when the meaning of an action depends on how a character moves, what they are doing, and where the action takes place.',

    uses: [
      'Follow conversations in motion.',
      'Show focus and concentration.',
      'Give gestures narrative context.',
      'Show changes in posture.',
    ],

    useCards: [
      {
        title: 'Follow Conversations in Motion',
        description:
          'Follow characters as they move and interact within a location. Keeping their expressions, gestures, and immediate surroundings visible allows the conversation and the physical action to develop together.',
        image: 'mfs-conversation.png',
      },
      {
        title: 'Show Focus and Concentration',
        description:
          "Reveal the relationship between a character's expression and the task they are performing. Keeping the face, hands, and relevant objects visible helps the audience understand both the activity and the character's mental involvement.",
        image: 'mfs-concentration.png',
      },
      {
        title: 'Give Gestures Narrative Context',
        description:
          'Include environmental details that give a gesture additional meaning. The surrounding situation can transform an ordinary physical movement into an expression of urgency, affection, uncertainty, or intention.',
        image: 'mfs-gesture.png',
      },
      {
        title: 'Show Changes in Posture',
        description:
          'Keep enough of the body visible to reveal changes in stance, weight distribution, and hand position. These physical adjustments can communicate how a character responds to a situation without interrupting the continuity of the action.',
        image: 'mfs-posture.png',
      },
    ],

    narrative:
      "A medium full shot allows the audience to observe facial expressions alongside posture and hand movements. These physical cues can reinforce or contradict what a character appears to communicate through their face.\n\nThe surrounding environment also provides context, helping the audience understand what influences the character's behavior.",

    moods: [
      {
        title: 'Hesitation',
        description: 'A slight shift in body weight or an unfinished gesture can suggest uncertainty.',
      },
      {
        title: 'Feeling Stuck',
        description: 'A stiff posture and restricted movements can communicate discomfort or an inability to respond.',
      },
      {
        title: 'Relief',
        description: 'Lowered shoulders and relaxed hands can reveal the release of physical and emotional tension.',
      },
    ],

    narrativeConclusion:
      'The effectiveness of this framing comes from keeping these different visual cues available within the same composition.',

    sequence:
      'Use a medium full shot to follow moving conversations, reveal changes in body language, and maintain the source of emotional pressure within the frame.',

    sequencePoints: [
      {
        title: 'Follow a Moving Conversation',
        description:
          'Maintain a connection between dialogue, gestures, and the environment as characters move through a location.',
      },
      {
        title: 'Reveal a Change in Emotional State',
        description:
          "Hold the framing when a change in posture or hand movement alters the meaning of a character's expression.",
      },
      {
        title: 'Maintain the Source of Emotional Pressure',
        description:
          'Keep another character or a relevant environmental element visible when it helps explain the emotional tension.',
      },
    ],

    aiTip:
      'Start with “Medium full shot, framed from roughly the knees up.” Describe the character’s expression, where their hands are, and what changes during the shot. Include the part of the setting that helps the audience interpret the moment.',

    prompt:
      'Medium full shot of a young musician standing backstage at an elegant theater, framed from roughly the knees up. He wears a black concert suit and holds a violin in his left hand and a bow in his right. Through a narrow opening in the stage curtain, the illuminated stage and seated audience are partially visible. He looks toward the stage with a composed expression, but his fingers tighten around the violin’s neck. He takes a slow breath, relaxes his grip, straightens his shoulders, and turns toward the stage entrance. The camera remains stationary at eye level, keeping his face, both hands, and posture clearly visible throughout the shot. Warm stage light contrasts with the cooler backstage lighting, creating a sense of anticipation and quiet determination.',
  },

  {
    slug: 'cowboy-shot',
    name: 'Cowboy Shot',
    abbreviation: 'CS',
    diagram: 'cowboy-shot.png',
    example: 'CS.jpg',

    summary:
      'Frame the character from mid-thigh up to emphasize physical presence, gestures, and anticipation before an action.',

    definition:
      "A cowboy shot (CS) frames a character from approximately mid-thigh to just above their head, keeping the face, torso, hands, and hips visible. Its name originates from Western films, where this composition allowed filmmakers to show a character's expression and their holstered gun within the same frame.\n\nThis framing allows the audience to observe a character's expression while anticipating their next physical action.\n\nThe position of the hands, the orientation of the torso, and the objects within reach can all provide visual clues about what the character is about to do.",

    uses: [
      'Show preparation for an action.',
      'Follow a physical gesture.',
      'Capture a shared reaction.',
      'Emphasize physique and costume.',
    ],

    useCards: [
      {
        title: 'Show Preparation for an Action',
        description:
          "Reveal how a character prepares to act by keeping their hands and relevant objects visible near the waist or hips. The audience can recognize the character's intention before the main movement begins.",
        image: 'cs-preparation.jpg',
      },
      {
        title: 'Follow a Physical Gesture',
        description:
          'Keep the starting position of a gesture and its intended movement within the composition. This is particularly useful when a character reaches for, raises, or interacts with an object positioned near their waist.',
        image: 'cs-gesture.jpg',
      },
      {
        title: 'Capture a Shared Reaction',
        description:
          'Frame several characters together while keeping their expressions, posture, and hand positions readable. Slight differences in their physical responses can reveal how each character experiences the same situation.',
        image: 'cs-reaction.jpg',
      },
      {
        title: 'Emphasize Physique and Costume',
        description:
          'Draw attention to the silhouette of the upper body, including the shoulders, torso, and hips. This framing highlights how clothing fits the character and responds to their posture and movements.',
        image: 'cs-costume.png',
      },
    ],

    narrative:
      'The cowboy shot can create anticipation by allowing the audience to observe the physical signals that precede an action. A poised hand, a slight turn of the torso, or a pause before movement can become an important narrative cue.\n\nThis makes the framing useful for building tension in confrontations, dramatic exchanges, and moments of preparation before a performance.',

    moods: [
      {
        title: 'Confidence',
        description:
          'A steady gaze, relaxed shoulders, and naturally positioned hands can communicate composure and self-assurance.',
      },
      {
        title: 'Defiance',
        description: 'A squared torso and a firm stance can suggest resistance or a refusal to back down.',
      },
      {
        title: 'Threat',
        description:
          'A fixed gaze combined with a hand positioned near a significant object can create a sense of potential danger.',
      },
      {
        title: 'Anticipation',
        description: 'A brief pause before a gesture or movement can draw attention to what is about to happen.',
      },
    ],

    narrativeConclusion:
      'The emotional impact of the cowboy shot often comes from the expectation of an action rather than the action itself.',

    sequence:
      'Use a cowboy shot before a decisive action, at the beginning of a performance, or when returning to a broader physical response.',

    sequencePoints: [
      {
        title: 'Before a Decisive Action',
        description:
          "Hold the framing briefly so the audience can observe the character's physical preparation and anticipate their next move.",
      },
      {
        title: 'At the Beginning of a Performance',
        description:
          "Capture the transition between preparation and execution, keeping the character's posture, hands, and relevant objects visible.",
      },
      {
        title: 'Return to Physical Action',
        description:
          "Reintroduce the character's torso, hands, and hips after concentrating on a smaller detail, allowing the audience to follow a broader physical response.",
      },
    ],

    aiTip:
      'Describe the framing directly in your AI prompt. The phrase “cowboy shot” can lead some generators to add Western elements, such as cowboy hats or holsters. For this shot, use “Frame the character from mid-thigh to just above their head.” For a tighter crop, use “Frame the character from the hips to just above their head.” Specify where the hands and any important objects start, then describe how they move.',

    prompt:
      "Frame a professional tennis player from mid-thigh to just above their head, standing at the baseline of an outdoor tennis court. The player holds a tennis racket beside their right thigh and a tennis ball in their left hand near their waist. They look toward the opposite side of the court, briefly adjust their grip on the racket, and bring both hands forward as they prepare to serve. Hold the moment just before the ball toss. Keep the player's face, shoulders, hips, hands, and racket handle visible throughout the preparation. The camera remains stationary at a slight frontal angle. Late-afternoon sunlight illuminates the player against the softly blurred court and stadium seating.",
  },
  {
    slug: 'medium-shot',
    name: 'Medium Shot',
    abbreviation: 'MS',
    diagram: 'medium-shot.png',
    example: 'MS.jpg',

    summary:
      'Balance facial expressions, upper-body gestures, and environmental context to communicate dialogue and character interactions.',

    definition:
      'A medium shot (MS), also known as a mid shot, frames a character from approximately the waist up. Facial expressions, upper-body posture, arm movements, and gestures remain clearly visible, while a portion of the surrounding environment provides context.\n\nThis framing creates a familiar viewing distance, similar to the way we often observe people during everyday conversations.\n\nThe medium shot is particularly effective for dialogue because it allows the audience to follow both verbal communication and non-verbal responses within the same composition.',

    uses: [
      'Focus on an individual character.',
      'Show both sides of a conversation.',
      'Reveal group relationships.',
      'Capture listening and reactions.',
    ],

    useCards: [
      {
        title: 'Focus on an Individual Character',
        description:
          "Direct the audience's attention toward a single character while preserving their upper-body movements and relevant gestures. This allows physical actions to complement what the character is saying or experiencing.",
        image: 'ms-character.jpg',
      },
      {
        title: 'Show Both Sides of a Conversation',
        description:
          'Frame two characters together to create a medium two-shot. Keeping both participants visible allows the audience to follow the exchange and observe how one character responds while the other is still speaking.',
        image: 'ms-conversation.jpg',
      },
      {
        title: 'Reveal Group Relationships',
        description:
          'Use the positioning, orientation, and reactions of several characters to communicate their relationships. Where people direct their attention can suggest authority, agreement, uncertainty, or disagreement within the group.',
        image: 'ms-group.jpg',
      },
      {
        title: 'Capture Listening and Reactions',
        description:
          'Give the listener visual attention during a conversation. A change in posture, an interrupted gesture, or a developing expression can communicate a response before the character speaks.',
        image: 'ms-reaction.jpg',
      },
    ],

    narrative:
      'The medium shot can communicate a broad range of emotions by keeping facial expressions and upper-body gestures visible together.\n\nThe timing of a gesture is particularly important. A movement that suddenly stops can change the atmosphere of a conversation, while a gesture that precedes a verbal response can reveal how a character is reacting to what they have heard.',

    moods: [
      {
        title: 'Affection',
        description: 'Relaxed posture and small gestures of closeness can communicate warmth and emotional connection.',
      },
      {
        title: 'Awkwardness',
        description: 'An interrupted or unfinished movement can suggest discomfort or uncertainty during an exchange.',
      },
      {
        title: 'Guardedness',
        description:
          'Leaning away or drawing the arms closer to the body can communicate reluctance to engage or reveal personal feelings.',
      },
      {
        title: 'Anger',
        description:
          'Abrupt changes in posture, forceful gestures, and increased physical tension can emphasize emotional escalation.',
      },
    ],

    narrativeConclusion:
      'By preserving both expression and gesture, the medium shot allows the audience to understand not only what characters say, but also how they respond to one another.',

    sequence:
      'Use a medium shot to open a conversation, alternate between speakers and listeners, and maintain important gestures and shared reactions during an exchange.',

    sequencePoints: [
      {
        title: 'Open a Conversation',
        description:
          'Use a medium two-shot to establish the relationship between the participants and introduce the exchange.',
      },
      {
        title: 'Alternate Between Characters',
        description:
          'Shift attention between speakers and listeners as the conversation develops, allowing important reactions to remain visible.',
      },
      {
        title: 'Emphasize a Turning Point',
        description:
          'Adjust the framing when a significant line or reaction requires more attention. Return to the medium shot when gestures or shared responses become important again.',
      },
    ],

    aiTip:
      'Start with “Medium shot, framed from roughly the waist up.” For two characters, use “Medium two-shot” and describe what each person is doing. If an object is part of the exchange, place it where it stays visible alongside their faces.',

    prompt:
      'Medium two-shot of two colleagues sitting across from each other at a small table inside a quiet café, framed from roughly the waist up. One colleague slides a sealed envelope across the table and says, “I thought you should see this.” The other pauses while stirring their coffee, lowers the spoon, and looks toward the envelope before raising their gaze. Keep both faces, upper bodies, hands, and the envelope visible throughout the exchange. The camera remains stationary at a slight side angle, holding both characters in the frame during the brief silence that follows. Soft morning light enters through a nearby window.',
  },

  {
    slug: 'medium-close-up',
    name: 'Medium Close-Up',
    abbreviation: 'MCU',
    diagram: 'medium-close-up.png',
    example: 'MCU.jpg',

    summary:
      'Emphasize facial expressions and emotional reactions while retaining shoulder movements and relevant environmental context.',

    definition:
      'A medium close-up (MCU) frames a character from approximately mid-chest to just above their head. The face becomes the primary focus, while the shoulders and a limited portion of the surrounding environment remain visible.\n\nThis framing makes changes in facial expression, direction of gaze, and upper-body posture easier to recognize without completely separating the character from their surroundings.\n\nThe medium close-up is particularly effective when the audience needs to concentrate on how a character experiences or responds to a moment.',

    uses: [
      'Make a conversation feel personal.',
      'Follow a silent reaction.',
      'Give a reaction context.',
      'Reveal emotional transitions.',
    ],

    useCards: [
      {
        title: 'Make a Conversation Feel Personal',
        description:
          "Bring the audience closer to a character when a conversation becomes more personal or emotionally significant. Reducing the visible surroundings gives greater attention to the speaker's expression and delivery.",
        image: 'mcu-conversation.jpg',
      },
      {
        title: 'Follow a Silent Reaction',
        description:
          'Hold the framing on a character when their response does not require dialogue. Changes in gaze, expression, and shoulder tension can communicate how they are processing what has happened.',
        image: 'mcu-reaction.jpg',
      },
      {
        title: 'Give a Reaction Context',
        description:
          "Retain a recognizable element of the environment that helps the audience interpret the character's emotional response. A limited amount of background information can establish the situation without distracting from the face.",
        image: 'mcu-context.jpg',
      },
      {
        title: 'Reveal Emotional Transitions',
        description:
          "Allow the audience to observe how a character's expression and upper-body posture change over the course of a moment. Holding the framing gives these changes enough time to become meaningful.",
        image: 'mcu-transition.jpg',
      },
    ],

    narrative:
      'The medium close-up creates a stronger sense of proximity to a character. Their gaze, expression, shoulder position, and the environmental details surrounding them can influence how the audience interprets their emotional state.',

    moods: [
      {
        title: 'Intimacy',
        description:
          'A slight forward lean and a gradually developing smile can suggest a private or emotionally significant connection.',
      },
      {
        title: 'Connection',
        description:
          'Returning the gaze toward another person and relaxing the shoulders can communicate acceptance, trust, or understanding.',
      },
      {
        title: 'Vulnerability',
        description:
          'A lowered gaze, inward shoulder movement, and restrained expression can suggest insecurity or emotional exposure.',
      },
      {
        title: 'Isolation',
        description:
          'A distant gaze and motionless posture, contrasted with activity in the background, can suggest emotional separation from the surrounding people or environment.',
      },
    ],

    narrativeConclusion:
      "The medium close-up creates emotional proximity while preserving enough physical and environmental information to give the character's reaction context.",

    sequence:
      "Use a medium close-up when a conversation turns personal, when a listener's reaction becomes important, or when a pause allows an emotional response to register.",

    sequencePoints: [
      {
        title: 'Move Closer When a Conversation Turns Personal',
        description:
          'Give greater attention to an important admission, question, or emotional exchange after the surrounding situation has been established.',
      },
      {
        title: 'Stay on the Listener During an Important Line',
        description:
          "Allow the audience to observe the listener's response while the speaker remains outside the frame.",
      },
      {
        title: 'Hold Through the Following Silence',
        description:
          'Give changes in expression, gaze, and posture sufficient time to register before continuing the sequence.',
      },
    ],

    aiTip:
      'Start with “Medium close-up, framed from mid-chest to just above the character’s head.” Describe the character’s initial expression, what changes during the shot, and which part of the setting should stay visible.',

    prompt:
      'Medium close-up of a young woman sitting backstage after a theater audition, framed from mid-chest to just above her head. An offscreen voice tells her that she has been selected for the lead role. She remains still for a moment, her gaze fixed toward the speaker and her shoulders slightly tense. She lowers her eyes briefly, takes a breath, then looks back up as a restrained smile gradually appears and her shoulders relax. The camera remains stationary at eye level. A dressing-room mirror surrounded by softly illuminated bulbs remains visible in the background, providing context without drawing attention away from her reaction.',
  },

  {
    slug: 'close-up',
    name: 'Close-Up',
    abbreviation: 'CU',
    diagram: 'close-up.png',
    example: 'CU.jpg',

    summary:
      'Direct attention toward facial expressions, subtle emotional reactions, and narratively significant objects.',

    definition:
      "A close-up (CU) frames a character tightly, allowing their face to dominate the composition. The surrounding environment becomes less prominent, directing the audience's attention toward the eyes, mouth, and subtle changes in expression.\n\nAt this distance, small facial movements can reveal important information about what a character is thinking or feeling.\n\nBy holding the framing as a reaction develops, filmmakers can encourage the audience to experience a moment from the character's emotional perspective.",

    uses: [
      'Reveal a realization.',
      'Give news time to land.',
      'Highlight an important object.',
      'Break the fourth wall.',
    ],

    useCards: [
      {
        title: 'Reveal a Realization',
        description:
          'Capture the moment a character recognizes or understands something significant. Begin the shot before the realization occurs so the audience can observe how their expression changes as they process the information.',
        image: 'cu-realization.jpg',
      },
      {
        title: 'Give News Time to Land',
        description:
          "Remain on a character's face after they receive important information. Allowing a brief pause before their response gives the audience time to observe the emotional impact of the news.",
        image: 'cu-news.jpg',
      },
      {
        title: 'Highlight an Important Object',
        description:
          'Bring a meaningful object into visual prominence when the audience needs to recognize its presence or condition. Isolating it from the surrounding environment can communicate information or establish its narrative importance.',
        image: 'cu-object.jpg',
      },
      {
        title: 'Break the Fourth Wall',
        description:
          'Create a direct connection with the audience by having a character deliberately look into the camera lens. The close framing makes this change in eyeline more personal, particularly when the character acknowledges or addresses the viewer.',
        image: 'cu-fourth-wall.jpg',
      },
    ],

    narrative:
      "The emotional effect of a close-up depends not only on the character's expression but also on how long the shot is held. A brief close-up can capture an immediate reaction, while a longer hold gives the audience time to interpret the character's feelings or anticipate their response.",

    moods: [
      {
        title: 'Intimacy',
        description:
          'A soft expression, attentive gaze, and gradually emerging smile can create a sense of personal connection.',
      },
      {
        title: 'Relief',
        description:
          'A relaxing jaw, softened expression, and visible exhalation can communicate the release of emotional tension.',
      },
      {
        title: 'Tension',
        description: 'A fixed gaze, pressed lips, and a delayed response can suggest conflict or uncertainty.',
      },
      {
        title: 'Discomfort',
        description:
          "Holding a character's gaze through an unexpectedly long silence can intensify the awkwardness of a moment.",
      },
    ],

    narrativeConclusion:
      'The duration of the close-up influences how deeply the audience engages with the reaction and how much time they have to interpret its meaning.',

    sequence:
      "Use a close-up at an important turning point, during a meaningful pause, or to connect a significant object with a character's emotional reaction.",

    sequencePoints: [
      {
        title: 'Cut In for a Turning Point',
        description:
          "Introduce a close-up when unexpected information, a discovery, or an important line changes the character's understanding of a situation.",
      },
      {
        title: 'Stay on the Face Through a Pause',
        description: 'Maintain the framing when a silent reaction carries the emotional significance of the moment.',
      },
      {
        title: 'Connect an Object with a Reaction',
        description:
          "Show an important object before cutting to the character's face. The object establishes what they see, while their reaction reveals what it means to them.",
      },
    ],

    aiTip:
      'Start with “Close-up, with the character’s face filling most of the frame.” Choose the exact moment you want to capture, then describe the character’s gaze, expression, and lighting.',

    prompt:
      'Close-up of an elderly man looking at an old family photograph held just below the frame, with his face filling most of the image. His gaze remains lowered, and his expression is initially still and thoughtful. After a brief pause, the corners of his mouth rise into a restrained smile while his eyes gradually become moist. He takes a quiet breath and continues looking at the photograph. The camera remains stationary at eye level, maintaining sharp focus on his eyes and subtle facial movements. Warm afternoon light from a nearby window reveals the natural texture of his skin, while the room behind him remains softly blurred.',
  },

  {
    slug: 'extreme-close-up',
    name: 'Extreme Close-Up',
    abbreviation: 'ECU',
    diagram: 'extreme-close-up.png',
    example: 'ECU.jpg',

    summary:
      'Isolates a small detail to emphasize emotion, reveal clues, or give significance to subtle physical changes.',

    definition:
      'An extreme close-up (ECU) isolates a small detail so it dominates the frame. It might show a single eye, lipstick touching someone’s lips, or a drop of sweat running down a temple. At this scale, a tiny movement or mark can carry the meaning of the shot.\n\nFilmmakers use an extreme close-up to direct our attention to something we might otherwise miss. A strand of hair on a jacket becomes a possible clue the moment the camera singles it out. Holding the shot can build suspense by giving us time to wonder whose hair it is or how it got there.\n\nThe same framing can also be used as an insert shot to make specific information easy to read, such as a date, a number, or a warning light.',

    uses: ['Reveal a clue.', 'Make information readable.', 'Signal a problem.', 'Show a tiny change.'],

    useCards: [
      {
        title: 'Reveal a Clue',
        description:
          'Isolate a distinctive detail and a small area of surrounding texture. A strand of hair on a jacket becomes a possible clue when the camera singles it out.',
        image: 'ecu-clue.jpg',
      },
      {
        title: 'Make Information Readable',
        description:
          'Frame the exact text or digits the audience needs to recognize, such as a phone number appearing one digit at a time.',
        image: 'ecu-information.jpg',
      },
      {
        title: 'Signal a Problem',
        description:
          'Draw attention to a small physical sign that something may be wrong, such as a drop of sweat running down a character’s temple.',
        image: 'ecu-warning.jpg',
      },
      {
        title: 'Show a Tiny Change',
        description:
          'Capture a detail at the instant it moves or changes. Even a subtle movement of the eye or a change in pupil size can become clearly visible.',
        image: 'ecu-change.png',
      },
    ],

    narrative:
      'An extreme close-up can concentrate an emotion in one part of the face. Choose the detail that best expresses what the character is feeling. A tear gathering at the corner of an eye gives us time to register the emotion as it builds. A trembling lip can make the pause before a character speaks feel tense.',

    moods: [
      {
        title: 'Intimacy',
        description: 'A small change at the corner of the mouth as a smile begins to form.',
      },
      {
        title: 'Vulnerability',
        description: 'Moisture gathering in a single eye as a tear catches the light.',
      },
      {
        title: 'Tension',
        description: 'A slight, repeated movement, such as a trembling lower lip.',
      },
      {
        title: 'Suspense',
        description: 'A gesture held just before an important action takes place.',
      },
    ],

    sequence:
      'Establish the subject before isolating a meaningful detail. Hold the shot long enough for the audience to recognize it, then follow it with a reaction when necessary.',

    sequencePoints: [
      {
        title: 'Establish the Subject, Then Isolate the Detail',
        description:
          'Introduce the subject before cutting to an extreme close-up of the particular detail that becomes important.',
      },
      {
        title: 'Hold Long Enough for the Audience to Recognize It',
        description:
          'A number or a line of text needs time to register. A visual clue can stay on screen a little longer if you want viewers to wonder what it means.',
      },
      {
        title: 'Follow the Detail with a Reaction',
        description: 'Cut to the character’s face when their response tells us why the detail matters to them.',
      },
    ],

    aiTip:
      'Start with “Extreme close-up of…” and name the exact detail you want to show. Describe how much of the surrounding area is visible, where the light falls, and what should be in sharp focus.',

    prompt:
      'Extreme close-up of a character’s ear as they use their superhuman hearing. The ear fills most of the frame, with just a sliver of skin and hair visible along the edge. Faint, translucent ripples in the air converge toward the ear from beyond the frame, suggesting the character has picked up a distant sound. Soft side lighting defines the contours of the ear and keeps them clearly visible.',
  },
];
