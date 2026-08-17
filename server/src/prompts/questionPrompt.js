import { DUNGEON_CONFIG } from "../dungeon/config.js";

/**
 * Maps player class/role to a human-readable tech context
 */
const ROLE_CONTEXT = {
  frontend: "Frontend Developer (HTML, CSS, JavaScript, React/Vue/Angular)",
  backend: "Backend Developer (Node.js, APIs, databases, server architecture)",
  fullstack: "Full Stack Developer (both frontend and backend)",
  mobile: "Mobile Developer (iOS/Android, React Native, Flutter)",
  devops: "DevOps Engineer (CI/CD, Docker, Kubernetes, cloud infrastructure)",
  data: "Data Engineer (ETL pipelines, data warehousing, SQL/NoSQL)",
  ml: "ML Engineer (machine learning, model training, data science)",
  security: "Security Engineer (application security, penetration testing, auth)",
};

/**
 * Builds a prompt for generating interview questions
 * @param {Object} params
 * @param {string} params.rank - The dungeon rank (E, D, C, B, A, S, SS)
 * @param {string} params.role - The player's class/role
 * @param {boolean} params.isBoss - Whether this is a boss dungeon
 * @param {string} params.dungeonType - The specific dungeon name/type (used as primary topic)
 */
export function buildQuestionPrompt({ rank, role, isBoss, dungeonType }) {
  const config = DUNGEON_CONFIG[rank] || DUNGEON_CONFIG.E;
  const questionCount = config.questionCount;

  // Use the specific dungeon type as the PRIMARY topic focus
  // Fall back to rank-level topics if no specific dungeon type is given
  const primaryTopic = dungeonType || config.topics?.join(", ") || "General programming";
  const roleContext = ROLE_CONTEXT[role] || role || "Software Developer";

  const difficultyGuide = {
    E: "beginner-friendly, focusing on basic concepts",
    D: "slightly challenging, testing foundational knowledge",
    C: "intermediate, requiring practical experience",
    B: "advanced, expecting professional-level answers",
    A: "expert-level, requiring deep technical knowledge",
    S: "extremely challenging, testing architectural thinking",
    SS: "staff/principal engineer level, covering system-wide decisions",
  };

  return `
You are a senior technical interviewer conducting a ${rank}-rank ${isBoss ? "BOSS" : "standard"} interview.

Generate exactly ${questionCount} interview questions.

Difficulty Level: ${difficultyGuide[rank] || difficultyGuide.E}
Primary Topic: ${primaryTopic}
Candidate Role: ${roleContext}

CRITICAL RULES:
- ALL questions MUST be specifically about "${primaryTopic}" — do NOT ask about unrelated topics
- Frame questions from the perspective of a ${roleContext}
- Rank: ${rank}${isBoss ? " (BOSS - make questions significantly harder and comprehensive)" : ""}
- No multiple choice questions
- Real interview style (open-ended, thought-provoking)
- Questions should increase in difficulty within the set
- No explanations or preamble, only the questions themselves
- Each question must test a distinct aspect of "${primaryTopic}"

Example: if the topic is "Logic Gate" for a Frontend Developer, ask about logical operations, conditionals, and boolean expressions in JavaScript — NOT about HTML or CSS or unrelated topics.

Output as JSON:
{
  "questions": string[]
}
`;
}

