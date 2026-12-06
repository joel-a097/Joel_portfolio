// =====================================================================
//  PORTFOLIO DATA  –  edit this section to update your info
// =====================================================================

var photoPath = "assets/profile.svg"; // replace with your photo e.g. "assets/joel.jpg"

var myName     = "Joel A";
var myRole     = "B.E. Computer Science and Engineering";
var myLocation = "Chennai, India";
var myLead     = "Third-year CSE student who solves problems in Java and Python and builds clean web interfaces. Active in GDG on campus and in hackathons.";
var mySummary  = "Third-year B.E. CSE undergraduate with a strong foundation in DSA, OOP, and web development basics (HTML, CSS, JavaScript). 100+ problems solved on LeetCode and 600+ across SkillRack in Java and Python. Comfortable using AI tools (Claude, ChatGPT, Antigravity) to accelerate prototyping. Active in tech communities (GDG) and hackathons; quick learner and reliable team collaborator.";

var myFacts = [
  ["Location", "Chennai, India"],
  ["Degree",   "B.E. CSE, 2024–28"],
  ["CGPA",     "8.2 / 10"],
  ["Focus",    "DSA, OOP, Web"]
];

var myStats = [
  ["100+", "LeetCode problems solved"],
  ["600+", "SkillRack problems, Bronze Medal"],
  ["300+", "Problems in Java and in Python"],
  ["2",    "Smart India Hackathons"]
];

var myEducation = [
  {
    degree: "B.E. CSE",
    school: "Prince Shri Venkateshwara Padmavathy Engineering College, Ponmar, Chennai",
    score:  "CGPA 8.2 / 10",
    years:  "2024–28"
  },
  {
    degree: "HSC",
    school: "Maria Rafols Matric Hr. Sec. School, Puthoor, Kanyakumari Dist.",
    score:  "76%",
    years:  "2023–24"
  },
  {
    degree: "SSLC",
    school: "Maria Rafols Matric Hr. Sec. School, Puthoor, Kanyakumari Dist.",
    score:  "82%",
    years:  "2021–22"
  }
];

var myAchievements = [
  { count: 100, suffix: "+", label: "problems solved on LeetCode" },
  { count: 600, suffix: "+", label: "SkillRack problems, Bronze Medal" },
  { count: 300, suffix: "+", label: "problems each in Java and Python" },
  { count: 2,   suffix: "",  label: "Smart India Hackathons (2025 & 2026)" }
];

var myRoles = [
  {
    title:  "Tech Team Member",
    org:    "Google Developer Groups (GDG) on campus",
    period: "2025 – Present",
    text:   "Contributed to organizing and running a college-level hackathon."
  },
  {
    title:  "Green Rotracter",
    org:    "Rotaract Club",
    period: "2025 – Present",
    text:   "Contributed to student-led events and activities."
  }
];

