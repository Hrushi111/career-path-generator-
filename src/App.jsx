import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   PREDEFINED ROADMAPS — rich, structured, expert-curated
═══════════════════════════════════════════════════════════════ */
const ROADMAPS = {
  1: {
    title: "Full Stack Developer Path",
    duration: "6 Months",
    steps: [
      {
        phase: "Month 1–2: Web Foundations",
        icon: "🧱", tag: "Foundation",
        items: [
          "Master HTML5 semantics, accessibility, and SEO-friendly markup",
          "CSS Flexbox, Grid, animations, and responsive mobile-first design",
          "JavaScript ES6+: closures, promises, async/await, DOM APIs",
        ],
        tools: ["VS Code", "Chrome DevTools", "CodePen", "MDN Docs"],
        resources: ["freeCodeCamp HTML/CSS", "javascript.info", "CSS Tricks"],
        project: { name: "Personal Portfolio Site", desc: "Responsive multi-page site with contact form and smooth scroll animations" },
      },
      {
        phase: "Month 3–4: Frontend + Backend",
        icon: "⚙️", tag: "Core Skills",
        items: [
          "React: hooks (useState, useEffect, useContext), React Router, component architecture",
          "Node.js + Express: REST APIs, middleware chain, error handling, JWT auth",
          "PostgreSQL with Prisma ORM: schema design, relations, migrations, queries",
        ],
        tools: ["React DevTools", "Postman", "TablePlus", "Nodemon"],
        resources: ["React official docs", "Express.js Guide", "Prisma Quickstart"],
        project: { name: "Task Management App", desc: "Full CRUD app with user auth, protected routes, and a PostgreSQL backend" },
      },
      {
        phase: "Month 5–6: Polish & Deploy",
        icon: "🚀", tag: "Portfolio",
        items: [
          "TypeScript fundamentals: types, interfaces, generics — add to existing projects",
          "Testing: Jest unit tests, React Testing Library integration tests",
          "CI/CD: GitHub Actions workflows, deploy frontend on Vercel, backend on Railway",
        ],
        tools: ["TypeScript", "Jest", "GitHub Actions", "Vercel", "Railway"],
        resources: ["TypeScript Handbook", "Testing Library Docs", "Vercel Docs"],
        project: { name: "E-Commerce Platform", desc: "Full-stack shop with Stripe payments, inventory management, and admin dashboard" },
      },
      {
        phase: "Certifications & Next Steps",
        icon: "🎓", tag: "Credentials",
        items: [
          "Meta Front-End Developer Professional Certificate (Coursera — ~6 months)",
          "The Odin Project Full Stack JavaScript Path (free, project-based)",
          "AWS Certified Cloud Practitioner (foundational cloud for deployment)",
        ],
        tools: ["Coursera", "The Odin Project", "AWS Skill Builder"],
        resources: ["Meta Certificate curriculum", "Odin Project curriculum", "AWS CCP study guide"],
        project: { name: "Open Source Contribution", desc: "Contribute to a real GitHub project — great portfolio signal for employers" },
      },
    ],
  },
  2: {
    title: "Data Analyst Path",
    duration: "6 Months",
    steps: [
      {
        phase: "Month 1–2: Data Foundations",
        icon: "🧱", tag: "Foundation",
        items: [
          "Python basics: variables, loops, functions, file I/O — practice in Google Colab",
          "SQL: SELECT, JOINs (INNER/LEFT/FULL), GROUP BY, HAVING, subqueries, window functions",
          "Statistics: mean, median, std deviation, distributions, correlation, hypothesis testing",
        ],
        tools: ["Google Colab", "DB Browser for SQLite", "Kaggle", "Anaconda"],
        resources: ["Kaggle Python course (free)", "Mode SQL Tutorial", "StatQuest on YouTube"],
        project: { name: "SQL Exploration Project", desc: "Query a real public dataset (e.g. Northwind DB) and answer 10 business questions" },
      },
      {
        phase: "Month 3–4: Analysis Tools",
        icon: "⚙️", tag: "Core Skills",
        items: [
          "Pandas & NumPy: data cleaning, merging, reshaping, groupby aggregations, pivot tables",
          "Matplotlib & Seaborn: line, bar, scatter, heatmap charts for storytelling",
          "Tableau or Power BI: connect live data, build interactive dashboards, publish online",
        ],
        tools: ["Pandas", "NumPy", "Tableau Public", "Power BI Desktop", "Seaborn"],
        resources: ["Pandas official docs", "Tableau training videos", "Power BI learning path"],
        project: { name: "Sales Dashboard", desc: "End-to-end EDA on a sales dataset with an interactive Tableau or Power BI dashboard" },
      },
      {
        phase: "Month 5–6: Portfolio Projects",
        icon: "🚀", tag: "Portfolio",
        items: [
          "Customer churn analysis: feature engineering, logistic regression, confusion matrix",
          "Excel advanced: XLOOKUP, Power Query, dynamic arrays, pivot table slicers",
          "Publish 2 Jupyter Notebooks on GitHub with clear write-ups and insights",
        ],
        tools: ["Excel", "Power Query", "Jupyter Notebook", "GitHub"],
        resources: ["Kaggle datasets", "Excel Jet tutorials", "Towards Data Science blog"],
        project: { name: "Churn Prediction Report", desc: "Full analysis pipeline: raw data → cleaning → EDA → model → business recommendations" },
      },
      {
        phase: "Certifications & Next Steps",
        icon: "🎓", tag: "Credentials",
        items: [
          "Google Data Analytics Professional Certificate (Coursera — most recognized entry cert)",
          "Microsoft Power BI Data Analyst Associate (PL-300 exam)",
          "Tableau Desktop Specialist (Tableau official certification)",
        ],
        tools: ["Coursera", "Microsoft Learn", "Tableau Exam Portal"],
        resources: ["Google DA cert curriculum", "PL-300 study guide", "Tableau Prep Builder"],
        project: { name: "Capstone Portfolio", desc: "3-project GitHub repo with README, visualizations, and a blog post on each project" },
      },
    ],
  },
  3: {
    title: "Cloud Engineer Path",
    duration: "6 Months",
    steps: [
      {
        phase: "Month 1–2: Linux & Networking",
        icon: "🧱", tag: "Foundation",
        items: [
          "Linux CLI: navigation, file permissions, bash scripting, cron jobs, process management",
          "Networking: TCP/IP model, DNS resolution, HTTP/S, firewalls, VPCs, subnets, routing",
          "AWS free tier: hands-on with EC2, S3 buckets, IAM policies, VPC configuration, RDS",
        ],
        tools: ["WSL2 / Ubuntu", "AWS Console", "PuTTY / SSH", "Wireshark"],
        resources: ["Linux Journey (linuxjourney.com)", "AWS Cloud Practitioner Essentials", "Networking for Web Developers"],
        project: { name: "Cloud-Hosted Static Site", desc: "Host a site on S3 with CloudFront CDN, custom domain, and SSL certificate" },
      },
      {
        phase: "Month 3–4: Containers & IaC",
        icon: "⚙️", tag: "Core Skills",
        items: [
          "Docker: Dockerfile authoring, image layers, docker-compose for multi-service stacks",
          "Kubernetes: pods, ReplicaSets, Deployments, Services, ConfigMaps, Helm chart deployment",
          "Terraform: providers, resources, modules, state management, plan/apply lifecycle",
        ],
        tools: ["Docker Desktop", "kubectl", "Helm", "Terraform CLI", "k9s"],
        resources: ["Docker official docs", "Kubernetes.io tutorials", "Terraform Up & Running (book)"],
        project: { name: "Containerized Microservice", desc: "Dockerize a Node.js + PostgreSQL app, orchestrate with docker-compose, push to ECR" },
      },
      {
        phase: "Month 5–6: CI/CD & Production",
        icon: "🚀", tag: "Portfolio",
        items: [
          "CI/CD: GitHub Actions pipelines — test, build Docker image, push to ECR, deploy to ECS",
          "Deploy a 3-tier app (ALB + ECS Fargate + RDS) with auto-scaling and health checks",
          "Observability: CloudWatch dashboards, alarms, log insights, cost explorer optimization",
        ],
        tools: ["GitHub Actions", "AWS ECS Fargate", "ALB", "CloudWatch", "AWS Cost Explorer"],
        resources: ["AWS DevOps Engineer path", "GitHub Actions docs", "CloudWatch user guide"],
        project: { name: "Production-Grade Deployment", desc: "Full 3-tier app on AWS with IaC (Terraform), CI/CD, monitoring, and auto-scaling" },
      },
      {
        phase: "Certifications & Next Steps",
        icon: "🎓", tag: "Credentials",
        items: [
          "AWS Certified Cloud Practitioner — start here, validates fundamentals (2–4 weeks prep)",
          "AWS Certified Solutions Architect – Associate — the gold standard for cloud engineers",
          "Certified Kubernetes Administrator (CKA) — hands-on exam, highly respected",
        ],
        tools: ["A Cloud Guru", "Whizlabs", "Killer.sh (CKA practice)"],
        resources: ["AWS CCP study guide", "Adrian Cantrill SAA course", "CKA curriculum on GitHub"],
        project: { name: "Multi-Cloud Portfolio", desc: "Replicate the same deployment on Azure or GCP to demonstrate vendor breadth" },
      },
    ],
  },
  4: {
    title: "Cybersecurity Analyst Path",
    duration: "6 Months",
    steps: [
      {
        phase: "Month 1–2: Core Foundations",
        icon: "🧱", tag: "Foundation",
        items: [
          "Networking: OSI model layers, TCP/IP handshake, DNS, HTTP/S, common ports and protocols",
          "Linux CLI for security: file permissions, process monitoring, log analysis, bash scripting",
          "Security theory: CIA triad, AAA model, OWASP Top 10, common CVEs, threat modeling",
        ],
        tools: ["Kali Linux (VM)", "Wireshark", "Nmap", "Linux terminal"],
        resources: ["Professor Messer Security+ (free)", "TryHackMe Pre-Security path", "OWASP Testing Guide"],
        project: { name: "Home Lab Setup", desc: "Build a virtual lab with Kali Linux attacker VM and vulnerable target VMs (Metasploitable)" },
      },
      {
        phase: "Month 3–4: Offensive & Defensive Tools",
        icon: "⚙️", tag: "Core Skills",
        items: [
          "Ethical hacking: Nmap scanning, Metasploit exploits, Burp Suite web app testing, Hydra",
          "TryHackMe: complete Jr Penetration Tester and SOC Level 1 learning paths",
          "SIEM: Splunk fundamentals — ingest logs, write SPL queries, create dashboards and alerts",
        ],
        tools: ["Metasploit", "Burp Suite Community", "Splunk Free", "Hydra", "Gobuster"],
        resources: ["TryHackMe (thm.io)", "HackTheBox Academy", "Splunk Fundamentals 1 (free)"],
        project: { name: "Vulnerability Assessment Report", desc: "Full pentest of DVWA: enumerate, exploit, document findings, write professional remediation report" },
      },
      {
        phase: "Month 5–6: Specialization",
        icon: "🚀", tag: "Portfolio",
        items: [
          "Incident response: IR lifecycle, digital forensics basics, malware analysis with ANY.RUN",
          "Cryptography: symmetric/asymmetric encryption, PKI, TLS handshake, certificate management",
          "Firewall config: iptables rules, pfSense setup, IDS/IPS with Snort or Suricata",
        ],
        tools: ["ANY.RUN sandbox", "pfSense", "Snort", "Autopsy (forensics)", "MITRE ATT&CK Navigator"],
        resources: ["SANS Reading Room papers", "MITRE ATT&CK framework", "Blue Team Labs Online"],
        project: { name: "SOC Incident Report", desc: "Simulate a breach scenario: detect via Splunk, contain, eradicate, recover, and write IR report" },
      },
      {
        phase: "Certifications & Next Steps",
        icon: "🎓", tag: "Credentials",
        items: [
          "CompTIA Security+ — the most recognized entry-level security certification worldwide",
          "Certified Ethical Hacker (CEH) by EC-Council — strong for penetration testing roles",
          "CompTIA PenTest+ or eJPT by eLearnSecurity — practical, hands-on exam format",
        ],
        tools: ["Darril Gibson Security+ book", "EC-Council iLabs", "eLearnSecurity platform"],
        resources: ["Professor Messer Security+ course", "CEH official courseware", "eJPT prep on INE"],
        project: { name: "Bug Bounty Submission", desc: "Register on HackerOne or Bugcrowd and attempt to find and report real vulnerabilities" },
      },
    ],
  },
  5: {
    title: "AI/ML Engineer Path",
    duration: "6 Months",
    steps: [
      {
        phase: "Month 1–2: Math & Python",
        icon: "🧱", tag: "Foundation",
        items: [
          "Python for ML: NumPy arrays, Pandas DataFrames, Matplotlib/Seaborn visualization",
          "Math foundations: linear algebra (matrices, dot products), calculus (gradients, chain rule), probability",
          "Core ML algorithms: linear regression, logistic regression, decision trees, k-means — from scratch then scikit-learn",
        ],
        tools: ["Google Colab", "Jupyter Notebook", "scikit-learn", "NumPy", "Pandas"],
        resources: ["fast.ai Practical ML (free)", "3Blue1Brown Linear Algebra (YouTube)", "StatQuest ML series"],
        project: { name: "Titanic Survival Predictor", desc: "Full ML pipeline: EDA → feature engineering → model training → evaluation on Kaggle Titanic dataset" },
      },
      {
        phase: "Month 3–4: Deep Learning",
        icon: "⚙️", tag: "Core Skills",
        items: [
          "PyTorch or TensorFlow: tensors, autograd, neural net layers, optimizers, training loops",
          "CNNs for image tasks: convolutions, pooling, ResNet transfer learning with ImageNet weights",
          "NLP & Transformers: tokenization, embeddings, BERT fine-tuning using Hugging Face Transformers",
        ],
        tools: ["PyTorch", "TensorFlow/Keras", "Hugging Face", "CUDA GPU (Colab free tier)"],
        resources: ["PyTorch official tutorials", "fast.ai Deep Learning course", "Hugging Face NLP course (free)"],
        project: { name: "Image Classifier + Sentiment Analyzer", desc: "Two projects: CNN image classifier deployed as a web demo, and BERT sentiment API" },
      },
      {
        phase: "Month 5–6: MLOps & Production",
        icon: "🚀", tag: "Portfolio",
        items: [
          "MLOps: MLflow experiment tracking, model registry, artifact storage — reproducible runs",
          "Model serving: FastAPI REST endpoint + Docker container + deploy to Hugging Face Spaces or AWS",
          "LLM integration: use OpenAI / Anthropic APIs with LangChain to build a retrieval-augmented app",
        ],
        tools: ["MLflow", "FastAPI", "Docker", "LangChain", "Hugging Face Spaces", "Weights & Biases"],
        resources: ["MLflow quickstart", "FastAPI docs", "LangChain documentation", "W&B MLOps course"],
        project: { name: "End-to-End ML App", desc: "Train → track → serve → monitor: a public-facing ML app with experiment history and model versioning" },
      },
      {
        phase: "Certifications & Next Steps",
        icon: "🎓", tag: "Credentials",
        items: [
          "DeepLearning.AI TensorFlow Developer Certificate — practical, exam-based, widely recognized",
          "AWS Certified Machine Learning – Specialty — validates production ML on cloud infrastructure",
          "Hugging Face NLP Course certificate — free, community-respected, directly applicable",
        ],
        tools: ["DeepLearning.AI platform", "AWS Skill Builder", "Hugging Face Hub"],
        resources: ["Coursera TF cert prep", "AWS ML Specialty study guide", "HF course at huggingface.co/course"],
        project: { name: "Kaggle Competition + Open Source PR", desc: "Place top 20% in a Kaggle competition and contribute a model card or dataset to Hugging Face Hub" },
      },
    ],
  },
};

