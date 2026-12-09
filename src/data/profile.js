// All site content lives here. Every fact comes from the GitHub profile/repos, the research files, or the resume.
// Edit this file to update the site; repo stars / languages / dates come from github.json at build time.

export const profile = {
  name: 'Rishabh Kothari',
  initials: 'RK',
  roles: ['AI/ML Engineer', 'Agentic AI Builder', 'Python & Rust Developer', 'Mechatronics Engineer'],
  tagline:
    'Mechatronics engineer building machine learning, LLM agents and data systems for real operations: banks, warehouses, fleets and factories.',
  status: 'Open to AI/ML · Applied AI · FDE roles',
  location: 'Jaipur, Rajasthan, India',
  email: 'rishabhkothari898@gmail.com',
  github: 'https://github.com/Rishabh-Kothari-tech',
  linkedin: 'https://www.linkedin.com/in/kothari-rishabhh/',
  resume: '/resume/Rishabh_Kothari_Resume.pdf',
}

export const highlights = [
  { label: 'Published patent', value: 'IN 202611122327 A', note: 'AI strategy recommendation system · co-inventor', href: '#research' },
  { label: 'Research papers', value: '2 papers', note: 'Springer CCIS (first author) · IJCACI 2026', href: '#research' },
  { label: 'IIT Gandhinagar', value: 'PG Diploma', note: 'AI-ML & Agentic AI Engineering', href: '#journey' },
  { label: 'Revolt Motors', value: 'EV R&D', note: 'Graduate Engineer Trainee · 6 months', href: '#journey' },
]

// Filter pills, built from the repos' real languages and topics.
export const categories = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'nlp', label: 'NLP' },
  { id: 'agents', label: 'LLMs & Agents' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'systems', label: 'Rust & Systems' },
  { id: 'data', label: 'Data & Analytics' },
]