var mySkills = [
  { area: "Programming",    items: ["Java", "Python"] },
  { area: "Web",            items: ["HTML", "CSS", "JavaScript (basics)"] },
  { area: "Database",       items: ["SQL"] },
  { area: "Core knowledge", items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Problem Solving"] },
  { area: "Tools",          items: ["Git", "GitHub", "Figma", "VS Code"] },
  { area: "AI tools",       items: ["ChatGPT", "Claude", "Antigravity"] }
];

var myProjects = [
  {
    title:  "EduHub: College Academic Resource Sharing Platform",
    date:   "Jun 2026",
    tags:   ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image:  "",   // paste your screenshot path here, e.g. "assets/eduhub.png"
    points: [
      "Developed a college resource-sharing platform for students and teachers to upload, browse, and download academic materials.",
      "Organized resources by department, year, semester, and subject for easier access.",
      "Handled end-to-end UI design and feature development."
    ],
    github: "https://github.com/your-username/eduhub"
  },
  {
    title:  "Waste Collection Worker Attendance and Route Register",
    date:   "Dec 2025",
    tags:   ["HTML", "CSS", "JavaScript"],
    image:  "",   // paste your screenshot path here, e.g. "assets/waste.png"
    points: [
      "Developed a digital system to record worker attendance, daily work status, and assigned collection routes.",
      "Implemented route and attendance tracking to improve workforce management and reduce manual record-keeping."
    ],
    github: "https://github.com/your-username/waste-collection-register"
  }
];

var myCerts = [
  { title: "SkillRack Java Certification",          issuer: "SkillRack",  image: "", link: "https://www.skillrack.com/" },
  { title: "SkillRack Python Certification",         issuer: "SkillRack",  image: "", link: "https://www.skillrack.com/" },
  { title: "SkillRack SQL Certification",            issuer: "SkillRack",  image: "", link: "https://www.skillrack.com/" },
  { title: "Microsoft Azure Fundamentals (AZ-900)",  issuer: "Microsoft",  image: "", link: "https://learn.microsoft.com/en-us/credentials/" },
  { title: "Google Skill Boost Badges",              issuer: "Google",     image: "", link: "https://www.cloudskillsboost.google/" },
  { title: "Ethical Hacking Workshop Certification", issuer: "Workshop",   image: "", link: "" }
];

var myContact = {
  email:    "joel097a@gmail.com",
  phone:    "+91 9363614871",
  location: "Chennai, India",
  links: [
    { label: "GitHub",    url: "https://github.com/your-username",    icon: "github" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/your-username", icon: "linkedin" },
    { label: "LeetCode",  url: "https://leetcode.com/u/your-username", icon: "code" },
    { label: "SkillRack", url: "https://www.skillrack.com/faces/resume.xhtml?id=your-id", icon: "star" }
  ]
};

// =====================================================================
//  HELPER
// =====================================================================

function getEl(id) {
  return document.getElementById(id);
}

// SVG icon snippets
var icons = {
  github:   '<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452H17v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a1.978 1.978 0 0 1-1.972-1.979 1.978 1.978 0 1 1 3.954 0 1.979 1.979 0 0 1-1.982 1.979zm1.692 13.019H3.641V9h3.388v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  code:     '<svg viewBox="0 0 24 24"><path d="M14.6 16.6 19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4zm-5.2 0L4.8 12l4.6-4.6L8 6 2 12l6 6 1.4-1.4z"/></svg>',
  star:     '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
};

// =====================================================================
//  HEADER & HOME
// =====================================================================

var firstName = myName.split(" ")[0];
var lastName  = myName.split(" ").slice(1).join(" ");

document.title = myName + " | Portfolio";

getEl("brand").innerHTML = firstName + " <span>" + lastName + "</span>";

getEl("hName").textContent = myName;
getEl("hRole").textContent = myRole;
getEl("hLoc").textContent  = "📍 " + myLocation;
getEl("hLead").textContent = myLead;

getEl("photo").innerHTML = '<img src="' + photoPath + '" alt="Portrait of ' + myName + '">';

getEl("foot").innerHTML =
  "© " + new Date().getFullYear() + " " + myName +
  " &nbsp;·&nbsp; " +
  '<a href="mailto:' + myContact.email + '">' + myContact.email + "</a>";

// Stats
var statsHTML = "";
for (var i = 0; i < myStats.length; i++) {
  statsHTML += '<div class="stat"><b>' + myStats[i][0] + "</b><span>" + myStats[i][1] + "</span></div>";
}
getEl("stats").innerHTML = statsHTML;

// =====================================================================
//  ABOUT – OVERVIEW
// =====================================================================

getEl("aboutPhoto").src = photoPath;
getEl("aboutPhoto").alt = "Portrait of " + myName;
getEl("pName").textContent = myName;
getEl("pRole").textContent = myRole;
getEl("summary").textContent = mySummary;

var factsHTML = "";
for (var i = 0; i < myFacts.length; i++) {
  factsHTML += "<div><dt>" + myFacts[i][0] + "</dt><dd>" + myFacts[i][1] + "</dd></div>";
}
getEl("facts").innerHTML = factsHTML;

// =====================================================================
//  ABOUT – EDUCATION
// =====================================================================

var eduHTML = "";
for (var i = 0; i < myEducation.length; i++) {
  var ed = myEducation[i];
  eduHTML +=
    "<li>" +
    '<span class="yr">' + ed.years + "</span>" +
    "<b>" + ed.degree + "</b>" +
    '<span class="inst">' + ed.school + "</span>" +
    '<span class="score">' + ed.score + "</span>" +
    "</li>";
}
getEl("edu").innerHTML = eduHTML;

// =====================================================================
//  ABOUT – ACHIEVEMENTS
// =====================================================================

var achHTML = "";
for (var i = 0; i < myAchievements.length; i++) {
  var a = myAchievements[i];
  achHTML +=
    '<div class="counter">' +
    '<b data-count="' + a.count + '" data-suffix="' + a.suffix + '">' + a.count + a.suffix + "</b>" +
    "<span>" + a.label + "</span>" +
    "</div>";
}
getEl("ach").innerHTML = achHTML;

// =====================================================================
//  ABOUT – LEADERSHIP
// =====================================================================

var rolesHTML = "";
for (var i = 0; i < myRoles.length; i++) {
  var r = myRoles[i];
  rolesHTML +=
    '<div class="lcard">' +
    "<b>" + r.title + "</b>" +
    '<span class="org">' + r.org + "</span>" +
    '<span class="per">' + r.period + "</span>" +
    "<p>" + r.text + "</p>" +
    "</div>";
}
getEl("roles").innerHTML = rolesHTML;

// =====================================================================
//  ABOUT – SKILLS (simple grouped list)
// =====================================================================

var skillHTML = "";
for (var i = 0; i < mySkills.length; i++) {
  var group = mySkills[i];
  var tagsHTML = "";
  for (var j = 0; j < group.items.length; j++) {
    tagsHTML += '<span class="skill-tag">' + group.items[j] + "</span>";
  }
  skillHTML +=
    '<div class="skill-row">' +
    '<span class="skill-cat">' + group.area + "</span>" +
    '<div class="skill-items">' + tagsHTML + "</div>" +
    "</div>";
}
getEl("skillList").innerHTML = skillHTML;

// =====================================================================
//  ABOUT – TABS
// =====================================================================

var tabNames = ["overview", "education", "skills", "extra"];

function showTab(name, moveFocus) {
  for (var i = 0; i < tabNames.length; i++) {
    var n      = tabNames[i];
    var btn    = getEl("tabbtn-" + n);
    var panel  = getEl("tab-" + n);
    var active = (n === name);

    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.tabIndex = active ? 0 : -1;
    panel.hidden = !active;

    if (active && moveFocus) { btn.focus(); }
  }

  var activeBtn = getEl("tabbtn-" + name);
  if (activeBtn.scrollIntoView) {
    activeBtn.scrollIntoView({ block: "nearest", inline: "center" });
  }

  if (name === "extra") { runCountUp(); }
}

function runCountUp() {
  var counters      = document.querySelectorAll("#ach [data-count]");
  var reducedMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (var i = 0; i < counters.length; i++) {
    var el     = counters[i];
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";

    if (reducedMotion) { el.textContent = target + suffix; continue; }

    (function(el, target, suffix) {
      var startTime = performance.now();
      var duration  = 900;

      function tick(now) {
        var elapsed  = now - startTime;
        var progress = Math.min(1, elapsed / duration);
        var eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) { requestAnimationFrame(tick); }
      }

      requestAnimationFrame(tick);
    })(el, target, suffix);
  }
}

getEl("aboutTabs").addEventListener("click", function(e) {
  var btn = e.target.closest("[data-tab]");
  if (btn) { showTab(btn.dataset.tab, false); }
});

getEl("aboutTabs").addEventListener("keydown", function(e) {
  var current = document.activeElement.dataset.tab;
  var index   = tabNames.indexOf(current);
  if (index < 0) return;

  var next = null;
  if (e.key === "ArrowRight") { next = (index + 1) % tabNames.length; }
  else if (e.key === "ArrowLeft") { next = (index + tabNames.length - 1) % tabNames.length; }
  else if (e.key === "Home") { next = 0; }
  else if (e.key === "End")  { next = tabNames.length - 1; }

  if (next === null) return;
  e.preventDefault();
  showTab(tabNames[next], true);
});

// Overview tab buttons: "See My Skills", "Education", "Achievements"
document.addEventListener("click", function(e) {
  var btn = e.target.closest("[data-go]");
  if (btn) {
    showTab(btn.dataset.go, false);
    window.scrollTo(0, 0);
  }
});

// =====================================================================
//  PROJECTS
// =====================================================================

var ghIcon = '<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';

// placeholder SVG when no image is provided
var imgPlaceholder =
  '<div class="proj-thumb-placeholder">' +
  '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>' +
  '</div>';

var projHTML = "";

for (var i = 0; i < myProjects.length; i++) {
  var p = myProjects[i];

  // thumbnail — if image is set show it (clickable), else show placeholder
  var thumbContent = "";
  if (p.image) {
    thumbContent =
      '<div class="proj-thumb" data-proj-img="' + i + '" title="Click to enlarge">' +
      '<img src="' + p.image + '" alt="' + p.title + ' screenshot">' +
      '<span class="zoom-hint">Click to enlarge</span>' +
      "</div>";
  } else {
    thumbContent = '<div class="proj-thumb">' + imgPlaceholder + "</div>";
  }

  // bullet points
  var pointsHTML = "";
  for (var j = 0; j < p.points.length; j++) {
    pointsHTML += "<li>" + p.points[j] + "</li>";
  }

  // tag pills
  var tagsHTML = "";
  for (var j = 0; j < p.tags.length; j++) {
    tagsHTML += "<span>" + p.tags[j] + "</span>";
  }

  projHTML +=
    '<article class="proj">' +
    thumbContent +
    '<div class="body">' +
    '<span class="date">' + p.date + "</span>" +
    "<h3>" + p.title + "</h3>" +
    "<ul>" + pointsHTML + "</ul>" +
    '<div class="tags">' + tagsHTML + "</div>" +
    '<div class="proj-links">' +
    '<a class="btn primary sm" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + ghIcon + " GitHub</a>" +
    "</div>" +
    "</div>" +
    "</article>";
}

getEl("projGrid").innerHTML = projHTML;

// =====================================================================
//  CERTIFICATIONS
// =====================================================================

var badgeIcon =
  '<svg viewBox="0 0 24 24">' +
  '<circle cx="12" cy="8" r="6"/>' +
  '<path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>' +
  '</svg>';

function makeCertImage(cert) {
  if (cert.image) { return cert.image; }

  function esc(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  var title = cert.title.length > 46 ? cert.title.slice(0, 46) + "…" : cert.title;

  var svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">' +
    '<rect width="800" height="560" fill="#f4f6f9"/>' +
    '<rect x="20" y="20" width="760" height="520" fill="none" stroke="#0d1b2a" stroke-width="5"/>' +
    '<rect x="36" y="36" width="728" height="488" fill="none" stroke="#f0c040" stroke-width="2"/>' +
    '<text x="400" y="122" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="7" fill="#c9972c">CERTIFICATE</text>' +
    '<text x="400" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#4a5a6a">This certifies that</text>' +
    '<text x="400" y="260" text-anchor="middle" font-family="Georgia,serif" font-size="46" font-style="italic" font-weight="bold" fill="#0d1b2a">' + esc(myName) + "</text>" +
    '<text x="400" y="315" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#4a5a6a">has earned</text>' +
    '<text x="400" y="372" text-anchor="middle" font-family="Georgia,serif" font-size="27" fill="#1a56a0">' + esc(title) + "</text>" +
    '<text x="400" y="440" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#1e2a3a">' + esc(cert.issuer) + "</text>" +
    '<text x="400" y="494" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#7a9ab8">Sample certificate – replace with your own image.</text>' +
    "</svg>";

  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

var certHTML = "";
for (var i = 0; i < myCerts.length; i++) {
  var c = myCerts[i];
  certHTML +=
    '<article class="cert">' +
    '<div class="cert-icon">' + badgeIcon + "</div>" +
    '<div class="info">' +
    '<span class="issuer">' + c.issuer + "</span>" +
    "<h3>" + c.title + "</h3>" +
    "</div>" +
    '<button class="btn ghost sm" data-cert="' + i + '">View</button>' +
    "</article>";
}
getEl("certGrid").innerHTML = certHTML;

// =====================================================================
//  CONTACT PAGE
// =====================================================================

getEl("ci-email").textContent    = myContact.email;
getEl("ci-phone").textContent    = myContact.phone;
getEl("ci-location").textContent = myContact.location;

// Social / profile links
var socialHTML = "";
for (var i = 0; i < myContact.links.length; i++) {
  var lnk = myContact.links[i];
  socialHTML +=
    '<a class="social-link" href="' + lnk.url + '" target="_blank" rel="noopener noreferrer">' +
    (icons[lnk.icon] || "") +
    lnk.label +
    "</a>";
}
getEl("socialLinks").innerHTML = socialHTML;

// Contact form – client-side feedback (no server)
getEl("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  var name    = document.getElementById("f-name").value.trim();
  var email   = document.getElementById("f-email").value.trim();
  var subject = document.getElementById("f-subject").value.trim();
  var message = document.getElementById("f-message").value.trim();
  var note    = getEl("formNote");

  if (!name || !email || !subject || !message) {
    note.textContent = "Please fill in all fields.";
    note.className   = "form-note error";
    return;
  }

  // Build a mailto link as the simplest no-server solution
  var mailtoLink =
    "mailto:" + myContact.email +
    "?subject=" + encodeURIComponent(subject + " – from " + name) +
    "&body=" + encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);

  window.location.href = mailtoLink;

  note.textContent = "Opening your mail client… Thank you, " + name + "!";
  note.className   = "form-note";

  // reset after 3 s
  setTimeout(function() {
    getEl("contactForm").reset();
    note.textContent = "";
    note.className   = "form-note";
  }, 3000);
});

// =====================================================================
//  MODALS  (certificate + project image viewers)
// =====================================================================

var certOverlay = getEl("overlay");
var imgOverlay  = getEl("imgOverlay");
var lastFocused = null;

// --- certificate ---
function openCert(index) {
  var cert = myCerts[index];
  lastFocused = document.activeElement;

  getEl("mTitle").textContent = cert.title;
  getEl("mImg").src           = makeCertImage(cert);
  getEl("mImg").alt           = "Certificate: " + cert.title;
  getEl("mMeta").textContent  = cert.issuer;

  var linkBtn = getEl("mLink");
  if (cert.link) { linkBtn.href = cert.link; linkBtn.hidden = false; }
  else           { linkBtn.hidden = true; }

  certOverlay.classList.add("open");
  getEl("mClose").focus();
}

function closeCert() {
  certOverlay.classList.remove("open");
  if (lastFocused) { lastFocused.focus(); }
}

// --- project image ---
function openProjImg(index) {
  var p = myProjects[index];
  if (!p.image) return;
  lastFocused = document.activeElement;

  getEl("iTitle").textContent = p.title;
  getEl("iImg").src           = p.image;
  getEl("iImg").alt           = p.title + " screenshot";

  imgOverlay.classList.add("open");
  getEl("iClose").focus();
}

function closeProjImg() {
  imgOverlay.classList.remove("open");
  if (lastFocused) { lastFocused.focus(); }
}

// close buttons
getEl("mClose").addEventListener("click", closeCert);
getEl("iClose").addEventListener("click", closeProjImg);

// click backdrop to close
certOverlay.addEventListener("click", function(e) {
  if (e.target === certOverlay) { closeCert(); }
});

imgOverlay.addEventListener("click", function(e) {
  if (e.target === imgOverlay) { closeProjImg(); }
});

// Escape key
document.addEventListener("keydown", function(e) {
  if (e.key !== "Escape") return;
  if (certOverlay.classList.contains("open"))  { closeCert();    }
  if (imgOverlay.classList.contains("open"))   { closeProjImg(); }
});

// =====================================================================
//  GLOBAL CLICK HANDLER  (certs, project images)
// =====================================================================

document.addEventListener("click", function(e) {

  var certBtn = e.target.closest("[data-cert]");
  if (certBtn) {
    openCert(parseInt(certBtn.dataset.cert, 10));
    return;
  }

  var projImgEl = e.target.closest("[data-proj-img]");
  if (projImgEl) {
    openProjImg(parseInt(projImgEl.dataset.projImg, 10));
    return;
  }
});

// =====================================================================
//  MOBILE NAV TOGGLE
// =====================================================================

var navToggle = getEl("navToggle");
var navEl     = document.querySelector("nav");

navToggle.addEventListener("click", function() {
  var isOpen = navEl.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// close mobile nav when a link is clicked
navEl.addEventListener("click", function(e) {
  if (e.target.tagName === "A") {
    navEl.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// =====================================================================
//  PAGE ROUTING  (shows one page at a time by URL hash)
// =====================================================================

var pageNames = ["home", "about", "projects", "certifications", "contact"];

function route() {
  var hash    = location.hash.replace("#", "");
  var current = (pageNames.indexOf(hash) >= 0) ? hash : "home";

  for (var i = 0; i < pageNames.length; i++) {
    var name = pageNames[i];
    getEl("page-" + name).hidden = (name !== current);
  }

  var navLinks = document.querySelectorAll("#nav a");
  for (var i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + current) {
      navLinks[i].setAttribute("aria-current", "page");
    } else {
      navLinks[i].removeAttribute("aria-current");
    }
  }

  // close modals and mobile nav on page change
  certOverlay.classList.remove("open");
  imgOverlay.classList.remove("open");
  navEl.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");

  window.scrollTo(0, 0);

  var activeLink = document.querySelector('#nav a[aria-current="page"]');
  if (activeLink && activeLink.scrollIntoView) {
    activeLink.scrollIntoView({ block: "nearest", inline: "center" });
  }
}

window.addEventListener("hashchange", route);
route();
