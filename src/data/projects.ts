import { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'AML Sentinel: Anti-Money Laundering Detection',
    description: 'Fintech ML system trained on 31.9M financial transactions. XGBoost/LightGBM ensemble achieving AUC-ROC 0.9857 and 81.23% recall on 6.3M test transactions. SHAP explainability for compliance auditing. AWS EC2 deployment setup with Prometheus/Grafana monitoring and GitHub Actions CI/CD.',
    longDescription: 'AML Sentinel is a fintech ML system for detecting fraudulent financial transactions. Engineered on 31.9M transactions via PySpark with Parquet columnar storage on AWS. XGBoost and LightGBM architectures were compared experimentally — the final ensemble achieves AUC-ROC 0.9857 and 81.23% recall on 6.3M held-out test transactions. SHAP feature attribution enables per-prediction compliance auditing and bias review across protected transaction segments. The deployment setup uses AWS EC2 with systemd auto-restart, an Nginx reverse proxy, Prometheus/Grafana monitoring, and GitHub Actions CI/CD. A React dashboard shows transaction analysis and SHAP visualisations.',
    image: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'XGBoost', 'LightGBM', 'SHAP', 'GPT-4o-mini', 'PySpark', 'FastAPI', 'React', 'AWS EC2', 'Prometheus', 'Grafana', 'GitHub Actions'],
    githubLink: 'https://github.com/VatsalSangani/aml-sentiment',
    demoLink: 'https://46kclo66ry2ptmxgwckb6ben4a0mdfsq.lambda-url.eu-west-2.on.aws/?p=aml',
    featured: true
  },
  {
    id: '2',
    title: 'WiseWell: Biomedical RAG Chatbot',
    description: 'Biomedical RAG chatbot over about 619,000 PubMed abstract chunks. Pinecone retrieves the evidence and Claude Haiku writes cited answers, with safety checks running before retrieval.',
    longDescription: 'WiseWell is a biomedical question-answering chatbot built on retrieval-augmented generation (RAG) over about 619,000 PubMed abstract chunks. Pinecone handles retrieval, and Claude Haiku writes answers that cite their sources. Safety checks run before retrieval, and emergencies and refusals get fixed responses rather than LLM-generated ones. Langfuse provides tracing and automated evaluation. The project began as a fine-tuned BioBART model before moving to the RAG architecture.',
    image: 'https://images.pexels.com/photos/4047186/pexels-photo-4047186.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'FastAPI', 'Pinecone', 'Claude API', 'RAG', 'SQLite', 'Langfuse', 'React', 'AWS EC2'],
    githubLink: 'https://github.com/VatsalSangani/Wise_Well_Chatbot_Lite',
    demoLink: 'https://46kclo66ry2ptmxgwckb6ben4a0mdfsq.lambda-url.eu-west-2.on.aws/?p=wiswell',
    featured: true
  },
  {
    id: '3',
    title: 'RepoGuard: Agentic Security Orchestrator',
    description: 'LangGraph multi-agent code security scanner with a human approval step. Language-specific agents review Python, SQL, JS/TS and JSON, and security and lint tools run over MCP.',
    longDescription: 'RepoGuard is a LangGraph pipeline for scanning code repositories. It runs Parser, then Guardrails, then a human approval step, then a Router that sends files to Python, SQL, JS/TS and JSON agents, whose results an Aggregator combines. Security and lint tools run over MCP. At the approval step, the user can approve the scan, choose a safe scan that excludes sensitive files, or reject it. The project has 54 tests that run against real fixture repositories.',
    image: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'LangGraph', 'LangChain', 'OpenAI', 'MCP', 'Async Python', 'LangSmith', 'AWS EC2'],
    githubLink: 'https://github.com/VatsalSangani/repoguard',
    demoLink: 'https://46kclo66ry2ptmxgwckb6ben4a0mdfsq.lambda-url.eu-west-2.on.aws/?p=repoguard',
    featured: true
  },
  {
    id: '4',
    title: 'NYC Taxi: Serverless Analytics Pipeline',
    description: 'Serverless analytics pipeline on AWS processing NYC taxi trip data at scale. S3 partitioned data lake, AWS Glue schema discovery, Athena SQL queries, Lambda automation — no always-on infrastructure.',
    longDescription: 'Serverless analytics pipeline on AWS processing NYC taxi trip data at scale. S3 partitioned data lake, AWS Glue schema discovery, Athena SQL queries, Lambda automation — no always-on infrastructure.',
    image: 'https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['AWS S3', 'AWS Glue', 'AWS Athena', 'AWS Lambda', 'Python', 'Serverless'],
    githubLink: 'https://github.com/VatsalSangani/NYC-Taxi-Serverless-Analytics',
    featured: true
  },
  {
    id: '5',
    title: 'Credit Risk Modelling System',
    description: 'End-to-end credit risk prediction system with automated CI/CD — GitHub Actions SSHs into EC2, stops old container, rebuilds Docker image, and redeploys on every push to main.',
    longDescription: 'An end-to-end credit risk prediction system for loan default assessment. Preprocessing covers missing value imputation, label encoding, and feature scaling. Logistic Regression, Decision Tree, and Random Forest models trained and evaluated using ROC-AUC, precision, recall, and cross-validation. Best performer deployed as a Streamlit web application on AWS EC2. GitHub Actions CI/CD automates full deployment — on every push to main, the workflow SSHs into EC2, stops the old container, rebuilds the Docker image from latest code, and redeploys.',
    image: 'https://images.pexels.com/photos/19867471/pexels-photo-19867471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Scikit-learn', 'Docker', 'GitHub Actions', 'AWS EC2', 'Streamlit', 'Logistic Regression', 'Random Forest'],
    githubLink: 'https://github.com/VatsalSangani/Credit_Risk_Modelling',
    featured: true
  },
  {
    id: '6',
    title: 'API Gateway Monitoring & Control System',
    description: 'Production API gateway with token-based rate limiting via Redis, Prometheus metrics, Grafana dashboards, and Streamlit admin dashboard. Full stack containerised with Docker Compose.',
    longDescription: 'A production-grade API gateway handling reverse proxying, token-based rate limiting, and automatic retry with exponential backoff. Per-user request quotas enforced via Redis token counters — returns HTTP 429 when limits exceeded. Custom Prometheus metrics track request rate, error count, latency, and service uptime. Grafana dashboards provide real-time visualisation with configurable alerting thresholds. Streamlit admin dashboard shows live metrics and enables one-click service restarts. Full stack containerised and orchestrated with Docker Compose.',
    image: 'https://images.pexels.com/photos/5926384/pexels-photo-5926384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['FastAPI', 'Redis', 'Prometheus', 'Grafana', 'Docker', 'Docker Compose', 'Streamlit', 'Python'],
    githubLink: 'https://github.com/VatsalSangani/api_gateway_monitoring',
    featured: true
  },
  {
    id: '7',
    title: 'Football Analysis using SQL and Python',
    description: 'Interactive dashboard visualizing historical match data.',
    longDescription: 'This project explores football team performance using historical match data to uncover strategy-impact relationships. It examines how tactical elements like Build-Up Play Speed and Defence Pressure affect match outcomes. The process includes extensive data preprocessing, feature engineering, and insightful visualizations. The goal is to evaluate and interpret team strategies for performance optimization and tactical planning.',
    image: 'https://images.pexels.com/photos/1171084/pexels-photo-1171084.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Sqlite3', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'],
    githubLink: 'https://github.com/VatsalSangani/SQL_Football_Analysis',
    featured: false
  },
  {
    id: '8',
    title: 'Prediction of Protein Expression using Machine Learning',
    description: 'Machine learning model to predict protein expression in biological tissue images.',
    longDescription: 'This project aims to predict protein expression levels using advanced machine learning algorithms applied to bioinformatics datasets from platforms like Kaggle. It involves comprehensive data preprocessing, model training, and evaluation to uncover hidden patterns in biological data. The objective is to enhance prediction accuracy for real-world applications in biotechnology and healthcare. With relevance to pharmaceuticals and medical research, the project contributes meaningfully to protein analytics and bioinformatics innovation.',
    image: 'https://images.pexels.com/photos/11198494/pexels-photo-11198494.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Scikit-learn', 'PyTorch', 'CNN', 'LSTM', 'skimage', 'NumPy', 'pandas'],
    githubLink: 'https://github.com/VatsalSangani/Protein_Expression_Prediction',
    featured: false
  },
  {
    id: '9',
    title: 'Movie Recommendation System using Data Analysis and Visualization',
    description: 'A system to detect any inflated star ratings and reviews by aggregating data from multiple movie rating sites.',
    longDescription: 'This project analyzes movie ratings across multiple platforms to uncover inconsistencies, biases, and rating trends among different user bases. By aggregating and comparing data from sources like IMDb, Rotten Tomatoes, and Metacritic, it identifies how platform-specific factors affect user perception. The analysis includes data cleaning, visualization, and statistical evaluation to highlight rating patterns. Insights gained can inform better recommendation systems and media evaluation strategies.',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Jupyter Notebook'],
    githubLink: 'https://github.com/VatsalSangani/Movie_reccomendation_analysis',
    featured: false
  },
  {
    id: '10',
    title: 'Sentiment Analysis Tool',
    description: 'A Python-based sentiment analysis tool for analyzing social media trends, using NLP techniques and data visualization libraries.',
    longDescription: 'This project implements machine learning and deep learning models to classify tweets as positive, negative, or neutral. It leverages GloVe word embeddings and neural networks to understand the context and sentiment behind social media text. The pipeline includes data preprocessing, tokenization, and model evaluation to ensure high accuracy.',
    image: 'https://images.pexels.com/photos/31450274/pexels-photo-31450274.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'NLP', 'BERT', 'Transformers', 'NLTK', 'pandas', 'NumPy', 'Scikit-learn'],
    githubLink: 'https://github.com/VatsalSangani/Sentiment_Analysis_of_Tweets',
    featured: false
  }
];
