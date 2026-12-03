/**
 * Descriptions for repositories that have none on GitHub, drafted from each
 * repo's README. Used only when GitHub's own description is empty, so
 * writing one on GitHub (and running `npm run repos`) makes the entry here
 * redundant.
 */
export const repoDescriptions: Record<string, string> = {
  resume:
    "The LaTeX source of my résumé; every push rebuilds the PDF with tectonic and publishes it to GitHub Pages.",
  "superfinz-gig":
    "SuperFinz turns irregular gig income into a money plan that protects upcoming bills and work costs, then shows what is safe to spend.",
  agentslash:
    "AI voice sales agent for Indian real estate that answers enquiry calls, qualifies buyers and books site visits.",
  "rag-playground":
    "A small, commented RAG demo: local embeddings, an in-memory vector store and Groq-hosted Llama answering from pasted text with citations.",
  "cheatsheets-md-website":
    "A Docusaurus site of searchable web development cheatsheets covering HTML, CSS, JavaScript, React, Next.js, Git and more.",
  "remotion-overlay":
    "Tracks toy race cars in video with YOLOv8 and renders an F1-style leaderboard overlay from the lap data with Remotion.",
  nexgenbnp: "The website for NEXGEN Builders & Promoters, a construction and real estate firm, built with Next.js.",
  "ganesh-chaturthi-chatbot":
    "G.O.A.T Bot lets you talk to Lord Ganesha by text or voice in 11+ Indian languages, using Whisper, Gemini and Edge TTS.",
  preploot:
    "PrepLoot is a gamified exam-prep platform that generates quizzes from YouTube videos and documents, with leaderboards and a RAG chatbot.",
  "maze-engine-and-path-analyzer":
    "A C++ terminal maze engine that generates and solves mazes with BFS and Dijkstra, compares paths and has an ncurses game mode.",
  "refile-backend":
    "FastAPI backend for refile: stores user uploads and uses LangChain and Mistral to turn plain prompts into ffmpeg-style media commands.",
  "quiz-generation-for-preploot":
    "A Flask service for PrepLoot that generates quizzes and notes from uploaded PDFs, DOCX files and YouTube transcripts.",
  "udaan-fest":
    "The website for UDAAN'25, a student career-development fest at IIITDM Kancheepuram, built with React and Vite.",
  "auramarket-genai":
    "AuraMarket rebuilds a broken static shop as a React and Express e-commerce app; won 1st prize at the Igniters GenAI Hackathon.",
  "tech-affairs-iiitdm-landingpage":
    "A static HTML/CSS landing page for the Technical Affairs team at IIITDM Kancheepuram, with a clubs page.",
  "igniters-hackathon-cp-submission":
    "C++ solutions for the Igniters competitive programming hackathon at IIITDM Kancheepuram, where it won 1st place.",
  "igniters-hackathon-ui-ux-submission": "A Figma design submitted to the Igniters UI/UX hackathon at IIITDM Kancheepuram.",
  calculator: "MagiCalc, a basic calculator in plain HTML, CSS and JavaScript.",
  "yashvanthsankar.github.io": "My earlier personal site, a static HTML/CSS/JS page with an intro and a projects list.",
};