const CAREERS = [
  {id:1, name:"Full Stack Developer",   icon:"⚡", color:"#5C7A4A", colorLight:"#8BAF7A", salary:"$85K–$140K", growth:"22%", demand:"Very High", skills:["HTML/CSS","JavaScript","React","Node.js","SQL","Git","REST APIs","TypeScript"], desc:"Build complete web applications from UI to database"},
  {id:2, name:"Data Analyst",           icon:"📊", color:"#7A6E3C", colorLight:"#B0A060", salary:"$70K–$115K", growth:"25%", demand:"High",      skills:["Python","SQL","Excel","Tableau","Statistics","Pandas","Power BI","Data Visualization"], desc:"Transform raw data into actionable business insights"},
  {id:3, name:"Cloud Engineer",         icon:"☁️", color:"#3C6B5C", colorLight:"#6B9E8E", salary:"$95K–$160K", growth:"30%", demand:"Very High", skills:["AWS","Azure","Docker","Kubernetes","Linux","Terraform","Networking","CI/CD"], desc:"Design and manage scalable cloud infrastructure"},
  {id:4, name:"Cybersecurity Analyst",  icon:"🔐", color:"#6B4A3C", colorLight:"#A07060", salary:"$80K–$135K", growth:"35%", demand:"Critical",  skills:["Networking","Linux","Python","Penetration Testing","SIEM","Firewalls","Cryptography","Incident Response"], desc:"Protect systems and networks from digital threats"},
  {id:5, name:"AI/ML Engineer",         icon:"🤖", color:"#4A6B3C", colorLight:"#7A9E60", salary:"$105K–$180K",growth:"40%", demand:"Critical",  skills:["Python","TensorFlow","PyTorch","Statistics","Linear Algebra","SQL","MLOps","NLP"], desc:"Build intelligent systems and machine learning models"},
];

