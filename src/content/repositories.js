export const githubRepositoriesUrl = 'https://github.com/Adithyan1809?tab=repositories';

// Public repository snapshot. Preserve GitHub's spelling in the name and link.
const entries = [
  ['ResearchPilot', 'AI & research', 'ResearchLens, a scientific literature assistant with two-stage retrieval and streamed answers.'],
  ['NEXORA', 'AI & research', 'Enterprise AI project.'],
  ['ml-house-classification', 'Data & ML', 'Classifies home valuation tiers with scikit-learn and XGBoost, with a Streamlit dashboard and a FastAPI service.'],
  ['IronLock', 'Tools', 'Network security project.'],
  ['AI-Job-Application-Assistant', 'AI & research', 'Job discovery and application tracking with a Streamlit interface and browser-assisted research.'],
  ['Tripsy', 'AI & research', 'Travel research assistant for itineraries, accommodation research, and trip budgets.'],
  ['Adi-Experience', 'Web & apps', 'Personal site built with React and TypeScript, with editorial photography and an ambient soundtrack.'],
  ['biolink', 'Web & apps', 'Full-stack profile hub with a guestbook and GitHub and Spotify integrations.'],
  ['AI-Driven-Fire-Evacuation-Digital-Twin', 'AI & research', 'Digital twin framework for forecasting fire hazards and evaluating evacuation routes.'],
  ['StreamSense', 'AI & research', 'Streamlit project for asking questions about YouTube video transcripts.'],
  ['zomato-ai-data-engineering-project', 'Data & ML', 'Food-delivery analytics pipeline using S3, Snowflake, dbt, Airflow, and Streamlit.'],
  ['customer-lifetime-value-churn-segmentation', 'Data & ML', 'Customer segmentation, lifetime-value prediction, and churn classification for e-commerce.'],
  ['Demand-Forecasting', 'Data & ML', 'Benchmarks demand forecasting models and examines stockout prevention and promotion ROI.'],
  ['NexusAI', 'AI & research', null],
  ['ResearchMind-AI', 'AI & research', null],
  ['VisageAI', 'AI & research', 'Real-time face recognition and attendance system built with InsightFace, FastAPI, and Next.js.'],
  ['Portfolio', 'Web & apps', 'Source for this engineering portfolio, including project case studies, writing, and the AI Lab.'],
  ['Adithyan1809.github.io', 'Web & apps', 'GitHub Pages repository for the account.'],
  ['ResumePilot', 'AI & research', 'Career platform for resume tailoring, ATS analysis, and interview preparation.'],
  ['Smart-Expense-System', 'Web & apps', 'Expense management project.'],
  ['StudyTracker', 'Web & apps', 'Django and PostgreSQL app for organizing subjects, tracking tasks, and monitoring deadlines.'],
  ['Java-PBL-Project', 'Tools', 'Java and Jsoup web crawler that extracts links and saves the results to a file.'],
  ['Roadmap_for_android_developement', 'Learning & profile', 'A staged roadmap for planning, building, and testing an Android app.'],
  ['learn_android_development_using_examples', 'Learning & profile', 'Notes on native Android and cross-platform mobile development.'],
  ['Portfolio-Using-JS', 'Learning & profile', 'JavaScript portfolio starter for GitHub Codespaces and Copilot.'],
  ['skills-introduction-to-github', 'Learning & profile', 'GitHub Skills introduction course repository.'],
  ['introduction-to-github', 'Learning & profile', 'Introductory GitHub course repository.'],
  ['learn_C_using_examples', 'Learning & profile', 'Practice repository for learning C.'],
  ['Landing-Page', 'Web & apps', 'Landing page project.'],
  ['Calculator', 'Web & apps', 'Calculator project.'],
  ['Adithyan1809', 'Learning & profile', 'GitHub profile README.'],
];

export const repositories = entries.map(([name, category, description]) => ({
  name,
  category,
  description,
  url: `https://github.com/Adithyan1809/${name}`,
}));

export const repositoryCategories = ['AI & research', 'Data & ML', 'Web & apps', 'Tools', 'Learning & profile'];

export function filterRepositories(query, category) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  return repositories.filter((repository) => {
    if (category && repository.category !== category) return false;

    const searchable = [repository.name.replace(/[-_]/g, ' '), repository.name, repository.description, repository.category]
      .join(' ')
      .toLowerCase();

    return terms.every((term) => searchable.includes(term));
  });
}
