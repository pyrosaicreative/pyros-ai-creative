export interface CourseLesson {
  number: string;
  title: string;
  videoId: string;
  thumbnail: string;
  description: string;
}

export const lessons: CourseLesson[] = [
  {
    number: '01',
    title: 'Introduction to Visual Storytelling',
    videoId: 'wZ0bl99-bXQ',
    thumbnail: '/images/tutorials/lesson1.png',
    description:
      'Discover how cinema communicates through shots, scenes, sequences, and acts. Explore the four fundamental elements of cinematic storytelling — mise-en-scène, cinematography, sound, and editing — and learn how they work together to create meaning and guide the viewer’s experience.',
  },
  {
    number: '02',
    title: '9 Camera Shot Sizes and When to Use Them',
    videoId: 'ptiDRX7W7DY',
    thumbnail: '/images/tutorials/lesson2.png',
    description:
      'Explore the nine essential camera shot sizes, from extreme wide shots to extreme close-ups. Learn how framing influences storytelling, directs the viewer’s attention, and communicates emotions and relationships between characters. Discover how to apply these techniques when creating cinematic scenes with AI.',
  },
  {
    number: '03',
    title: '11 Camera Angles and When to Use Them',
    videoId: 'RPqEXgB__s8',
    thumbnail: '/images/tutorials/lesson3.png',
    description:
      'Discover 11 essential camera angles and how they influence the way audiences perceive characters, actions, and environments. Learn how camera position can communicate power, vulnerability, tension, and perspective, and how to choose effective angles when directing AI-generated cinematic scenes.',
  },
];
