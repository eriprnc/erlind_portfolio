import "./project-demos.css";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Mail, Menu, X, Globe2, Code2 } from "lucide-react";
import "./style.css";

const copy = {
  en: {
    nav: ["About", "Selected work", "Skills", "Contact"],
    eyebrow: "JUNIOR WEB DEVELOPER · THESSALONIKI, GR",
    headlineA: "Ideas into",
    headlineB: "digital",
    headlineC: "experiences.",
    intro: "I’m Erlind, a junior web developer interested in building websites that are simple to use, responsive and easy to understand.",
    work: "Explore my work", contact: "Let’s talk",
    scroll: "SCROLL TO EXPLORE",
    aboutTag: "01 / ABOUT",
    aboutTitle: "Learning by doing.\\nBuilding for the web.",
    aboutText: "I recently completed my Web Design & Development studies at IEK DELTA 360. I enjoy working with HTML, CSS and JavaScript, and I’m building projects to improve my skills.",
    aboutText2: "I’m looking for an internship where I can learn from other developers, contribute to a team and get better by working on real projects.",
    workTag: "02 / SELECTED WORK",
    workTitle: "A few ideas I’m practising with.",
    workNote: "Personal projects",
    viewProject: "Live demo",
    projects: [
      ["01", "Atmos", "Weather forecast", "Search for a city and check current conditions and the seven-day forecast.", "JAVASCRIPT · OPEN-METEO"],
      ["02", "Study Planner", "Study organiser", "Organise assignments by subject and deadline, track progress and save tasks in your browser.", "JAVASCRIPT · LOCAL STORAGE"]
    ],
    skillsTag: "03 / TOOLKIT", skillsTitle: "What I’m learning and using.",
    skillsNote: "My current skills. I’m still learning, and this list will grow with experience.",
    skillGroups: [["WEB", "HTML5", "CSS3", "JavaScript"], ["DATABASE", "MySQL"], ["CREATIVE TOOLS", "Photoshop", "Premiere Pro"]],
    contactTag: "04 / CONTACT", contactTitle: "Have a project?\\nLet’s talk.",
    contactText: "I’m currently looking for an internship and opportunities to learn through real work.",
    email: "erlindhysa8@gmail.com", emailLabel: "EMAIL ME",
    footer: "DESIGNED & BUILT BY ERLIND", top: "BACK TO TOP",
    badge: "OPEN TO INTERNSHIP",
    demo: "LIVE DEMO",
    menu: "Open menu"
  },
  el: {
    nav: ["Σχετικά", "Projects", "Δεξιότητες", "Επικοινωνία"],
    eyebrow: "WEB DEVELOPER · ΘΕΣΣΑΛΟΝΙΚΗ, ΕΛΛΑΔΑ",
    headlineA: "Από ιδέες σε",
    headlineB: "ψηφιακές",
    headlineC: "εμπειρίες.",
    intro: "Είμαι ο Erlind, junior web developer. Με ενδιαφέρει να δημιουργώ ιστοσελίδες που είναι απλές στη χρήση, responsive και λειτουργικές.",
    work: "Δες τη δουλειά μου", contact: "Επικοινώνησε",
    scroll: "ΚΑΝΕ SCROLL ΓΙΑ ΕΞΕΡΕΥΝΗΣΗ",
    aboutTag: "01 / ΣΧΕΤΙΚΑ",
    aboutTitle: "Μαθαίνω στην πράξη.\\nΔημιουργώ για το web.",
    aboutText: "Ολοκλήρωσα πρόσφατα τις σπουδές μου στο Web Design & Development στο ΙΕΚ ΔΕΛΤΑ 360. Ασχολούμαι με HTML, CSS και JavaScript και δημιουργώ projects για να βελτιώνω τις γνώσεις μου.",
    aboutText2: "Αναζητώ θέση πρακτικής άσκησης, ώστε να μάθω δίπλα σε άλλους developers, να συμμετέχω σε μια ομάδα και να αποκτήσω εμπειρία σε πραγματικά projects.",
    workTag: "02 / ΕΠΙΛΕΓΜΕΝΑ PROJECTS",
    workTitle: "Μερικές ιδέες που εξασκώ.",
    workNote: "Προσωπικές δημιουργίες",
    viewProject: "Δες το demo",
    projects: [
      ["01", "Atmos", "Πρόγνωση καιρού", "Αναζήτησε μια πόλη και δες τις τρέχουσες συνθήκες και την πρόγνωση επτά ημερών.", "JAVASCRIPT · OPEN-METEO"],
      ["02", "Study Planner", "Οργάνωση μελέτης", "Οργάνωσε τις εργασίες σου ανά μάθημα και προθεσμία και αποθήκευσέ τες στον browser.", "JAVASCRIPT · LOCAL STORAGE"]
    ],
    skillsTag: "03 / ΕΡΓΑΛΕΙΟΘΗΚΗ", skillsTitle: "Τα εργαλεία με τα οποία δημιουργώ.",
    skillsNote: "Οι γνώσεις μου αυτή την περίοδο. Η λίστα θα μεγαλώνει μαζί με την εμπειρία μου.",
    skillGroups: [["WEB", "HTML5", "CSS3", "JavaScript"], ["DATABASE", "MySQL"], ["CREATIVE TOOLS", "Photoshop", "Premiere Pro"]],
    contactTag: "04 / ΕΠΙΚΟΙΝΩΝΙΑ", contactTitle: "Έχεις μια ιδέα;\\nΑς την υλοποιήσουμε.",
    contactText: "Αναζητώ αυτή την περίοδο πρακτική άσκηση και ευκαιρίες να μάθω μέσα από πραγματική δουλειά.",
    email: "erlindhysa8@gmail.com", emailLabel: "ΣΤΕΙΛΕ ΜΟΥ EMAIL",
    footer: "ΣΧΕΔΙΑΣΜΟΣ & ΥΛΟΠΟΙΗΣΗ: ERLIND", top: "ΕΠΙΣΤΡΟΦΗ ΠΑΝΩ",
    badge: "ΑΝΑΖΗΤΩ ΠΡΑΚΤΙΚΗ",
    demo: "ΖΩΝΤΑΝΟ DEMO",
    menu: "Άνοιγμα μενού"
  }
};