export const projects = [
  {
    id: 'triage',
    repo: 'support-inbox-triage',
    title: 'Support Inbox Triage',
    kicker: 'NLP · cost-sensitive ML · team build',
    status: 'In progress',
    period: 'Dec 2026',
    categories: ['ml', 'nlp'],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'TF-IDF', 'Banking77'],
    summary:
      "Routes each message in a digital bank's support inbox to one of 7 queues, or to a person, so fraud never waits in the wrong queue.",
    metric: 'Baseline to beat: keyword router misroutes 23.3% and costs Rs 66,518 per 1,000 messages',
    caseStudy: {
      context:
        'IIT Gandhinagar build (cohort 2). The bank and all rupee figures are an invented teaching case; the data is the public Banking77 set (10,003 messages, 77 intents) plus CLINC150 out-of-scope messages.',
      problem:
        "About 40,000 messages a week reach the inbox. The bank's keyword router automates 71.3% of them but misroutes 23.3% and lets 45 of 119 fraud messages wait in a non-fraud queue, which costs more than reading every message by hand (Rs 12,000 per 1,000).",
      approach: [
        'Map 77 intents to 7 queues plus a HUMAN option with a confidence threshold.',
        'Compare the keyword router, TF-IDF + logistic regression and a PyTorch model against the client\'s five cost and safety terms.',
        'Track every choice in a decision log with the numbers that decided it.',
      ],
      role:
        'I own the data foundation: a leak-free, intent-stratified split (8,508 train / 1,595 validation, seed 42), the leak checks against the frozen test, and the error sheet of the most confident misroutes.',
      outcome: 'Work in progress: final frozen-test results are not published yet.',
    },
  },
  {
    id: 'marketlane',
    repo: 'marketlane-service-recovery',
    title: 'MarketLane Service Recovery',
    kicker: 'Leakage-safe modelling · statistics',
    period: 'Nov 2026',
    categories: ['ml', 'data'],
    stack: ['Python', 'pandas', 'NumPy', 'Logistic regression', 'Chi-square / ANOVA'],
    summary:
      'Predicts which customers of an online retailer will buy next month, so a 900-call recovery team spends its slots where they matter.',
    metric: 'Holdout ROC-AUC 0.654 vs 0.571 for the rule baseline',
    media: { src: 'https://raw.githubusercontent.com/Rishabh-Kothari-tech/marketlane-service-recovery/main/er_diagram.png', alt: 'Entity-relationship diagram of the 10 source tables' },
    caseStudy: {
      context: 'Individual assignment, IIT Gandhinagar PG Diploma (week 8). Synthetic data for an Indian online retailer.',
      problem:
        'The service-recovery team can contact up to 900 customers a month and picks them with simple issue-based rules. Customers lapse after late deliveries, poor support and low app engagement.',
      approach: [
        'Built a customer × month table (79,470 rows) from 10 raw relational tables, using only events before 00:00 on day 1 of each month.',
        'Tested hypotheses with cohort tables, chi-square and ANOVA.',
        'Trained an interpretable logistic regression (MLE, Newton\'s method) on a strictly chronological split; Oct–Dec 2025 held out untouched.',
      ],
      role: 'Sole author: problem framing, feature pipeline, statistics, model and two-page business summary.',
      outcome:
        'ROC-AUC 0.654 vs 0.571 on holdout. Each late delivery multiplies the odds of buying by 0.48. At the same cost, the model-assisted list covers Rs 4.19 crore of past sales vs Rs 2.97 crore for the issue-only list (+41%).',
    },
  },
  {
    id: 'amr',
    repo: 'warehouse-amr-ros2',
    title: 'Warehouse AMR with an on-device LLM agent',
    kicker: 'Robotics · agentic AI · v1.0.0',
    period: 'Nov 2026',
    categories: ['robotics', 'agents', 'ml'],
    stack: ['ROS 2 Jazzy', 'Nav2', 'SLAM Toolbox', 'Webots', 'Qwen 2.5 3B', 'Python'],
    summary:
      'A differential-drive warehouse robot that turns plain-English orders into validated missions, running fully on a laptop GPU with a free 3B model.',
    metric: '10/10 on a fresh held-out set · 0 unsafe actions',
    media: { src: 'https://raw.githubusercontent.com/Rishabh-Kothari-tech/warehouse-amr-ros2/main/docs/media/demo.gif', alt: 'Recorded mission: order parsed, pick-ups sequenced, robot drives the route' },
    caseStudy: {
      context: 'IIT Gandhinagar PG Diploma, Forward Deployed Engineering track.',
      problem:
        'Let warehouse staff give a robot orders in plain English without ever letting a language model move the robot directly.',
      approach: [
        'Webots warehouse (12 × 10 m, 6 rack bays) with SLAM Toolbox mapping (3 cm drift over a 45 m lap), AMCL and Nav2 with time-to-collision braking.',
        'Hybrid agent: grammar-constrained JSON intent from Qwen 2.5 3B, grounding verifiers on every slot, retry-with-feedback and refuse-and-ask.',
        'Exact branch-and-bound pickup-and-delivery optimiser on Nav2 path lengths, plus a live ops dashboard and decision log.',
      ],
      role: 'Built end to end: simulation, navigation, mission layer, agent, benchmark and dashboard.',
      outcome:
        'Hybrid agent: 11/12 dev, 9/10 held-out v1, 10/10 fresh held-out v2, 0 unsafe actions (keyword baseline 3/10 on v2; free-form tool loop 4 unsafe). The optimiser drives 22–51% less than one-at-a-time.',
    },
  },
  {
    id: 'fleetpulse',
    repo: null,
    private: true,
    title: 'FleetPulse',
    kicker: 'Full-stack product · LLM advisor',
    period: 'Nov 2026',
    categories: ['agents', 'data'],
    stack: ['TypeScript', 'React', 'Leaflet', 'Claude / Gemini APIs', 'PWA'],
    summary:
      'Fleet operations app for a 40-truck dry fly-ash transport fleet: live India GPS map, utilisation metrics, tyre lifecycle graphs and compliance alerts.',
    metric: 'Private repository · demo on request',
    caseStudy: {
      context: 'Built for a dry fly-ash bulk transport use case (thermal power plants to cement plants). Runs on demo data.',
      problem:
        'Truck documents, tyre wear, trip margins and expansion decisions are tracked by hand across spreadsheets and phone calls.',
      approach: [
        'Local-first React app: live GPS map with Traccar and Gtropy adapters, utilisation and turnaround analytics.',
        'Compliance expiry buckets with desktop and WhatsApp reminders; tyre health and lifecycle projections.',
        '"AI CFO" advisor: an offline rules engine, with optional Claude or Gemini calls grounded in the fleet\'s own numbers; LLM-vision extraction from document photos.',
        'IRR / payback simulator for buying new trucks; OneDrive sync via Microsoft Graph; installable offline PWA.',
      ],
      role: 'Product design and build.',
      outcome: 'Working app on demo data; the repository is private.',
    },
  },
  {
    id: 'sessions',
    repo: 'shopping-sessions-rust',
    title: 'Shopping Sessions Pipeline',
    kicker: 'High-performance systems · buildathon',
    period: 'Nov 2026',
    categories: ['systems', 'data'],
    stack: ['Rust', 'Rayon', 'memmap2', 'Parquet', 'Docker'],
    summary:
      'Turns a large file of shopping events into user sessions with campaign attribution and writes daily Parquet outputs. Scored on exact correctness, then speed.',
    metric: '1M events in 0.736 s',
    caseStudy: {
      context: 'Builders Buildathon, Databricks track. Team build: co-developed with a teammate.',
      problem: 'Process millions of raw shopping events as fast as possible while matching the reference output exactly.',
      approach: [
        'Zero-copy parsing over a memory-mapped input file.',
        'Parallel sessionisation and campaign attribution across all cores with Rayon.',
        'Daily user and campaign summaries written as Parquet; multi-stage Docker image for the grader.',
      ],
      role: 'Co-developer: pipeline, testing on 1M, 5M and 20M-event benchmarks, and submission.',
      outcome: '1M events in 0.736 s.',
    },
  },
  {
    id: 'steel',
    repo: 'steel-production-analysis',
    title: 'Steel Quality Prediction',
    kicker: 'Industrial ML · Montanuniversität Leoben',
    period: 'Sep 2025 – Jan 2026',
    categories: ['ml', 'data'],
    stack: ['Python', 'scikit-learn', 'pandas', 'LSTM'],
    summary: 'Regression pipeline predicting a continuous steel quality factor from industrial process data.',
    metric: 'Best R² 0.42 (Random Forest)',
    caseStudy: {
      context: 'Applied Machine & Deep Learning course, exchange semester at Montanuniversität Leoben, Austria.',
      problem: 'Predict steel quality from about 11,000 process records with 21 features.',
      approach: [
        'Preprocessing, EDA and visualisation on the production data.',
        'Compared Random Forest, SVR, MLP, Gaussian Process and LSTM on R², RMSE and MAE.',
      ],
      role: 'End-to-end pipeline and report.',
      outcome:
        'Random Forest was best at R² 0.42; tuning lifted Gaussian Process R² from −0.22 to 0.22. The rest of the variation likely depends on process factors missing from the data.',
    },
  },
]