const SKILL_CATEGORIES = {
  "Programming":    ["Python","JavaScript","TypeScript","SQL"],
  "Frontend":       ["HTML/CSS","React","Data Visualization"],
  "Backend":        ["Node.js","REST APIs","Git"],
  "Data & ML":      ["Excel","Tableau","Power BI","Pandas","Statistics","Linear Algebra","NLP","TensorFlow","PyTorch"],
  "Cloud & DevOps": ["AWS","Azure","Docker","Kubernetes","Linux","Terraform","Networking","CI/CD","MLOps"],
  "Security":       ["Penetration Testing","SIEM","Firewalls","Cryptography","Incident Response"],
};

const EDUCATION_OPTIONS = ["High School","Associate's Degree","Bachelor's Degree","Master's Degree","PhD","Bootcamp / Self-Taught"];
const EXPERIENCE_OPTIONS = ["Beginner (0–1 yrs)","Intermediate (1–3 yrs)","Advanced (3–6 yrs)","Expert (6+ yrs)"];

/* ═══════════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════════ */
function calcMatch(u, c) { return Math.round(c.filter(s=>u.map(x=>x.toLowerCase()).includes(s.toLowerCase())).length/c.length*100); }
function getMissing(u, c) { return c.filter(s=>!u.map(x=>x.toLowerCase()).includes(s.toLowerCase())); }
function getXP(match, n) { return Math.round(match*8.5+n*12); }
function getLevel(xp) {
  if(xp<200)  return {lvl:1,title:"Newcomer",  base:0,   next:200};
  if(xp<500)  return {lvl:2,title:"Explorer",  base:200, next:500};
  if(xp<900)  return {lvl:3,title:"Practitioner",base:500,next:900};
  if(xp<1400) return {lvl:4,title:"Specialist",base:900, next:1400};
  return              {lvl:5,title:"Expert",    base:1400,next:2000};
}