const projectDemos = [
  { visual: "weather", path: "projects/atmos/index.html" },
  { visual: "tasks", path: "projects/study-planner/index.html" },
];

function ProjectArt({ type, number }) {
  return <div className={`project-art art-${type}`}>
    <div className="art-top"><span>ERLIND® / LAB</span><span>{number} — {projectDemos.length}</span></div>
    {type === "weather" && <div className="weather-ui"><div className="sun"></div><span className="temp">24°</span><span className="weather-label">PARTLY CLOUDY</span><div className="weather-bars"><i/><i/><i/><i/><i/></div></div>}
    {type === "tasks" && <div className="tasks-ui"><span>YOUR SPACE</span><b>Make room<br/>for focus.</b><div className="task-card"><i/> Plan the week <small>DONE</small></div><div className="task-card"><i/> Build something <small>IN PROGRESS</small></div></div>}
    <div className="art-index">0{number}</div>
  </div>;
}

function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  const go = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return <main>
    <div className="grain"></div>
    <header className="header">
      <a className="brand" href="#home" onClick={(e) => {e.preventDefault(); go("home");}}>ERLIND<span>®</span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {t.nav.map((item, i) => <button key={item} onClick={() => go(["about","work","skills","contact"][i])}>{item}</button>)}
      </nav>
      <div className="header-actions">
        <button className="lang-switch" onClick={() => setLang(lang === "en" ? "el" : "en")} aria-label="Switch language"><Globe2 size={15}/>{lang === "en" ? "EL" : "EN"}</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={t.menu}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <section className="hero" id="home">
      <div className="hero-grid"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"></span>{t.eyebrow}</div>
        <h1>{t.headlineA}<br/><span className="outline-word">{t.headlineB}</span><br/>{t.headlineC}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-buttons">
          <button className="button button-primary" onClick={() => go("work")}>{t.work}<ArrowUpRight size={17}/></button>
          <button className="button button-quiet" onClick={() => go("contact")}>{t.contact}<ArrowDownRight size={17}/></button>
        </div>
      </div>
      <div className="hero-orbit" aria-hidden="true">
        <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit-core"><Code2 size={42}/></div>
        <span className="orbit-caption orbit-caption-one">DESIGN × CODE</span><span className="orbit-caption orbit-caption-two">ALWAYS IN PROGRESS</span>
        <span className="orbit-cross cross-one">+</span><span className="orbit-cross cross-two">+</span>
      </div>
      <div className="hero-bottom"><span>{t.scroll}</span><span>SCROLL ↓</span><span>01 — 04</span></div>
    </section>

    <section className="about section-pad" id="about">
      <div className="section-label reveal">{t.aboutTag}<span>✳</span></div>
      <div className="about-content reveal">
        <h2>{t.aboutTitle.split("\\n").map((line,i)=><React.Fragment key={i}>{i>0&&<br/>}{line}</React.Fragment>)}</h2>
        <div className="about-copy"><p>{t.aboutText}</p><p>{t.aboutText2}</p><div className="education"><span>EDUCATION</span><b>IEK DELTA 360°</b><small>WEB DESIGN & DEVELOPMENT</small></div></div>
      </div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-label reveal">{t.workTag}<span>✳</span></div>
      <div className="section-heading reveal"><h2>{t.workTitle}</h2><p>{t.workNote}</p></div>
      <div className="projects-grid">
        {t.projects.map((p,i)=><article className={`project-card reveal project-${i+1}`} key={p[1]}>
          <div className="project-image"><ProjectArt type={projectDemos[i].visual} number={i+1}/><span className="project-type">{t.demo}</span></div>
          <div className="project-meta"><span>{p[0]} / {String(projectDemos.length).padStart(2, "0")}</span><span>{p[4]}</span></div>
          <div className="project-title"><div><h3>{p[1]}</h3><span>{p[2]}</span></div><span className="project-arrow" aria-hidden="true"><ArrowUpRight size={20}/></span></div>
          <p className="project-description">{p[3]}</p>
          <a className="project-demo-link" href={"./" + projectDemos[i].path} aria-label={t.viewProject + " · " + p[1]}>{t.viewProject}<ArrowUpRight size={18} aria-hidden="true"/></a>
        </article>)}
      </div>
    </section>

    <section className="skills section-pad" id="skills">
      <div className="section-label reveal">{t.skillsTag}<span>✳</span></div>
      <div className="section-heading reveal"><h2>{t.skillsTitle}</h2><p>{t.skillsNote}</p></div>
      <div className="skills-grid">
        {t.skillGroups.map((group,i)=><div className="skill-group reveal" key={group[0]}><div className="skill-number">0{i+1}</div><h3>{group[0]}</h3>{group.slice(1).map(skill=><div className="skill-item" key={skill}><span>{skill}</span><ArrowUpRight size={14}/></div>)}</div>)}
      </div>
    </section>

    <section className="contact section-pad" id="contact">
      <div className="section-label reveal">{t.contactTag}<span>✳</span></div>
      <div className="contact-content reveal"><div><h2>{t.contactTitle.split("\\n").map((line,i)=><React.Fragment key={i}>{i>0&&<br/>}{line}</React.Fragment>)}</h2><p>{t.contactText}</p></div>
        <a className="contact-email" href={`mailto:${t.email}`}><span>{t.emailLabel}</span><b>{t.email}</b><ArrowUpRight size={23}/></a>
      </div>
      <div className="contact-bottom"><span className="availability"><i></i>{t.badge}</span><span>THESSALONIKI, GREECE · {new Date().getFullYear()}</span></div>
    </section>

    <footer className="footer"><a className="brand" href="#home" onClick={(e)=>{e.preventDefault();go("home");}}>ERLIND<span>®</span></a><span>{t.footer}</span><button onClick={()=>go("home")}>{t.top} ↑</button><div className="socials"><a href={`mailto:${t.email}`} aria-label="Email"><Mail/></a></div></footer>
  </main>;
}

createRoot(document.getElementById("root")).render(<App/>);
