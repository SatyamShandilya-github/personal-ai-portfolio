import React, { useEffect, useMemo, useRef, useState } from "react";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const fallbackProfile = {
  name: "Satyam Shandilya",
  headline: "AI / ML & Data Science Enthusiast",
  summary: "I’m a Computer Science student at KIIT University, exploring the intersection of machine learning, data science and generative AI. I enjoy turning ideas and data into useful, thoughtfully designed applications.",
  education: [{
    degree: "B.Tech — Computer Science & Engineering (AI & ML)",
    institution: "KIIT University",
    location: "Bhubaneswar, India",
    duration: "2024 — 2028"
  }],
  projects: [
    { name: "Student Placement Predictor", description: "A machine learning application that estimates placement outcomes from academic and skill-related features, supported by exploratory analysis and an interactive Streamlit interface.", technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"], category: "MACHINE LEARNING", number: "01" },
    { name: "Awaz Do", description: "An AI-assisted civic issue reporting concept that helps people describe local problems, identify relevant authorities and prepare complaint drafts.", technologies: ["AI", "Python", "Web Development"], category: "AI FOR IMPACT", number: "02" },
    { name: "SentimentAI", description: "An NLP application that classifies movie reviews as positive or negative using TF-IDF features and Logistic Regression, with prediction confidence displayed in a Streamlit UI.", technologies: ["Python", "NLP", "TF-IDF", "Scikit-learn", "Streamlit"], category: "NATURAL LANGUAGE PROCESSING", number: "03" },
    { name: "Exploratory Data Analysis", description: "A data analysis project focused on cleaning, exploring and visualising datasets to uncover patterns and useful insights.", technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"], category: "DATA ANALYTICS", number: "04" }
  ],
  skills: {
    "LANGUAGES": ["Python", "Java", "C"],
    "DATA SCIENCE": ["Pandas", "NumPy", "EDA", "Data Visualisation"],
    "MACHINE LEARNING": ["Scikit-learn", "Regression", "Classification", "Model Evaluation"],
    "TOOLS & PLATFORMS": ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab", "Streamlit"]
  },
  certifications: ["Advanced Python Programming — AI Adventures Academy", "AI / ML & Machine Learning — Digital Byte Solutions"],
  links: {
    github: "https://github.com/SatyamShandilya-github",
    linkedin: "https://www.linkedin.com/in/satyam-shandilya-172768400/",
    leetcode: "https://leetcode.com/u/Satyam8191/"
  }
};

function pick(obj, keys, fallback = "") {
  for (const key of keys) if (obj?.[key] != null && obj[key] !== "") return obj[key];
  return fallback;
}
function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") return Object.values(value);
  return [];
}
function normalizeProfile(raw) {
  if (!raw || typeof raw !== "object") return fallbackProfile;
  const projects = asArray(pick(raw, ["projects", "Projects"], fallbackProfile.projects)).map((p, i) => {
    if (typeof p === "string") return { ...fallbackProfile.projects[i % 4], name: p };
    return {
      name: pick(p, ["name", "title", "project_name"], "Project"),
      description: pick(p, ["description", "about", "details", "summary"], "Project details coming soon."),
      technologies: asArray(pick(p, ["technologies", "tech_stack", "tools", "tech"], [])).map(x => typeof x === "string" ? x : x?.name).filter(Boolean),
      category: pick(p, ["category", "type"], "PROJECT"),
      number: String(i + 1).padStart(2, "0"),
      link: pick(p, ["link", "github", "url"], "")
    };
  });
  const rawSkills = pick(raw, ["skills", "technical_skills"], fallbackProfile.skills);
  let skills = rawSkills;
  if (Array.isArray(rawSkills)) skills = { "TECH STACK": rawSkills.map(s => typeof s === "string" ? s : s?.name).filter(Boolean) };
  const rawLinks = pick(raw, ["links", "social_links", "profiles"], fallbackProfile.links);
  return {
    ...fallbackProfile,
    ...raw,
    name: pick(raw, ["name", "full_name"], fallbackProfile.name),
    headline: pick(raw, ["headline", "title", "role"], fallbackProfile.headline),
    summary: pick(raw, ["summary", "profile_summary", "about", "bio"], fallbackProfile.summary),
    education: asArray(pick(raw, ["education"], fallbackProfile.education)),
    projects: projects.length ? projects : fallbackProfile.projects,
    skills: skills && typeof skills === "object" ? skills : fallbackProfile.skills,
    certifications: asArray(pick(raw, ["certifications", "certificates"], fallbackProfile.certifications)),
    links: {
      github: pick(rawLinks, ["github", "GitHub"], fallbackProfile.links.github),
      linkedin: pick(rawLinks, ["linkedin", "LinkedIn"], fallbackProfile.links.linkedin),
      leetcode: pick(rawLinks, ["leetcode", "LeetCode"], fallbackProfile.links.leetcode)
    }
  };
}

function Icon({ name }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 4.1 4.8 4.8 0 0 0 18.9 1S17.7.7 15 2.5a13.4 13.4 0 0 0-7 0C5.3.7 4.1 1 4.1 1A4.8 4.8 0 0 0 4 4.1a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.7V22"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
    code: <><path d="m16 18 6-6-6-6M8 6l-6 6 6 6m6-14-4 16"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    external: <><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function getFollowUpSuggestions(question) {
  const q = (question || "").toLowerCase();

  if (/project|placement predictor|awaz do|sentimentai|exploratory data|eda/.test(q)) {
    if (/placement predictor/.test(q)) return ["How does the model make predictions?", "Which technologies were used?"];
    if (/awaz do/.test(q)) return ["How does Awaz Do help citizens?", "What was Satyam's contribution?"];
    if (/sentimentai|sentiment analysis/.test(q)) return ["How does the sentiment model work?", "Why use TF-IDF and Logistic Regression?"];
    if (/exploratory data|\beda\b/.test(q)) return ["What insights did the analysis uncover?", "Which visualisations did he create?"];
    return ["Explain the Student Placement Predictor", "Tell me about Awaz Do", "How does SentimentAI work?"];
  }

  if (/skill|tech stack|technology|technologies|programming|language|tools/.test(q)) {
    return ["Which machine learning tools does he use?", "Which projects demonstrate these skills?"];
  }

  if (/education|college|university|degree|study/.test(q)) {
    return ["What is his current technical focus?", "What projects has he built during college?"];
  }

  if (/experience|intern|work|contribution|role/.test(q)) {
    return ["What has he contributed to his projects?", "Which technical skills can he bring to an internship?"];
  }

  if (/contact|github|linkedin|leetcode|hire|reach/.test(q)) {
    return ["Show me his GitHub projects", "What is his technical background?"];
  }

  if (/satyam|about him|about himself|introduce|who is/.test(q)) {
    return ["Tell me about his projects", "What is his technical skill set?"];
  }

  return ["Tell me about his projects", "What is his technical skill set?"];
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey! I’m Satyam’s AI portfolio assistant. Ask me about his projects, skills, or experience." }
  ]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("idle");
  const bottomRef = useRef(null);
  const latestUserQuestion = [...messages].reverse().find(message => message.role === "user")?.content || "";
  const suggestions = latestUserQuestion
    ? getFollowUpSuggestions(latestUserQuestion)
    : ["Tell me about Satyam", "Tell me about his projects"];

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, open]);

  async function sendMessage(text = question) {
    const clean = text.trim();
    if (!clean || busy) return;
    const previous = messages.slice(1);
    setQuestion("");
    setMessages(current => [...current, { role: "user", content: clean }, { role: "assistant", content: "" }]);
    setBusy(true);
    setStatus("connecting");
    try {
      const response = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: clean, history: previous })
      });
      if (!response.ok) throw new Error(`Backend returned ${response.status}`);
      if (!response.body) throw new Error("Streaming is not supported by this browser.");
      setStatus("online");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages(current => {
          const updated = [...current];
          updated[updated.length - 1] = { role: "assistant", content: answer };
          return updated;
        });
      }
    } catch (error) {
      setStatus("offline");
      setMessages(current => {
        const updated = [...current];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "I couldn’t reach the portfolio backend. Make sure FastAPI is running at " + API_BASE + " and try again."
        };
        return updated;
      });
    } finally {
      setBusy(false);
    }
  }

  return <>
    <button className="assistant-launcher" onClick={() => setOpen(v => !v)} aria-label="Open AI assistant">
      {open ? <Icon name="close"/> : <><span className="launcher-spark"><Icon name="spark"/></span><span>Ask my AI</span></>}
    </button>
    {open && <section className="chat-panel" aria-label="AI portfolio assistant">
      <div className="chat-head">
        <div className="chat-avatar"><Icon name="spark"/></div>
        <div><strong>Portfolio AI</strong><span><i className={status === "offline" ? "dot offline" : "dot"} />{status === "offline" ? "Backend unavailable" : "Ask me anything"}</span></div>
        <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close chat"><Icon name="close"/></button>
      </div>
      <div className="chat-messages">
        {messages.map((m, i) => <div className={`message ${m.role}`} key={i}><span>{m.role === "assistant" ? "AI" : "YOU"}</span><p>{m.content || (busy ? "Thinking…" : "")}</p></div>)}
        <div ref={bottomRef}/>
      </div>
      {!busy && <div className="chat-suggestions" aria-label="Suggested follow-up questions">
        {suggestions.map(s => <button key={s} onClick={() => sendMessage(s)}>{s}<span aria-hidden="true"> ↗</span></button>)}
      </div>}
      <form className="chat-input" onSubmit={e => { e.preventDefault(); sendMessage(); }}>
        <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about Satyam…" maxLength={2000} />
        <button type="submit" disabled={!question.trim() || busy} aria-label="Send message"><Icon name="send"/></button>
      </form>
      <div className="chat-foot">AI responses may be inaccurate. Verify important details.</div>
    </section>}
  </>;
}

