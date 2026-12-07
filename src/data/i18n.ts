import { BilingualText, Language } from '../types/cyber';

export const t = (text: BilingualText, lang: Language): string => text[lang];

export const UI_COPY = {
  brand: 'Gaashaan Cyber Range',
  nav: {
    home: { so: 'Bogga Hore', en: 'Home' },
    overview: { so: 'Manhajka', en: 'Curriculum' },
    network: { so: 'Shabakadda', en: 'Network Lab' },
    webapp: { so: 'Web & SQLi', en: 'Web Exploits' },
    siem: { so: 'Difaac & SIEM', en: 'SOC & SIEM' },
    phishing: { so: 'Phishing', en: 'Phishing' },
    crypto: { so: 'Sirta & TLS', en: 'Crypto' },
    capstone: { so: 'Howlgal Buuxa', en: 'Capstone' },
  },
  primaryCta: { so: 'Bilow Tababarka', en: 'Start Practice' },
  resumeCta: { so: 'Sii Wad Layliga', en: 'Resume Lab' },
  workspace: {
    languageLabel: { so: 'Luqadda', en: 'Language' },
    resetProgress: { so: 'Dib u bilow', en: 'Reset Progress' },
    objectivesCompleted: { so: 'Hadafyada la dhameeyay', en: 'Objectives Completed' },
    labsCleared: { so: 'Qaybaha la xalliyay', en: 'Solved Labs' },
    backToOverview: { so: 'Ku laabo Manhajka', en: 'Back to Curriculum' },
    rankLabel: { so: 'Darajada', en: 'Rank' },
    xpLabel: { so: 'Dhibcaha XP', en: 'Total XP' },
    streakLabel: { so: 'Xiriirka Maalinlaha', en: 'Daily Streak' },
    daysUnit: { so: 'Maalmood', en: 'Days' },
  },
  flagBox: {
    title: { so: 'Gudbi Calanka Sirta ah (Submit Flag)', en: 'Submit Lab Flag' },
    placeholder: 'GAASHAAN{...}',
    submitBtn: { so: 'Xaqiiji Calanka', en: 'Submit Flag' },
    getHint: { so: 'Hel Tusaale', en: 'Get Hint' },
    hintRevealed: { so: 'Tusaalaha La Furay', en: 'Hint Unlocked' },
    completedLabel: { so: 'Waa La Xalliyay · COMPLETED', en: 'Solved · COMPLETED' },
    invalidFlag: {
      so: 'Calanku ma saxna. Hubi qaabka GAASHAAN{...} kana raadi natiijada layliga.',
      en: 'Incorrect flag. Verify the GAASHAAN{...} format and inspect the lab output.',
    },
    celebrateTitle: {
      so: 'Hambalyo! Calanka Waa La Xaqiijiyay!',
      en: 'Flag Captured! Lab Completed!',
    },
  },
  overview: {
    kicker: {
      so: 'Goobta Tababarka Amniga Internetka · Red Team & Blue Team',
      en: 'Interactive Cybersecurity Practice Range · Red & Blue Team',
    },
    headline: {
      so: 'Baro oo ku tababaro difaaca iyo weerarka nidaamyada casriga ah.',
      en: 'Practice offensive discovery and defensive incident response in live sandboxes.',
    },
    subhead: {
      so: 'Ku shaqee terminal Linux dhab ah, baar log-yada SIEM, jebi oo hagaaji daldaloolada SQL Injection & XSS, baar iimeelaha Phishing-ka, fur sirta Crypto, kuna guuleyso howlgalka ugu dambeeya.',
      en: 'Operate an interactive Linux terminal, hunt live SIEM threats, exploit and patch SQLi/XSS vulnerabilities, inspect malicious email headers, crack hashes & ciphers, and defeat the Capstone Boss machine.',
    },
    launchFirst: { so: 'Fur Lab-ka 1aad', en: 'Open First Lab' },
    jumpCapstone: { so: 'Howlgalka Boss-ka', en: 'Open Boss Capstone' },
    curriculumTitle: {
      so: '6 Qaybood oo Tababar Toos ah',
      en: 'Six Hands-On Practice Modules',
    },
    curriculumSub: {
      so: 'Qayb kasta waxay leedahay qalab shaqeynaya, tusaalayaal (Hints), iyo calan GAASHAAN{...} ah.',
      en: 'Every module pairs an interactive technical workbench with hints, verifiable objectives, and a GAASHAAN{...} flag.',
    },
    statusCleared: { so: 'La Dhameeyay', en: 'Completed' },
    statusInProgress: { so: 'Socda', en: 'In Progress' },
    statusReady: { so: 'Diyaar', en: 'Ready' },
    openModule: { so: 'Fur Qaybtan', en: 'Open Module' },
  },
};