export const experience = [
  {
    org: 'Revolt Motors (Revolt Intellicorp Pvt. Ltd.)',
    role: 'Graduate Engineer Trainee, R&D (Mechanical)',
    place: 'Manesar, India',
    period: 'Apr 2026 – Sep 2026',
    points: [
      'Developed 25+ plastic and metal EV component models in SolidWorks and Siemens NX.',
      'Supported wheel, brake and suspension packaging and integration, including the RV X chain slider redesign.',
      'Contributed to root-cause analysis of a failed main stand bracket and to CAE-based design validation.',
      'Evaluated PC/ABS and Noryl/PPO materials for the RV400 battery cover and prepared design guidelines.',
    ],
  },
  {
    org: 'Kota Super Thermal Power Station',
    role: 'Industrial Intern',
    place: 'Kota, India',
    period: 'Jun – Jul 2025',
    points: ['Monitored DCS and instrumentation operations in a thermal power plant.'],
  },
  {
    org: 'Tempsens Instruments Pvt. Ltd.',
    role: 'Industrial Intern',
    place: 'Udaipur, India',
    period: 'Jun – Jul 2024',
    points: ['Assisted in temperature sensor testing, calibration and quality inspection.'],
  },
]

export const education = [
  { org: 'IIT Gandhinagar', detail: 'PG Diploma in AI-ML & Agentic AI Engineering', period: 'Oct 2026 – Mar 2027 (expected)' },
  { org: 'Montanuniversität Leoben, Austria', detail: 'International exchange semester · MULgraIN International Scholarship', period: 'Sep 2025 – Jan 2026' },
  { org: 'Manipal University Jaipur', detail: 'B.Tech in Mechatronics Engineering', period: 'Sep 2022 – May 2026' },
]

