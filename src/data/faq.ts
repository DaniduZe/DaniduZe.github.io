export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-is-danidu',
    question: 'Who is Danidu Sennath (Danidu Sennath Kawudupitiya)?',
    answer:
      'Danidu Sennath Kawudupitiya is a Software, IoT, Robotics & AI Engineer based in Ginigathhena, Central Province, Sri Lanka. He is pursuing a BTech in Electronics at SLTC, holds a Higher National Diploma and Diploma in Software Engineering from NIBM (Sri Lanka), and previously worked in IoT Product Development and as an Associate Software & IoT Developer at OREL Corporation.',
  },
  {
    id: 'freelance-services',
    question: 'What freelance engineering services do you offer?',
    answer:
      'I deliver end-to-end systems across five engineering layers (L1–L5): electronics & hardware prototyping, ESP32/FreeRTOS/MQTT embedded firmware, autonomous robotics & sensor fusion, full-stack web and cross-platform mobile software, and edge computer vision or LLM agent integrations.',
  },
  {
    id: 'core-stack',
    question: 'Which microcontrollers, sensors, and software stacks do you specialize in?',
    answer:
      'I specialize in hardware and edge stacks including ESP32, NodeMCU (ESP8266), Raspberry Pi 4, Arduino, FreeRTOS, YDLIDAR, INA219, ultrasonic/IR sensors, and MediaPipe — paired with cloud and application stacks including TypeScript, Python, C/C++, React, React Native (Expo), Flutter, Node.js/Express, MQTT/HiveMQ, WebSockets, PostgreSQL (Supabase with Row-Level Security), MongoDB Time-Series, and AWS.',
  },
  {
    id: 'remote-collaboration',
    question: 'Do you collaborate remotely with international clients?',
    answer:
      'Yes. Working from Sri Lanka (GMT+5:30), I collaborate remotely with international teams and startups across embedded firmware, IoT telemetry platforms, robotics prototypes, AI applications, and full-stack software via email, GitHub, LinkedIn, and WhatsApp.',
  },
  {
    id: 'open-source-writing',
    question: 'Where can I review your open-source code and technical writing?',
    answer:
      'You can explore my 20 public repositories on GitHub at github.com/DaniduZe, inspect full system architecture breakdowns in the case study pages on this portfolio, and read developer walkthroughs such as the PayHere × React Native SDK integration guide on medium.com/@danidusennath.',
  },
  {
    id: 'start-project',
    question: 'How do I start a project or download your resume?',
    answer:
      'You can download my PDF resume directly from the navigation bar or Journey section (/Danidu-Sennath-Resume.pdf), send an email to danidusennath@gmail.com, use the on-page inquiry composer, or reach out via LinkedIn (in/danidu-sennath) or WhatsApp (+94 76 435 7415).',
  },
];