/* ═══════════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Outfit',sans-serif;overflow-x:hidden;}

@keyframes fadeUp    {from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn    {from{opacity:0}to{opacity:1}}
@keyframes scaleIn   {from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
@keyframes slideR    {from{opacity:0;transform:translateX(-22px)}to{opacity:1;transform:translateX(0)}}
@keyframes slideL    {from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:translateX(0)}}
@keyframes float     {0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes floatSlow {0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-10px) rotate(-1deg)}}
@keyframes pulse     {0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
@keyframes glow      {0%,100%{box-shadow:0 0 14px rgba(92,122,74,0.2)}50%{box-shadow:0 0 28px rgba(92,122,74,0.48)}}
@keyframes ripple    {0%{transform:scale(0);opacity:.5}100%{transform:scale(3.5);opacity:0}}
@keyframes shimmer   {0%{background-position:-400px 0}100%{background-position:400px 0}}
@keyframes spin      {from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes confetti  {0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(800deg);opacity:0}}
@keyframes countUp   {from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes borderAnim{0%,100%{border-color:rgba(92,122,74,0.25)}50%{border-color:rgba(92,122,74,0.65)}}
@keyframes tagPop    {0%{transform:scale(0.7);opacity:0}80%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes nodeAppear{0%{transform:scale(0) rotate(-30deg);opacity:0}100%{transform:scale(1) rotate(0deg);opacity:1}}

.f0{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) both}
.f1{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) .09s both}
.f2{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) .18s both}
.f3{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) .27s both}
.f4{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) .36s both}
.f5{animation:fadeUp .55s cubic-bezier(.22,.68,0,1.15) .45s both}
.page-enter{animation:scaleIn .42s cubic-bezier(.22,.68,0,1.15) both}

.hbtn{transition:all .22s cubic-bezier(.34,1.56,.64,1)!important;}
.hbtn:hover{transform:translateY(-3px) scale(1.02)!important;box-shadow:0 16px 40px rgba(92,122,74,0.32)!important;}
.hbtn:active{transform:scale(.98)!important;}
.fcard{transition:all .3s cubic-bezier(.34,1.56,.64,1)!important;}
.fcard:hover{transform:translateY(-6px)!important;box-shadow:0 20px 52px rgba(92,122,74,0.18)!important;}
.chip{transition:all .18s cubic-bezier(.34,1.56,.64,1)!important;}
.chip:hover{transform:scale(1.06)!important;}
.chip.active{animation:borderAnim 2s ease infinite;}
.career-card{transition:all .28s cubic-bezier(.34,1.56,.64,1)!important;}
.career-card:hover{transform:translateY(-5px)!important;}
.rrow{transition:all .2s ease!important;}
.rrow:hover{transform:translateX(5px)!important;background:rgba(92,122,74,0.06)!important;}
.tab-btn{transition:all .2s ease!important;}
.tab-btn:hover{color:#3d5c35!important;}
.phase-card{transition:all .3s ease!important;}
.phase-card:hover{transform:translateY(-2px)!important;box-shadow:0 8px 28px rgba(92,122,74,0.14)!important;}
.ripple-btn{position:relative;overflow:hidden;}
.tool-tag{animation:tagPop .3s cubic-bezier(.34,1.56,.64,1) both;}
.confetti-piece{position:fixed;top:-16px;pointer-events:none;z-index:9999;animation:confetti linear forwards;}
.glass{background:rgba(255,255,255,0.55);backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%);border:1px solid rgba(255,255,255,0.78);box-shadow:0 8px 32px rgba(92,122,74,0.09),0 2px 8px rgba(0,0,0,0.05),inset 0 1px 0 rgba(255,255,255,0.85);}
.inp-focus:focus{border-color:rgba(92,122,74,0.55)!important;box-shadow:0 0 0 3px rgba(92,122,74,0.12)!important;outline:none!important;}
::-webkit-scrollbar{width:5px;} ::-webkit-scrollbar-track{background:rgba(92,122,74,0.05);} ::-webkit-scrollbar-thumb{background:rgba(92,122,74,0.25);border-radius:99px;}
select option{background:#eef2ea;color:#253320;}
`;

/* ═══════════════════════════════════════════════════════════════
   PARTICLE CANVAS
═══════════════════════════════════════════════════════════════ */
function ParticleField() {
  const ref = useRef(null);
  useEffect(()=>{
    const c=ref.current; if(!c) return;
    const ctx=c.getContext("2d");
    let W=c.width=window.innerWidth, H=c.height=window.innerHeight;
    const pts=Array.from({length:50},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+.8,dx:(Math.random()-.5)*.35,dy:(Math.random()-.5)*.35,a:Math.random()*.4+.1}));
    let raf;
    const draw=()=>{
      ctx.clearRect(0,0,W,H);
      pts.forEach(p=>{
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(92,122,74,${p.a})`; ctx.fill();
        p.x+=p.dx; p.y+=p.dy;
        if(p.x<0||p.x>W)p.dx*=-1; if(p.y<0||p.y>H)p.dy*=-1;
      });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
        if(d<115){ctx.beginPath();ctx.strokeStyle=`rgba(92,122,74,${.10*(1-d/115)})`;ctx.lineWidth=.7;ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke();}
      }
      raf=requestAnimationFrame(draw);
    };
    draw();
    const onR=()=>{W=c.width=window.innerWidth;H=c.height=window.innerHeight;};
    window.addEventListener("resize",onR);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",onR);};
  },[]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none"}}/>;
}

/* ═══════════════════════════════════════════════════════════════
   CONFETTI
═══════════════════════════════════════════════════════════════ */
function Confetti({active}) {
  const [pieces,setPieces]=useState([]);
  useEffect(()=>{
    if(!active) return;
    const cols=["#5C7A4A","#8BAF7A","#B5CC9E","#3d5c35","#D4E8C8","#7A9E60","#A0C888"];
    setPieces(Array.from({length:75},(_,i)=>({id:i,left:`${Math.random()*100}%`,color:cols[i%cols.length],size:Math.random()*9+4,delay:`${Math.random()*.7}s`,dur:`${Math.random()*2+1.8}s`,shape:Math.random()>.5?"50%":"3px"})));
    const t=setTimeout(()=>setPieces([]),3200); return()=>clearTimeout(t);
  },[active]);
  return pieces.map(p=><div key={p.id} className="confetti-piece" style={{left:p.left,width:p.size,height:p.shape==="50%"?p.size:p.size*.55,borderRadius:p.shape,background:p.color,animationDelay:p.delay,animationDuration:p.dur}}/>);
}

/* ═══════════════════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════════════════ */
function Counter({target}) {
  const [n,setN]=useState(0);
  useEffect(()=>{
    let cur=0; const step=target/38;
    const t=setInterval(()=>{ cur=Math.min(cur+step,target); setN(Math.round(cur)); if(cur>=target)clearInterval(t); },28);
    return()=>clearInterval(t);
  },[target]);
  return <>{n}</>;
}

/* ═══════════════════════════════════════════════════════════════
   RADAR CHART
═══════════════════════════════════════════════════════════════ */
function RadarChart({career,userSkills,size=190}) {
  const skills=career.skills.slice(0,6), N=skills.length;
  const cx=size/2,cy=size/2,R=size*.37;
  const angles=skills.map((_,i)=>(i/N)*Math.PI*2-Math.PI/2);
  const scores=skills.map(s=>userSkills.map(u=>u.toLowerCase()).includes(s.toLowerCase())?1:.07);
  const poly=angles.map((a,i)=>[cx+Math.cos(a)*R*scores[i],cy+Math.sin(a)*R*scores[i]]);
  const full=angles.map((a)=>[cx+Math.cos(a)*R,cy+Math.sin(a)*R]);
  return (
    <svg width={size} height={size} style={{overflow:"visible"}}>
      {[.25,.5,.75,1].map(t=><polygon key={t} points={angles.map(a=>`${cx+Math.cos(a)*R*t},${cy+Math.sin(a)*R*t}`).join(" ")} fill="none" stroke="rgba(92,122,74,0.14)" strokeWidth="1"/>)}
      {angles.map((a,i)=><line key={i} x1={cx} y1={cy} x2={cx+Math.cos(a)*R} y2={cy+Math.sin(a)*R} stroke="rgba(92,122,74,0.11)" strokeWidth="1"/>)}
      <polygon points={full.map(p=>p.join(",")).join(" ")} fill="rgba(92,122,74,0.05)" stroke="rgba(92,122,74,0.18)" strokeWidth="1"/>
      <polygon points={poly.map(p=>p.join(",")).join(" ")} fill={`${career.color}28`} stroke={career.color} strokeWidth="2.5" style={{filter:`drop-shadow(0 0 5px ${career.color}55)`}}/>
      {poly.map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="4.5" fill={career.color} stroke="#fff" strokeWidth="1.5" style={{filter:`drop-shadow(0 0 4px ${career.color}77)`}}/>)}
      {full.map((p,i)=>{
        const lx=cx+Math.cos(angles[i])*(R+17), ly=cy+Math.sin(angles[i])*(R+17);
        return <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="rgba(37,51,32,0.60)" fontFamily="Outfit">{skills[i].split(" ")[0]}</text>;
      })}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   XP BADGE
═══════════════════════════════════════════════════════════════ */
function XPBadge({xp}) {
  const info=getLevel(xp);
  const pct=Math.min(((xp-info.base)/(info.next-info.base))*100,100);
  return (
    <div className="glass" style={{borderRadius:16,padding:"16px 22px",display:"flex",gap:16,alignItems:"center"}}>
      <div style={{position:"relative",flexShrink:0}}>
        <svg width={52} height={52}>
          <circle cx={26} cy={26} r={22} fill="none" stroke="rgba(92,122,74,0.14)" strokeWidth={4}/>
          <circle cx={26} cy={26} r={22} fill="none" stroke="#5C7A4A" strokeWidth={4}
            strokeDasharray={`${2*Math.PI*22}`} strokeDashoffset={`${2*Math.PI*22*(1-pct/100)}`}
            strokeLinecap="round" transform="rotate(-90 26 26)"
            style={{transition:"stroke-dashoffset 1.2s ease",filter:"drop-shadow(0 0 5px rgba(92,122,74,0.42))"}}/>
          <text x={26} y={26} textAnchor="middle" dominantBaseline="middle" fontSize={15} fontWeight={700} fill="#3d5c35" fontFamily="Outfit">{info.lvl}</text>
        </svg>
      </div>
      <div>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:1.1,color:"#8a9e82",textTransform:"uppercase",marginBottom:3}}>Career XP</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#253320",marginBottom:2}}>{info.title}</div>
        <div style={{fontSize:12,color:"#8a9e82"}}><Counter target={xp}/> / {info.next} XP</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PROGRESS BAR
═══════════════════════════════════════════════════════════════ */
const ProgressBar=({pct,color,animated,h=6})=>(
  <div style={{background:"rgba(92,122,74,0.10)",borderRadius:99,height:h,overflow:"hidden"}}>
    <div style={{width:animated?`${pct}%`:0,height:"100%",background:`linear-gradient(90deg,${color},${color}88)`,borderRadius:99,transition:"width 1.4s cubic-bezier(.17,.67,.35,1.2)",boxShadow:`0 0 8px ${color}44`}}/>
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   BG + GLASS
═══════════════════════════════════════════════════════════════ */
const Background=()=>(
  <>
    <div style={{position:"fixed",inset:0,background:"linear-gradient(145deg,#eef2ea,#e8ede3 45%,#f0ede8)",zIndex:0,pointerEvents:"none"}}/>
    <div style={{position:"fixed",top:-200,right:-140,width:540,height:540,borderRadius:"50%",background:"radial-gradient(circle,rgba(92,122,74,0.15),transparent 70%)",zIndex:0,pointerEvents:"none",animation:"floatSlow 9s ease-in-out infinite"}}/>
    <div style={{position:"fixed",bottom:-190,left:-130,width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(60,107,92,0.11),transparent 70%)",zIndex:0,pointerEvents:"none",animation:"floatSlow 11s ease-in-out infinite reverse"}}/>
    <div style={{position:"fixed",top:"38%",left:"22%",width:340,height:340,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,175,122,0.07),transparent 70%)",zIndex:0,pointerEvents:"none",animation:"floatSlow 13s ease-in-out infinite"}}/>
  </>
);
const Glass=({children,style={},className=""})=><div className={`glass ${className}`} style={{borderRadius:20,...style}}>{children}</div>;

/* ═══════════════════════════════════════════════════════════════
   STEP INDICATOR
═══════════════════════════════════════════════════════════════ */
function StepIndicator({current}) {
  return (
    <div style={{display:"flex",alignItems:"center",marginBottom:40}}>
      {["Profile","Skills","Results"].map((s,i)=>{
        const n=i+1,done=n<current,active=n===current;
        return(
          <div key={s} style={{display:"flex",alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,background:done?"linear-gradient(135deg,#5C7A4A,#3d5c35)":active?"linear-gradient(135deg,#8BAF7A,#5C7A4A)":"rgba(255,255,255,0.5)",color:done||active?"#fff":"#8a9e82",border:done||active?"none":"1px solid rgba(92,122,74,0.2)",backdropFilter:"blur(10px)",boxShadow:active?"0 4px 14px rgba(92,122,74,0.35)":"none",animation:active?"glow 2s ease infinite":"none",transition:"all .4s"}}>
                {done?"✓":n}
              </div>
              <span style={{fontSize:13,fontWeight:active?700:400,color:active?"#3d5c35":done?"#5C7A4A":"#8a9e82",transition:"all .3s"}}>{s}</span>
            </div>
            {i<2&&<div style={{width:36,height:2,margin:"0 10px",background:done?"linear-gradient(90deg,#5C7A4A,#8BAF7A)":"rgba(92,122,74,0.14)",borderRadius:99,transition:"background .4s"}}/>}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ROADMAP PHASE CARD — rich predefined content
═══════════════════════════════════════════════════════════════ */
function PhaseCard({step, index, career, animated}) {
  const [open, setOpen] = useState(true);
  const isCert = step.tag === "Credentials";
  const accent = isCert ? "#9A8050" : career.color;
  const tagColors = {Foundation:"#5C7A4A","Core Skills":"#3C6B5C",Portfolio:"#4A6B3C",Credentials:"#9A8050"};
  const tagBg     = {Foundation:"rgba(92,122,74,0.10)","Core Skills":"rgba(60,107,92,0.10)",Portfolio:"rgba(74,107,60,0.10)",Credentials:"rgba(154,128,80,0.10)"};

  return (
    <div style={{display:"flex",gap:16,animation:`slideR .45s ease ${index*.11}s both`}}>
      {/* Timeline node */}
      <div style={{flexShrink:0,width:48,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div onClick={()=>setOpen(o=>!o)} style={{width:46,height:46,borderRadius:13,background:`${accent}14`,border:`2px solid ${accent}35`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,cursor:"pointer",zIndex:1,backdropFilter:"blur(8px)",transition:"all .25s",boxShadow:open?`0 4px 16px ${accent}30`:"none",animation:`nodeAppear .4s ease ${index*.11}s both`}}>
          {step.icon}
        </div>
        {index<3&&<div style={{flex:1,width:2,background:`linear-gradient(180deg,${accent}30,transparent)`,marginTop:4,borderRadius:99}}/>}
      </div>

      {/* Card */}
      <div className="phase-card glass" style={{flex:1,borderRadius:16,overflow:"hidden",marginBottom:4,border:`1px solid ${isCert?"rgba(154,128,80,0.25)":"rgba(92,122,74,0.14)"}`}}>
        {/* Header — always visible */}
        <div onClick={()=>setOpen(o=>!o)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 20px",background:isCert?"rgba(154,128,80,0.06)":"rgba(92,122,74,0.05)",borderBottom:open?`1px solid ${isCert?"rgba(154,128,80,0.12)":"rgba(92,122,74,0.10)"}`:undefined,cursor:"pointer",userSelect:"none"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontWeight:700,fontSize:14,color:accent}}>{step.phase}</span>
            <span style={{fontSize:10,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",padding:"3px 9px",borderRadius:99,background:tagBg[step.tag]||tagBg.Foundation,color:tagColors[step.tag]||accent,border:`1px solid ${accent}20`}}>{step.tag}</span>
          </div>
          <span style={{fontSize:16,color:"#8a9e82",transition:"transform .25s",transform:open?"rotate(180deg)":"rotate(0deg)"}}>⌄</span>
        </div>

        {/* Body — collapsible */}
        {open&&(
          <div style={{padding:"18px 20px",display:"grid",gap:14}}>
            {/* Action items */}
            <div style={{display:"grid",gap:10}}>
              {step.items.map((item,j)=>(
                <div key={j} style={{display:"flex",gap:12,alignItems:"flex-start",animation:`fadeIn .3s ease ${j*.07}s both`}}>
                  <div style={{minWidth:22,height:22,borderRadius:7,background:`${accent}12`,color:accent,fontSize:11,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",marginTop:1,flexShrink:0,border:`1px solid ${accent}20`}}>{j+1}</div>
                  <span style={{color:"#4a6040",fontSize:13.5,lineHeight:1.72}}>{item}</span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div style={{height:1,background:"rgba(92,122,74,0.10)",borderRadius:99}}/>

            {/* Tools */}
            <div>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase",color:"#8a9e82",marginBottom:8}}>🛠 Tools to Use</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                {step.tools.map((t,j)=>(
                  <span key={t} className="tool-tag" style={{fontSize:12,fontWeight:500,padding:"4px 11px",borderRadius:99,background:"rgba(255,255,255,0.60)",border:"1px solid rgba(92,122,74,0.22)",color:"#4a6040",animationDelay:`${j*.05}s`}}>{t}</span>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase",color:"#8a9e82",marginBottom:8}}>📖 Learning Resources</div>
              <div style={{display:"grid",gap:6}}>
                {step.resources.map((r,j)=>(
                  <div key={j} style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"#5a7052",animation:`fadeIn .3s ease ${j*.06}s both`}}>
                    <span style={{color:accent,fontSize:10,flexShrink:0}}>▸</span>{r}
                  </div>
                ))}
              </div>
            </div>

            {/* Capstone project */}
            <div style={{background:`${accent}08`,border:`1px solid ${accent}20`,borderRadius:12,padding:"14px 16px"}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase",color:accent,marginBottom:6}}>🏗 Milestone Project</div>
              <div style={{fontWeight:600,fontSize:13.5,color:"#253320",marginBottom:4}}>{step.project.name}</div>
              <div style={{fontSize:13,color:"#5a7052",lineHeight:1.62}}>{step.project.desc}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [step,setStep]         = useState(0);
  const [profile,setProfile]   = useState({name:"",education:"",experience:"",interests:""});
  const [sk,setSk]             = useState([]);
  const [cs,setCs]             = useState("");
  const [results,setResults]   = useState(null);
  const [sel,setSel]           = useState(null);
  const [animated,setAnimated] = useState(false);
  const [tab,setTab]           = useState("overview");
  const [confetti,setConfetti] = useState(false);
  const [compare,setCompare]   = useState(false);
  const [compared,setCompared] = useState([]);
  const [cat,setCat]           = useState("All");
  const [hovered,setHovered]   = useState(null);

  useEffect(()=>{
    if(step===3){setTimeout(()=>setAnimated(true),380);setTimeout(()=>{setConfetti(true);setTimeout(()=>setConfetti(false),100)},550);}
    else setAnimated(false);
  },[step]);

  const toggle=s=>setSk(p=>p.includes(s)?p.filter(x=>x!==s):[...p,s]);
  const addCustom=()=>{const s=cs.trim();if(s&&!sk.includes(s)){setSk(p=>[...p,s]);setCs("");}};
  const analyze=()=>{
    const scored=CAREERS.map(c=>({...c,match:calcMatch(sk,c.skills),missing:getMissing(sk,c.skills)})).sort((a,b)=>b.match-a.match);
    setResults(scored);setSel(scored[0]);setTab("overview");setStep(3);
  };
  const reset=()=>{setStep(0);setResults(null);setSk([]);setProfile({name:"",education:"",experience:"",interests:""});setCompare(false);setCompared([]);};
  const toggleCmp=id=>setCompared(p=>p.includes(id)?p.filter(x=>x!==id):p.length<2?[...p,id]:[p[1],id]);

  const xp = results ? getXP(results[0].match, sk.length) : 0;

  /* shared style tokens */
  const W = {maxWidth:960,margin:"0 auto",padding:"48px 24px",position:"relative",zIndex:1};
  const BP = (c="#5C7A4A")=>({background:`linear-gradient(135deg,${c},${c==="#5C7A4A"?"#3d5c35":"#5C7A4A"})`,border:"none",borderRadius:14,padding:"14px 34px",color:"#fff",fontWeight:600,fontSize:15,cursor:"pointer",fontFamily:"'Outfit',sans-serif",boxShadow:`0 4px 16px ${c}44`});
  const BG = {background:"rgba(255,255,255,0.50)",backdropFilter:"blur(14px)",border:"1px solid rgba(92,122,74,0.22)",borderRadius:14,padding:"14px 34px",color:"#4a6040",fontWeight:600,fontSize:15,cursor:"pointer",fontFamily:"'Outfit',sans-serif"};
  const IP = {background:"rgba(255,255,255,0.65)",backdropFilter:"blur(12px)",border:"1px solid rgba(92,122,74,0.20)",borderRadius:12,padding:"13px 18px",color:"#253320",fontSize:15,width:"100%",outline:"none",fontFamily:"'Outfit',sans-serif"};
  const SL = {...IP,cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath fill='%235C7A4A' d='M0 0l5 6 5-6z'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 16px center"};
  const LB = {fontSize:11,fontWeight:700,letterSpacing:1.3,textTransform:"uppercase",color:"#8a9e82",marginBottom:8,display:"block"};

  /* ─── LANDING ─── */
  if(step===0) return (
    <div style={{minHeight:"100vh",overflow:"hidden"}}>
      <style>{CSS}</style><Background/><ParticleField/>
      <div style={W}>
        <div style={{textAlign:"center",padding:"72px 0 52px"}}>
          <div className="f0" style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 18px",borderRadius:99,background:"rgba(92,122,74,0.10)",backdropFilter:"blur(12px)",border:"1px solid rgba(92,122,74,0.22)",marginBottom:28}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:"#5C7A4A",display:"inline-block",animation:"pulse 2s ease infinite"}}/>
            <span style={{fontSize:11,fontWeight:700,letterSpacing:1.8,color:"#3d5c35",textTransform:"uppercase"}}>Expert-Curated Career Pathfinder</span>
          </div>
          <h1 className="f1" style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(40px,7vw,76px)",fontWeight:700,lineHeight:1.07,color:"#253320",marginBottom:16}}>
            Smart Career<br/>
            <span style={{color:"#5C7A4A",fontStyle:"italic",display:"inline-block",animation:"float 6s ease-in-out infinite"}}>Path Generator</span>
          </h1>
          <p className="f2" style={{fontSize:17,color:"#4a6040",maxWidth:500,margin:"0 auto 44px",lineHeight:1.8,fontWeight:400}}>
            Discover your ideal tech career, identify skill gaps, and follow a detailed expert-curated roadmap — with tools, resources, and milestone projects built in.
          </p>
          <div className="f3" style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginBottom:56}}>
            <button className="hbtn ripple-btn" style={BP()} onClick={()=>setStep(1)}>Start Your Analysis →</button>
            <button className="hbtn" style={BG} onClick={()=>setStep(1)}>Explore Career Paths</button>
          </div>
          <div className="f4" style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginBottom:60}}>
            {[{n:"5",l:"Career Paths"},{n:"40+",l:"Skills Tracked"},{n:"20+",l:"Tools per Path"},{n:"100%",l:"Predefined"}].map(s=>(
              <Glass key={s.l} style={{padding:"14px 22px",textAlign:"center",minWidth:88}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#3d5c35"}}>{s.n}</div>
                <div style={{fontSize:12,color:"#8a9e82",marginTop:2}}>{s.l}</div>
              </Glass>
            ))}
          </div>
        </div>
        <div className="f5" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:14}}>
          {CAREERS.map((c,i)=>(
            <Glass key={c.id} className="fcard" style={{padding:"24px 20px",cursor:"default",animationDelay:`${i*.07}s`}} onMouseEnter={()=>setHovered(c.id)} onMouseLeave={()=>setHovered(null)}>
              <div style={{fontSize:30,marginBottom:12,transition:"transform .3s",transform:hovered===c.id?"scale(1.22) rotate(6deg)":"none"}}>{c.icon}</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontWeight:600,fontSize:15,color:"#253320",marginBottom:5}}>{c.name}</div>
              <div style={{fontSize:12,color:"#8a9e82",lineHeight:1.55,marginBottom:12}}>{c.desc}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:11,fontWeight:700,color:c.color,background:`${c.color}14`,padding:"2px 8px",borderRadius:99}}>↑{c.growth}</span>
                <span style={{fontSize:11,color:"#8a9e82"}}>{c.demand}</span>
              </div>
            </Glass>
          ))}
        </div>
        <p style={{textAlign:"center",marginTop:40,fontSize:13,color:"#8a9e82"}}>No account required · Instant results · Expert-curated paths</p>
      </div>
    </div>
  );

  /* ─── PROFILE ─── */
  if(step===1) return (
    <div style={{minHeight:"100vh",overflow:"hidden"}} className="page-enter">
      <style>{CSS}</style><Background/><ParticleField/>
      <div style={W}>
        <StepIndicator current={1}/>
        <div className="f0" style={{marginBottom:28}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:700,color:"#253320",marginBottom:6}}>Tell us about yourself</h2>
          <p style={{color:"#4a6040",fontSize:15}}>Personalizes your career match scores and recommendations</p>
        </div>
        <Glass className="f1" style={{padding:44}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
            <div><label style={LB}>Your Name</label><input className="inp-focus" style={IP} placeholder="e.g. Alex Johnson" value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/></div>
            <div><label style={LB}>Interests & Goals</label><input className="inp-focus" style={IP} placeholder="e.g. web dev, AI, security…" value={profile.interests} onChange={e=>setProfile(p=>({...p,interests:e.target.value}))}/></div>
            <div><label style={LB}>Education Level</label>
              <select className="inp-focus" style={SL} value={profile.education} onChange={e=>setProfile(p=>({...p,education:e.target.value}))}>
                <option value="">Select education</option>{EDUCATION_OPTIONS.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
            <div><label style={LB}>Experience Level</label>
              <select className="inp-focus" style={SL} value={profile.experience} onChange={e=>setProfile(p=>({...p,experience:e.target.value}))}>
                <option value="">Select experience</option>{EXPERIENCE_OPTIONS.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          {profile.experience&&(
            <div style={{marginTop:24,padding:"16px 20px",background:"rgba(92,122,74,0.06)",borderRadius:12,border:"1px solid rgba(92,122,74,0.14)"}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1,color:"#8a9e82",textTransform:"uppercase",marginBottom:10}}>Experience Level</div>
              <div style={{display:"flex",gap:6,marginBottom:8}}>{EXPERIENCE_OPTIONS.map((o,i)=><div key={o} style={{flex:1,height:5,borderRadius:99,background:EXPERIENCE_OPTIONS.indexOf(profile.experience)>=i?"linear-gradient(90deg,#5C7A4A,#8BAF7A)":"rgba(92,122,74,0.12)",transition:"background .4s"}}/>)}</div>
              <div style={{fontSize:13,color:"#4a6040",fontWeight:500}}>{profile.experience}</div>
            </div>
          )}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:36}}>
            <button className="hbtn" style={BG} onClick={()=>setStep(0)}>← Back</button>
            <button className="hbtn ripple-btn" style={{...BP(),opacity:(!profile.education||!profile.experience)?.42:1,cursor:(!profile.education||!profile.experience)?"not-allowed":"pointer"}} onClick={()=>setStep(2)} disabled={!profile.education||!profile.experience}>Next: Select Skills →</button>
          </div>
        </Glass>
      </div>
    </div>
  );

  /* ─── SKILLS ─── */
  if(step===2) return (
    <div style={{minHeight:"100vh",overflow:"hidden"}} className="page-enter">
      <style>{CSS}</style><Background/><ParticleField/>
      <div style={W}>
        <StepIndicator current={2}/>
        <div className="f0" style={{marginBottom:28}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:700,color:"#253320",marginBottom:6}}>Select your skills</h2>
          <p style={{color:"#4a6040",fontSize:15}}>Be thorough — every skill improves your match accuracy</p>
        </div>
        <Glass className="f1" style={{padding:40}}>
          {/* Custom skill */}
          <div style={{display:"flex",gap:12,marginBottom:24}}>
            <input className="inp-focus" style={{...IP,flex:1}} placeholder="Add a custom skill…" value={cs} onChange={e=>setCs(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addCustom()}/>
            <button className="hbtn ripple-btn" style={{...BP(),padding:"13px 22px",fontSize:14}} onClick={addCustom}>+ Add</button>
          </div>
          {/* Category filter */}
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}}>
            {["All",...Object.keys(SKILL_CATEGORIES)].map(c=>(
              <button key={c} onClick={()=>setCat(c)} style={{padding:"5px 14px",borderRadius:99,fontSize:12,fontWeight:600,cursor:"pointer",border:"none",background:cat===c?"linear-gradient(135deg,#5C7A4A,#3d5c35)":"rgba(255,255,255,0.55)",color:cat===c?"#fff":"#5C7A4A",backdropFilter:"blur(10px)",border:cat===c?"none":"1px solid rgba(92,122,74,0.20)",transition:"all .2s",fontFamily:"'Outfit',sans-serif"}}>
                {c}
              </button>
            ))}
          </div>
          {/* Chips */}
          <div style={{display:"flex",flexWrap:"wrap",gap:9,marginBottom:22}}>
            {(()=>{
              const all=[...new Set(CAREERS.flatMap(c=>c.skills))].sort();
              const filtered=cat==="All"?all:(SKILL_CATEGORIES[cat]||[]);
              return [...filtered,...(cat==="All"?sk.filter(s=>!all.includes(s)):[])].map(skill=>{
                const active=sk.includes(skill);
                return(
                  <button key={skill} className={`chip${active?" active":""}`} onClick={()=>toggle(skill)} style={{background:active?"rgba(92,122,74,0.15)":"rgba(255,255,255,0.58)",border:`1.5px solid ${active?"rgba(92,122,74,0.55)":"rgba(92,122,74,0.18)"}`,borderRadius:99,padding:"7px 15px",color:active?"#3d5c35":"#5a7052",cursor:"pointer",fontSize:13,fontWeight:active?600:400,backdropFilter:"blur(8px)",fontFamily:"'Outfit',sans-serif",boxShadow:active?"0 2px 10px rgba(92,122,74,0.18)":"none"}}>
                    {active&&<span style={{marginRight:5,fontSize:10}}>✓</span>}{skill}
                  </button>
                );
              });
            })()}
          </div>
          {/* Live preview */}
          {sk.length>0&&(
            <div style={{padding:"16px 20px",background:"rgba(92,122,74,0.07)",borderRadius:14,border:"1px solid rgba(92,122,74,0.16)",marginBottom:24}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1.2,color:"#8a9e82",textTransform:"uppercase",marginBottom:12}}>Live Match Preview</div>
              <div style={{display:"grid",gap:10}}>
                {CAREERS.slice(0,3).map(c=>{const m=calcMatch(sk,c.skills);return(
                  <div key={c.id} style={{display:"grid",gridTemplateColumns:"22px 1fr 42px",gap:10,alignItems:"center"}}>
                    <span style={{fontSize:15}}>{c.icon}</span>
                    <div style={{background:"rgba(92,122,74,0.08)",borderRadius:99,height:5,overflow:"hidden"}}>
                      <div style={{width:`${m}%`,height:"100%",background:`linear-gradient(90deg,${c.color},${c.colorLight})`,borderRadius:99,transition:"width .55s ease"}}/>
                    </div>
                    <span style={{fontSize:12,fontWeight:700,color:c.color,textAlign:"right"}}>{m}%</span>
                  </div>
                );})}
              </div>
            </div>
          )}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:13,color:sk.length>0?"#5C7A4A":"#8a9e82",fontWeight:sk.length>0?700:400}}>{sk.length>0?`✓ ${sk.length} skill${sk.length!==1?"s":""} selected`:"Select at least one skill"}</span>
            <div style={{display:"flex",gap:12}}>
              <button className="hbtn" style={BG} onClick={()=>setStep(1)}>← Back</button>
              <button className="hbtn ripple-btn" style={{...BP(),opacity:sk.length===0?.4:1,cursor:sk.length===0?"not-allowed":"pointer"}} onClick={analyze} disabled={sk.length===0}>Analyze My Career 🚀</button>
            </div>
          </div>
        </Glass>
      </div>
    </div>
  );

  /* ─── RESULTS ─── */
  if(step===3&&results) {
    const top3=results.slice(0,3);
    const career=sel||results[0];
    const roadmap=ROADMAPS[career.id];

    return (
      <div style={{minHeight:"100vh",overflow:"hidden"}} className="page-enter">
        <style>{CSS}</style><Background/><ParticleField/><Confetti active={confetti}/>
        <div style={W}>

          {/* Header */}
          <div className="f0" style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:16}}>
            <div>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:1.8,color:"#8a9e82",textTransform:"uppercase",marginBottom:8}}>Analysis Complete</div>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:700,color:"#253320"}}>{profile.name?`${profile.name.split(" ")[0]}'s Career Report 🌿`:"Your Career Report 🌿"}</h2>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>{setCompare(c=>!c);setCompared([]);}} style={{...BG,padding:"10px 18px",fontSize:13,background:compare?"rgba(92,122,74,0.14)":"rgba(255,255,255,0.50)",border:`1px solid ${compare?"rgba(92,122,74,0.45)":"rgba(92,122,74,0.22)"}`,color:compare?"#3d5c35":"#4a6040"}}>
                {compare?"✓ Compare Mode":"⇆ Compare"}
              </button>
              <button className="hbtn" style={{...BG,padding:"10px 18px",fontSize:13}} onClick={reset}>↩ Start Over</button>
            </div>
          </div>

          {/* XP */}
          <div className="f1" style={{marginBottom:18}}><XPBadge xp={xp}/></div>

          {/* Top 3 cards */}
          <div className="f2" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(252px,1fr))",gap:16,marginBottom:20}}>
            {top3.map((c,i)=>{
              const isSelected=sel?.id===c.id, inCmp=compared.includes(c.id);
              return(
                <Glass key={c.id} className="career-card" onClick={()=>compare?toggleCmp(c.id):(setSel(c),setTab("overview"))} style={{padding:28,cursor:"pointer",border:`1.5px solid ${compare&&inCmp?"#5C7A4A":isSelected&&!compare?"rgba(92,122,74,0.60)":"rgba(255,255,255,0.75)"}`,background:isSelected&&!compare?"rgba(92,122,74,0.09)":compare&&inCmp?"rgba(92,122,74,0.11)":"rgba(255,255,255,0.55)",position:"relative",overflow:"hidden",animationDelay:`${i*.1}s`}}>
                  {i===0&&<div style={{position:"absolute",top:0,right:0,background:"linear-gradient(135deg,#5C7A4A,#3d5c35)",color:"#fff",fontSize:10,fontWeight:700,letterSpacing:.8,padding:"5px 12px",borderBottomLeftRadius:12,textTransform:"uppercase"}}>Best Match</div>}
                  {compare&&<div style={{position:"absolute",top:10,left:10,width:22,height:22,borderRadius:6,border:`2px solid ${inCmp?"#5C7A4A":"rgba(92,122,74,0.3)"}`,background:inCmp?"#5C7A4A":"transparent",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,transition:"all .2s"}}>{inCmp?"✓":""}</div>}
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
                    <div style={{width:48,height:48,borderRadius:14,background:`${c.color}14`,border:`1px solid ${c.color}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{c.icon}</div>
                    <div><div style={{fontFamily:"'Playfair Display',serif",fontWeight:600,fontSize:16,color:"#253320"}}>{c.name}</div><div style={{fontSize:12,color:"#8a9e82"}}>{c.salary}</div></div>
                  </div>
                  <ProgressBar pct={c.match} color={c.color} animated={animated} h={7}/>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10}}>
                    <span style={{fontSize:15,fontWeight:700,color:c.color}}><Counter target={animated?c.match:0}/>%</span>
                    <div style={{display:"flex",gap:6}}>
                      <span style={{fontSize:11,fontWeight:600,color:c.color,background:`${c.color}12`,padding:"2px 8px",borderRadius:99}}>{c.demand}</span>
                      <span style={{fontSize:11,color:"#8a9e82",background:"rgba(92,122,74,0.08)",padding:"2px 8px",borderRadius:99}}>↑{c.growth}</span>
                    </div>
                  </div>
                </Glass>
              );
            })}
          </div>

          {/* Compare panel */}
          {compare&&compared.length===2&&(()=>{
            const c1=results.find(r=>r.id===compared[0]), c2=results.find(r=>r.id===compared[1]);
            return(
              <Glass className="f2" style={{padding:32,marginBottom:20}}>
                <h4 style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:"#253320",marginBottom:20}}>Career Comparison</h4>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:22}}>
                  {[c1,c2].map(c=><div key={c.id} style={{textAlign:"center",padding:16,background:`${c.color}08`,borderRadius:14,border:`1px solid ${c.color}20`}}><div style={{fontSize:28,marginBottom:6}}>{c.icon}</div><div style={{fontFamily:"'Playfair Display',serif",fontWeight:600,color:"#253320",fontSize:15}}>{c.name}</div></div>)}
                </div>
                <div style={{display:"grid",gap:10}}>
                  {[{k:"Match",v1:`${c1.match}%`,v2:`${c2.match}%`,n1:c1.match,n2:c2.match,num:true},{k:"Salary",v1:c1.salary,v2:c2.salary},{k:"Growth",v1:`↑${c1.growth}`,v2:`↑${c2.growth}`},{k:"Demand",v1:c1.demand,v2:c2.demand},{k:"Missing",v1:`${c1.missing.length} skills`,v2:`${c2.missing.length} skills`,n1:-c1.missing.length,n2:-c2.missing.length,num:true}].map(m=>(
                    <div key={m.k} style={{display:"grid",gridTemplateColumns:"1fr 72px 1fr",gap:10,alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(92,122,74,0.08)"}}>
                      <div style={{textAlign:"right",fontSize:14,fontWeight:m.num&&m.n1>m.n2?700:400,color:m.num&&m.n1>m.n2?"#3d5c35":"#4a6040"}}>{m.v1}{m.num&&m.n1>m.n2&&<span style={{marginLeft:6,fontSize:11,color:"#5C7A4A"}}>✓</span>}</div>
                      <div style={{textAlign:"center",fontSize:11,fontWeight:700,letterSpacing:.8,color:"#8a9e82",textTransform:"uppercase"}}>{m.k}</div>
                      <div style={{fontSize:14,fontWeight:m.num&&m.n2>m.n1?700:400,color:m.num&&m.n2>m.n1?"#3d5c35":"#4a6040"}}>{m.num&&m.n2>m.n1&&<span style={{marginRight:6,fontSize:11,color:"#5C7A4A"}}>✓</span>}{m.v2}</div>
                    </div>
                  ))}
                </div>
              </Glass>
            );
          })()}

          {/* Detail panel */}
          {career&&!compare&&(
            <Glass className="f3" style={{padding:36,marginBottom:20}}>
              {/* Career header */}
              <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:26,paddingBottom:22,borderBottom:"1px solid rgba(92,122,74,0.10)"}}>
                <div style={{width:64,height:64,borderRadius:18,background:`${career.color}14`,border:`1px solid ${career.color}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,flexShrink:0,animation:"float 5s ease-in-out infinite"}}>{career.icon}</div>
                <div style={{flex:1}}>
                  <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"#253320",marginBottom:4}}>{career.name}</h3>
                  <div style={{color:"#5a7052",fontSize:14,marginBottom:10}}>{career.desc}</div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {[{l:"Salary",v:career.salary},{l:"Growth",v:`↑${career.growth}`},{l:"Demand",v:career.demand}].map(m=>(
                      <span key={m.l} style={{fontSize:12,background:"rgba(92,122,74,0.09)",padding:"4px 12px",borderRadius:99,color:"#4a6040"}}><strong style={{color:"#253320"}}>{m.v}</strong> {m.l}</span>
                    ))}
                  </div>
                </div>
                <div style={{flexShrink:0,textAlign:"center"}}>
                  <RadarChart career={career} userSkills={sk} size={170}/>
                  <div style={{fontSize:11,color:"#8a9e82",fontWeight:500,marginTop:4}}>Skill Radar</div>
                </div>
              </div>

              {/* Tabs */}
              <div style={{display:"flex",gap:3,marginBottom:26,background:"rgba(92,122,74,0.06)",backdropFilter:"blur(14px)",borderRadius:14,padding:4,border:"1px solid rgba(92,122,74,0.09)"}}>
                {[{id:"overview",label:"📈 Overview"},{id:"matches",label:"✓ Skills"},{id:"gaps",label:"⚠ Gaps"},{id:"roadmap",label:"🗺 Path"}].map(t=>(
                  <button key={t.id} className="tab-btn" onClick={()=>setTab(t.id)} style={{flex:1,padding:"10px 8px",borderRadius:10,border:"none",cursor:"pointer",background:tab===t.id?"rgba(255,255,255,0.80)":"transparent",color:tab===t.id?"#3d5c35":"#8a9e82",fontWeight:tab===t.id?700:500,fontSize:13,fontFamily:"'Outfit',sans-serif",boxShadow:tab===t.id?"0 2px 10px rgba(92,122,74,0.13)":"none"}}>{t.label}</button>
                ))}
              </div>

              {/* OVERVIEW */}
              {tab==="overview"&&(
                <div style={{animation:"fadeIn .35s ease"}}>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(138px,1fr))",gap:14,marginBottom:22}}>
                    {[{icon:"🎯",label:"Match Score",val:career.match,suffix:"%",color:career.color},{icon:"✅",label:"Skills Owned",val:career.skills.length-career.missing.length,suffix:`/${career.skills.length}`,color:"#5C7A4A"},{icon:"📚",label:"To Learn",val:career.missing.length,suffix:"",color:"#7A6E3C"},{icon:"📅",label:"Timeline",val:6,suffix:" mo",color:"#3C6B5C"}].map(m=>(
                      <div key={m.label} style={{background:"rgba(255,255,255,0.45)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.65)",borderRadius:14,padding:"18px 14px",textAlign:"center",animation:"scaleIn .4s ease both"}}>
                        <div style={{fontSize:22,marginBottom:8}}>{m.icon}</div>
                        <div style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:700,color:m.color}}><Counter target={m.val}/>{m.suffix}</div>
                        <div style={{fontSize:11,fontWeight:700,letterSpacing:.8,color:"#8a9e82",textTransform:"uppercase",marginTop:4}}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                  {/* Roadmap path title banner */}
                  <div style={{padding:"16px 20px",background:`${career.color}09`,border:`1px solid ${career.color}20`,borderRadius:14,display:"flex",alignItems:"center",gap:14}}>
                    <div style={{fontSize:28}}>{career.icon}</div>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:"#253320",marginBottom:2}}>{roadmap.title}</div>
                      <div style={{fontSize:13,color:"#5a7052"}}>Expert-curated · {roadmap.duration} · {roadmap.steps.length} phases · tools, resources & projects included</div>
                    </div>
                    <button className="hbtn" style={{...BP(career.color),padding:"9px 20px",fontSize:13,marginLeft:"auto",flexShrink:0}} onClick={()=>setTab("roadmap")}>View Path →</button>
                  </div>
                </div>
              )}

              {/* SKILLS */}
              {tab==="matches"&&(
                <div style={{animation:"fadeIn .35s ease"}}>
                  <p style={{color:"#5a7052",marginBottom:20,fontSize:14}}>You have <strong style={{color:"#253320"}}>{career.skills.length-career.missing.length}</strong> of <strong style={{color:"#253320"}}>{career.skills.length}</strong> required skills.</p>
                  <div style={{display:"grid",gap:10}}>
                    {career.skills.map((s,i)=>{
                      const has=!career.missing.includes(s);
                      return(
                        <div key={s} className="rrow" style={{display:"flex",alignItems:"center",gap:14,padding:"13px 16px",background:"rgba(255,255,255,0.45)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(255,255,255,0.65)",animation:`slideR .38s ease ${i*.04}s both`}}>
                          <div style={{width:26,height:26,borderRadius:8,background:has?"rgba(92,122,74,0.13)":"rgba(180,80,80,0.09)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:has?"#3d5c35":"#8B4545",flexShrink:0}}>{has?"✓":"✗"}</div>
                          <span style={{flex:1,fontWeight:500,color:"#253320",fontSize:14}}>{s}</span>
                          <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:99,background:has?"rgba(92,122,74,0.10)":"rgba(180,80,80,0.08)",color:has?"#3d5c35":"#8B4545",textTransform:"uppercase",letterSpacing:.5}}>{has?"Acquired":"Missing"}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* GAPS */}
              {tab==="gaps"&&(
                <div style={{animation:"fadeIn .35s ease"}}>
                  {career.missing.length===0?(
                    <div style={{textAlign:"center",padding:"44px 0"}}>
                      <div style={{fontSize:50,marginBottom:14}}>🎉</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#253320",marginBottom:8}}>No skill gaps!</div>
                      <div style={{color:"#5a7052"}}>You have all required skills — start applying for {career.name} roles.</div>
                    </div>
                  ):(
                    <>
                      <p style={{color:"#5a7052",marginBottom:18,fontSize:14}}><strong style={{color:"#253320"}}>{career.missing.length} skill{career.missing.length!==1?"s":""}</strong> to acquire</p>
                      <div style={{display:"grid",gap:10}}>
                        {career.missing.map((s,i)=>{
                          const lv=Math.min(i,2),lvls=["Beginner","Intermediate","Advanced"],lc=["#5C7A4A","#7A6E3C","#6B4A3C"];
                          return(
                            <div key={s} className="rrow" style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"13px 16px",background:"rgba(255,255,255,0.45)",backdropFilter:"blur(10px)",borderRadius:12,border:"1px solid rgba(255,255,255,0.65)",animation:`slideL .38s ease ${i*.04}s both`}}>
                              <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:8,height:8,borderRadius:"50%",background:lc[lv],flexShrink:0}}/><span style={{fontWeight:500,color:"#253320",fontSize:14}}>{s}</span></div>
                              <span style={{fontSize:11,fontWeight:700,padding:"4px 12px",borderRadius:99,background:`${lc[lv]}13`,color:lc[lv],border:`1px solid ${lc[lv]}28`,textTransform:"uppercase",letterSpacing:.5}}>{lvls[lv]}</span>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* PREDEFINED ROADMAP */}
              {tab==="roadmap"&&roadmap&&(
                <div style={{animation:"fadeIn .35s ease"}}>
                  {/* Path banner */}
                  <div style={{display:"flex",alignItems:"center",gap:14,padding:"16px 20px",background:`${career.color}08`,border:`1px solid ${career.color}1C`,borderRadius:14,marginBottom:24}}>
                    <div style={{fontSize:26}}>{career.icon}</div>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:17,color:"#253320",marginBottom:2}}>{roadmap.title}</div>
                      <div style={{fontSize:12,color:"#5a7052"}}>Expert-curated · {roadmap.duration} · {roadmap.steps.length} phases — includes tools, resources & milestone projects</div>
                    </div>
                  </div>
                  {/* Phase cards — collapsible timeline */}
                  <div style={{position:"relative"}}>
                    <div style={{position:"absolute",left:22,top:46,bottom:60,width:2,background:"linear-gradient(180deg,rgba(92,122,74,0.28),rgba(92,122,74,0.04))",borderRadius:99,zIndex:0}}/>
                    <div style={{display:"grid",gap:14}}>
                      {roadmap.steps.map((s,i)=><PhaseCard key={i} step={s} index={i} career={career} animated={animated}/>)}
                    </div>
                  </div>
                </div>
              )}
            </Glass>
          )}

          {/* All careers bar */}
          <Glass className="f4" style={{padding:30}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h4 style={{fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:17,color:"#253320"}}>All Career Compatibility</h4>
              <span style={{fontSize:12,color:"#8a9e82"}}>{sk.length} skills analyzed</span>
            </div>
            <div style={{display:"grid",gap:14}}>
              {results.map(c=>(
                <div key={c.id} className="rrow" style={{display:"grid",gridTemplateColumns:"38px 1fr auto 58px",alignItems:"center",gap:14,padding:"6px 8px",borderRadius:10,cursor:"pointer"}} onClick={()=>!compare&&(setSel(c),setTab("overview"))}>
                  <div style={{width:36,height:36,borderRadius:10,background:`${c.color}12`,border:`1px solid ${c.color}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{c.icon}</div>
                  <div><div style={{fontWeight:500,fontSize:13.5,color:"#253320",marginBottom:6}}>{c.name}</div><ProgressBar pct={c.match} color={c.color} animated={animated} h={5}/></div>
                  <span style={{fontSize:12,color:"#8a9e82",whiteSpace:"nowrap"}}>{c.salary}</span>
                  <span style={{fontWeight:800,fontSize:15,color:c.color,textAlign:"right"}}><Counter target={animated?c.match:0}/>%</span>
                </div>
              ))}
            </div>
          </Glass>

        </div>
      </div>
    );
  }

  return null;
}