export const research = [
  {
    type: 'Patent',
    title:
      'A Computer-Implemented Method for Adaptive Assessment and Governance-Constrained Generation of Artificial Intelligence Strategy Recommendations',
    venue: 'Indian Patent Application 202611122327 A · published 4 Dec 2026 (Patent Office Journal 49/2026)',
    role: 'Co-inventor · applicant: Manipal University Jaipur · filed 13 Oct 2026',
    summary:
      'Ranks candidate AI initiatives under machine-executable ethical, legal and regulatory constraints, explains each recommendation with confidence and an audit trail, and learns from real outcomes.',
  },
  {
    type: 'Paper',
    title: 'SDAF: A Governance Framework for Human–AI Decision Authority Allocation in Strategic Decision-Making',
    venue: 'Accepted at PAUL 2026 · Springer CCIS',
    role: 'First author',
    summary: 'A framework for deciding how much decision authority to give AI versus people in strategic decisions.',
  },
  {
    type: 'Paper',
    title: 'STRAT-AI: Integrating AI into Strategic Decision-Making Frameworks',
    venue: 'Presented at IJCACI 2026 (10th International Joint Conference on Advances in Computational Intelligence), 24–25 Jul 2026',
    role: 'Co-author',
    summary:
      'An AI-oriented strategy framework that goes beyond SWOT, PESTLE and Porter\'s Five Forces, backed by a survey of 120+ professionals from academia and industry.',
    link: { label: 'Presentation certificate', href: '/certificates/IJCACI_2026_STRAT-AI_Presentation_Certificate.pdf' },
  },
]

// Each skill lists the projects (ids above) or experience that use it, for the interactive highlight.
export const skillGroups = [
  {
    name: 'Languages',
    skills: [
      { name: 'Python', uses: ['triage', 'marketlane', 'amr', 'steel'] },
      { name: 'Rust', uses: ['sessions'] },
      { name: 'TypeScript', uses: ['fleetpulse'] },
    ],
  },
  {
    name: 'Machine learning',
    skills: [
      { name: 'PyTorch', uses: ['triage'] },
      { name: 'scikit-learn', uses: ['triage', 'steel'] },
      { name: 'NLP / text classification', uses: ['triage'] },
      { name: 'Regression & classification', uses: ['marketlane', 'steel', 'triage'] },
      { name: 'Statistics (chi-square, ANOVA)', uses: ['marketlane'] },
      { name: 'pandas / NumPy', uses: ['marketlane', 'steel', 'triage'] },
    ],
  },
  {
    name: 'LLMs & agents',
    skills: [
      { name: 'Tool-calling agents', uses: ['amr'] },
      { name: 'Constrained JSON decoding', uses: ['amr'] },
      { name: 'Local LLMs (Ollama, Qwen)', uses: ['amr'] },
      { name: 'Claude / Gemini APIs', uses: ['fleetpulse', 'amr'] },
    ],
  },
  {
    name: 'Robotics & engineering',
    skills: [
      { name: 'ROS 2 / Nav2 / SLAM', uses: ['amr'] },
      { name: 'Webots simulation', uses: ['amr'] },
      { name: 'SolidWorks / Siemens NX / CAE', uses: ['revolt'] },
    ],
  },
  {
    name: 'Systems & tools',
    skills: [
      { name: 'Rayon / Parquet', uses: ['sessions'] },
      { name: 'Docker', uses: ['sessions'] },
      { name: 'React', uses: ['fleetpulse'] },
      { name: 'Git / GitHub', uses: ['triage', 'marketlane', 'amr', 'sessions', 'steel'] },
    ],
  },
]
