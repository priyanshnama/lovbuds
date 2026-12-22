// The signup questions, used by both the page (join.js) and the save function.
// Each one is single choice. The answer is stored as the option's text.
export const QUESTIONS = [
  {
    id: "q1",
    text: "What's your relationship story so far?",
    options: [
      "Never been in love or a relationship.",
      "Experienced love but went through heartbreak.",
      "Been in a relationship that ended.",
      "Experienced multiple relationships.",
      "Never found someone I genuinely connected with.",
    ],
  },
  {
    id: "q2",
    text: "What are you genuinely looking for here?",
    options: [
      "A lifelong partner.",
      "A meaningful emotional connection.",
      "Friendship that could grow into something more.",
      "Someone who understands me beyond the surface.",
      "Open to seeing where things go.",
    ],
  },
  {
    id: "q3",
    text: "How emotionally available are you right now?",
    options: [
      "Completely ready to build something meaningful.",
      "Open to love, but want to take things slowly.",
      "Still carrying some emotional baggage.",
      "Unsure, but willing to explore.",
      "Just looking to meet new people.",
    ],
  },
  {
    id: "q4",
    text: "What's your biggest relationship fear?",
    options: [
      "Being cheated on or betrayed.",
      "Being abandoned after getting attached.",
      "Giving more than I receive.",
      "Losing my individuality.",
      "Being with someone who doesn't understand me.",
    ],
  },
  {
    id: "q5",
    text: "When you genuinely like someone, how do you behave?",
    options: [
      "I make my intentions clear.",
      "I invest time and consistent effort.",
      "I take time to express my feelings.",
      "I become emotionally attached quickly.",
      "I prefer letting things develop naturally.",
    ],
  },
  {
    id: "q6",
    text: "What does loyalty mean to you?",
    options: [
      "Being committed emotionally and physically.",
      "Being honest, even when the truth is uncomfortable.",
      "Standing by each other through difficult times.",
      "Maintaining boundaries and respecting the relationship.",
      "All of the above.",
    ],
  },
  {
    id: "q7",
    text: "How do you handle emotional conflicts?",
    options: [
      "Communicate and resolve things together.",
      "Need space before having a conversation.",
      "Tend to overthink and withdraw.",
      "Find it difficult to express what's bothering me.",
      "Prefer addressing things immediately rather than letting them build up.",
    ],
  },
  {
    id: "q8",
    text: "What would make you choose someone and stay?",
    options: [
      "Emotional maturity and understanding.",
      "Consistency between words and actions.",
      "Trust, loyalty and transparency.",
      "Intellectual compatibility and shared values.",
      "Feeling accepted without pretending to be someone else.",
    ],
  },
];

export const GENDERS = ["Woman", "Man", "Non-binary"];
export const MIN_AGE = 18;
export const MAX_AGE = 30;