function App() {
  const [rawProfile, setRawProfile] = useState(null);
  const [profileState, setProfileState] = useState("loading");
  const [menuOpen, setMenuOpen] = useState(false);
  const profile = useMemo(() => normalizeProfile(rawProfile), [rawProfile]);
  const projects = profile.projects || fallbackProfile.projects;

  useEffect(() => {
    fetch(`${API_BASE}/profile`)
      .then(r => { if (!r.ok) throw new Error("Profile endpoint unavailable"); return r.json(); })
      .then(data => { setRawProfile(data); setProfileState("connected"); })
      .catch(() => { setRawProfile(fallbackProfile); setProfileState("fallback"); });
  }, []);

  const name = profile.name || fallbackProfile.name;
  const summary = profile.summary || fallbackProfile.summary;
  const education = asArray(profile.education);
  const links = profile.links || fallbackProfile.links;
  const skillGroups = profile.skills || fallbackProfile.skills;

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SATYAM<span>/PORTFOLIO</span></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation"><Icon name="menu"/></button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {["About", "Projects", "Stack", "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="nav-cta" href={links.github} target="_blank" rel="noreferrer">GitHub <Icon name="external"/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR INTERESTING OPPORTUNITIES</div>
          <h1>Building<br/><span className="gradient-text">intelligence.</span><br/>Creating impact<span className="period">.</span></h1>
          <p className="hero-sub">I’m <strong>{name}</strong> — {profile.headline || fallbackProfile.headline}. I build with data, machine learning and curiosity.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow"/></a>
            <a className="button button-ghost" href="#contact">Let's connect</a>
          </div>
          <div className="hero-meta"><span><b>01</b> / AI & MACHINE LEARNING</span><span><b>02</b> / DATA-DRIVEN PRODUCTS</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="core-card">
            <div className="core-top"><span>PERSONAL AI SYSTEM</span><span className="live"><i/> LIVE</span></div>
            <div className="core-symbol"><div className="core-ring"><Icon name="spark"/></div></div>
            <div className="core-title">Human curiosity.<br/><span>Machine intelligence.</span></div>
            <div className="core-bottom"><span>PYTHON · ML · GENAI</span><span>v.01</span></div>
          </div>
          <div className="float-tag tag-top"><span className="tag-dot purple"/> MODEL THINKING</div>
          <div className="float-tag tag-bottom"><span className="tag-dot green"/> BUILDING IN PUBLIC</div>
          <div className="visual-index">FIG 01 — SYSTEM OVERVIEW</div>
        </div>
        <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner"><span className="strip-label">CURRENT FOCUS</span><div>Machine Learning <b>✳</b> Data Science <b>✳</b> Generative AI <b>✳</b> Building useful things</div></div>
      </section>

      <section className="content-section section-wrap about-section" id="about">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PROMPTS</div>
        <div className="section-heading-row"><h2>Curious by nature.<br/><span className="muted-heading">Builder by practice.</span></h2><p className="section-lead">{summary}</p></div>
        <div className="about-grid">
          <div className="about-note"><span className="note-index">A / 01</span><div className="big-quote">“</div><p>I believe the best technology doesn't just look impressive. It solves something real.</p><span className="note-caption">A PERSONAL BUILD PHILOSOPHY</span></div>
          <div className="education-card">
            <div className="card-topline"><span>EDUCATION</span><span>01 RECORD</span></div>
            {education.length ? education.map((e, i) => <div className="education-item" key={i}><div className="edu-icon">◎</div><div><h3>{pick(e, ["degree", "qualification", "course", "program"], typeof e === "string" ? e : "Computer Science & Engineering")}</h3><p>{pick(e, ["institution", "school", "university"], "KIIT University")}</p><span>{pick(e, ["duration", "year", "period"], "2024 — 2028")}</span></div></div>) : <div className="education-item"><div className="edu-icon">◎</div><div><h3>B.Tech — CSE (AI & ML)</h3><p>KIIT University</p><span>2024 — 2028</span></div></div>}
            <div className="edu-footer">BHUBANESWAR, INDIA <span>●</span> COMPUTER SCIENCE</div>
          </div>
        </div>
      </section>

      <section className="content-section projects-section" id="projects">
        <div className="section-wrap">
          <div className="section-kicker">02 / SELECTED WORK</div>
          <div className="section-heading-row"><h2>Ideas into<br/><span className="muted-heading">working systems.</span></h2><p className="section-lead">A few experiments and applications across machine learning, NLP and data analysis. Each one taught me something new.</p></div>
          <div className="project-grid">
            {projects.map((project, i) => <article className={`project-card project-${i % 4}`} key={`${project.name}-${i}`}>
              <div className="project-card-head"><span>{project.category || "PROJECT"}</span><span>{project.number || String(i + 1).padStart(2, "0")}</span></div>
              <div className="project-art">
                {i % 4 === 0 ? <div className="chart-art"><div className="chart-label">PLACEMENT PROBABILITY</div><div className="chart-bars"><i/><i/><i/><i/><i/><i/><i/></div><div className="chart-axis"><span>01</span><span>02</span><span>03</span><span>04</span></div></div> :
                 i % 4 === 1 ? <div className="signal-art"><div className="signal-ring">AWAZ<br/><b>DO</b></div><span className="signal-line line-one"/><span className="signal-line line-two"/><span className="signal-line line-three"/></div> :
                 i % 4 === 2 ? <div className="sentiment-art"><div className="sentiment-word">POSITIVE<span>↗</span></div><div className="sentiment-meter"><i/></div><div className="sentiment-foot">SENTIMENT ANALYSIS / NLP</div></div> :
                 <div className="data-art"><div className="data-donut"><span>EDA</span></div><div className="data-legend"><i/><i/><i/><i/></div></div>}
              </div>
              <div className="project-body"><h3>{project.name}</h3><p>{project.description}</p><div className="tech-list">{asArray(project.technologies).map((tech, j) => <span key={j}>{typeof tech === "string" ? tech : tech?.name}</span>)}</div>
                {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">VIEW PROJECT <Icon name="arrow"/></a>}
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="content-section section-wrap stack-section" id="stack">
        <div className="section-kicker">03 / TOOLS OF THE TRADE</div>
        <div className="section-heading-row"><h2>The stack<br/><span className="muted-heading">I build with.</span></h2><p className="section-lead">A growing toolkit for exploring data, training models and shipping useful applications.</p></div>
        <div className="skills-layout">
          <div className="skills-intro"><div className="skills-orb"><Icon name="code"/></div><h3>Always learning.<br/>Always shipping.</h3><p>Technologies are tools. Understanding the problem comes first.</p></div>
          <div className="skill-groups">{Object.entries(skillGroups).map(([group, values]) => <div className="skill-group" key={group}><span>{group}</span><div>{asArray(values).map((v, i) => <b key={i}>{typeof v === "string" ? v : v?.name || String(v)}</b>)}</div></div>)}</div>
        </div>
        <div className="cert-row"><span className="cert-label">CERTIFICATIONS & LEARNING</span><div>{asArray(profile.certifications).map((c, i) => <span key={i}>{typeof c === "string" ? c : pick(c, ["name", "title"], "Certification")}</span>)}</div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div className="section-kicker">04 / OPEN CHANNEL</div>
          <h2>Have a good problem?<br/><span className="gradient-text">Let's build something.</span></h2>
          <p>Interested in AI, machine learning, data or building something meaningful? I’d love to connect.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Icon name="arrow"/></a>
            <a className="button button-ghost" href={links.github} target="_blank" rel="noreferrer">Explore GitHub <Icon name="github"/></a>
          </div>
          <div className="social-links">
            <a href={links.github} target="_blank" rel="noreferrer"><Icon name="github"/> GITHUB <Icon name="external"/></a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/> LINKEDIN <Icon name="external"/></a>
            <a href={links.leetcode} target="_blank" rel="noreferrer"><Icon name="code"/> LEETCODE <Icon name="external"/></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© {new Date().getFullYear()} {name.toUpperCase()}</span></footer>
    <ChatWidget/>
    <div className={`connection-pill ${profileState}`}><i/>{profileState === "connected" ? "LIVE PROFILE DATA" : profileState === "fallback" ? "DEMO PROFILE DATA" : "CONNECTING PROFILE"}</div>
  </div>;
}

export default App;
