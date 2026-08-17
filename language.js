(() => {
  const preferenceKey = "nagpurTalentLanguage";
  const dictionaries = {
    hi: {
      "Overview": "अवलोकन", "Overview Dashboard": "अवलोकन डैशबोर्ड", "Matching": "मिलान", "Match Explorer": "मिलान खोज",
      "Allocation": "आवंटन", "Allocation Engine": "आवंटन इंजन", "Skill intelligence": "कौशल जानकारी", "Skill Gap Analysis": "कौशल अंतर विश्लेषण",
      "Apply as Candidate": "उम्मीदवार के रूप में आवेदन करें", "Public Portal": "सार्वजनिक पोर्टल", "Candidate Application & Skill Registration": "उम्मीदवार आवेदन और कौशल पंजीकरण",
      "Citywide statistics, allocation quality uplift & top skill gap indicators": "शहर-स्तरीय आँकड़े, आवंटन गुणवत्ता और प्रमुख कौशल अंतर",
      "Students profiled": "छात्र प्रोफाइल", "Opportunity seats": "अवसर सीटें", "Avg match quality": "औसत मिलान गुणवत्ता", "Optimization uplift vs greedy": "सामान्य आवंटन से सुधार",
      "Location overview": "स्थान अवलोकन", "Registered talent": "पंजीकृत प्रतिभा", "Open opportunities": "खुले अवसर", "Primary hub": "मुख्य केंद्र", "Placement readiness": "प्लेसमेंट तैयारी",
      "City talent map": "शहर प्रतिभा मानचित्र", "Nagpur opportunity network": "नागपुर अवसर नेटवर्क", "Live sample": "लाइव नमूना", "Priority signals": "प्राथमिक संकेत",
      "AI & data roles": "एआई और डेटा भूमिकाएँ", "High demand": "उच्च मांग", "Manufacturing": "विनिर्माण", "Growing": "बढ़ रहा है", "Logistics": "लॉजिस्टिक्स", "Capacity gap": "क्षमता अंतर", "View skill gaps": "कौशल अंतर देखें",
      "Go to Match Explorer": "मिलान खोज पर जाएँ", "Run Allocation Engine": "आवंटन इंजन चलाएँ", "Allocation Quality Uplift": "आवंटन गुणवत्ता सुधार",
      "AI-optimized matching vs Greedy allocation baseline": "एआई-अनुकूलित मिलान बनाम सामान्य आवंटन", "Top Citywide Skill Gaps": "शहर के प्रमुख कौशल अंतर",
      "Industry demand outpacing available student talent in Nagpur": "नागपुर में उद्योग मांग उपलब्ध छात्र प्रतिभा से अधिक है", "Nagpur Sectoral Talent Distribution": "नागपुर क्षेत्रीय प्रतिभा वितरण",
      "Sector-specific candidate supply vs opportunity availability": "क्षेत्र-विशिष्ट उम्मीदवार आपूर्ति और अवसर उपलब्धता", "Greedy baseline": "सामान्य आधार", "Optimized total": "अनुकूलित कुल",
      "Allocated candidates": "आवंटित उम्मीदवार", "Available seats filled": "भरी हुई उपलब्ध सीटें", "Student": "छात्र", "Search opportunities": "अवसर खोजें",
      "Total System Compatibility": "कुल प्रणाली अनुकूलता", "Candidates Placed": "रखे गए उम्मीदवार", "Average Match Quality": "औसत मिलान गुणवत्ता",
      "Citywide Skill Demand vs Supply": "शहर-स्तरीय कौशल मांग बनाम आपूर्ति", "Sector Filter:": "क्षेत्र फ़िल्टर:", "All Sectors": "सभी क्षेत्र",
      "Academic Curriculum Bridge Recommendations": "शैक्षणिक पाठ्यक्रम सुझाव", "Full Name *": "पूरा नाम *", "Email Address *": "ईमेल पता *", "College / Institute *": "कॉलेज / संस्थान *",
      "Degree & Major Branch *": "डिग्री और प्रमुख शाखा *", "Primary Industry Sector *": "प्रमुख उद्योग क्षेत्र *", "Project / Internship Experience *": "परियोजना / इंटर्नशिप अनुभव *",
      "Submit Application & Enter Talent Portal →": "आवेदन भेजें और प्रतिभा पोर्टल खोलें →", "Demo Data Loaded": "डेमो डेटा लोड हो गया", "Live Demo Data": "लाइव डेमो डेटा"
    },
    mr: {
      "Overview": "आढावा", "Overview Dashboard": "आढावा डॅशबोर्ड", "Matching": "जुळवणी", "Match Explorer": "जुळवणी शोध",
      "Allocation": "वाटप", "Allocation Engine": "वाटप इंजिन", "Skill intelligence": "कौशल्य माहिती", "Skill Gap Analysis": "कौशल्य तफावत विश्लेषण",
      "Apply as Candidate": "उमेदवार म्हणून अर्ज करा", "Public Portal": "सार्वजनिक पोर्टल", "Candidate Application & Skill Registration": "उमेदवार अर्ज आणि कौशल्य नोंदणी",
      "Citywide statistics, allocation quality uplift & top skill gap indicators": "शहरस्तरीय आकडेवारी, वाटप गुणवत्ता आणि प्रमुख कौशल्य तफावत",
      "Students profiled": "विद्यार्थी प्रोफाइल", "Opportunity seats": "संधीच्या जागा", "Avg match quality": "सरासरी जुळवणी गुणवत्ता", "Optimization uplift vs greedy": "सामान्य वाटपापेक्षा सुधारणा",
      "Location overview": "स्थान आढावा", "Registered talent": "नोंदणीकृत प्रतिभा", "Open opportunities": "खुल्या संधी", "Primary hub": "मुख्य केंद्र", "Placement readiness": "नियुक्तीची तयारी",
      "City talent map": "शहर प्रतिभा नकाशा", "Nagpur opportunity network": "नागपूर संधी नेटवर्क", "Live sample": "थेट नमुना", "Priority signals": "प्राधान्य संकेत",
      "AI & data roles": "एआय आणि डेटा भूमिका", "High demand": "जास्त मागणी", "Manufacturing": "उत्पादन", "Growing": "वाढत आहे", "Logistics": "लॉजिस्टिक्स", "Capacity gap": "क्षमता तफावत", "View skill gaps": "कौशल्य तफावत पहा",
      "Go to Match Explorer": "जुळवणी शोध उघडा", "Run Allocation Engine": "वाटप इंजिन चालवा", "Allocation Quality Uplift": "वाटप गुणवत्ता सुधारणा",
      "AI-optimized matching vs Greedy allocation baseline": "एआय-अनुकूल जुळवणी विरुद्ध सामान्य वाटप", "Top Citywide Skill Gaps": "शहरातील प्रमुख कौशल्य तफावत",
      "Industry demand outpacing available student talent in Nagpur": "नागपुरात उद्योगाची मागणी उपलब्ध विद्यार्थी प्रतिभेपेक्षा जास्त आहे", "Nagpur Sectoral Talent Distribution": "नागपूर क्षेत्रीय प्रतिभा वितरण",
      "Sector-specific candidate supply vs opportunity availability": "क्षेत्रनिहाय उमेदवार पुरवठा आणि संधी उपलब्धता", "Greedy baseline": "सामान्य आधार", "Optimized total": "अनुकूलित एकूण",
      "Allocated candidates": "वाटप झालेले उमेदवार", "Available seats filled": "भरलेल्या उपलब्ध जागा", "Student": "विद्यार्थी", "Search opportunities": "संधी शोधा",
      "Total System Compatibility": "एकूण प्रणाली सुसंगतता", "Candidates Placed": "नियुक्त उमेदवार", "Average Match Quality": "सरासरी जुळवणी गुणवत्ता",
      "Citywide Skill Demand vs Supply": "शहरस्तरीय कौशल्य मागणी व पुरवठा", "Sector Filter:": "क्षेत्र फिल्टर:", "All Sectors": "सर्व क्षेत्रे",
      "Academic Curriculum Bridge Recommendations": "शैक्षणिक अभ्यासक्रम सूचना", "Full Name *": "पूर्ण नाव *", "Email Address *": "ईमेल पत्ता *", "College / Institute *": "महाविद्यालय / संस्था *",
      "Degree & Major Branch *": "पदवी आणि प्रमुख शाखा *", "Primary Industry Sector *": "प्रमुख उद्योग क्षेत्र *", "Project / Internship Experience *": "प्रकल्प / इंटर्नशिप अनुभव *",
      "Submit Application & Enter Talent Portal →": "अर्ज सादर करा आणि प्रतिभा पोर्टल उघडा →", "Demo Data Loaded": "डेमो डेटा लोड झाला", "Live Demo Data": "थेट डेमो डेटा"
    }
  };

  function getLanguage() {
    try { return localStorage.getItem(preferenceKey) || "en"; } catch (_) { return "en"; }
  }

  function translate(root, lang) {
    const dictionary = dictionaries[lang];
    if (!dictionary || !root) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach((node) => {
      const original = node.__langOriginal || node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed || !dictionary[trimmed]) return;
      node.__langOriginal = original;
      node.nodeValue = original.replace(trimmed, dictionary[trimmed]);
    });
    root.querySelectorAll?.("[placeholder]").forEach((el) => {
      const original = el.dataset.langPlaceholder || el.getAttribute("placeholder");
      if (dictionary[original]) { el.dataset.langPlaceholder = original; el.setAttribute("placeholder", dictionary[original]); }
    });
  }

  function restoreEnglish(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach((node) => { if (node.__langOriginal) node.nodeValue = node.__langOriginal; });
    root.querySelectorAll?.("[data-lang-placeholder]").forEach((el) => el.setAttribute("placeholder", el.dataset.langPlaceholder));
  }

  function applyLanguage(lang) {
    const active = ["en", "hi", "mr"].includes(lang) ? lang : "en";
    try { localStorage.setItem(preferenceKey, active); } catch (_) {}
    document.documentElement.lang = active;
    document.body.classList.remove("lang-en", "lang-hi", "lang-mr");
    document.body.classList.add("lang-" + active);
    if (active === "en") restoreEnglish(document.body);
    else translate(document.body, active);
    document.querySelectorAll(".language-preference button").forEach((button) => button.classList.toggle("active", button.dataset.lang === active));
  }

  function mountControl() {
    const host = document.querySelector(".page-top-nav");
    if (!host || host.querySelector(".language-preference")) return;
    const control = document.createElement("div");
    control.className = "language-preference";
    control.setAttribute("aria-label", "Language preference");
    control.innerHTML = '<button type="button" data-lang="en">EN</button><button type="button" data-lang="hi">हिं</button><button type="button" data-lang="mr">मरा</button>';
    control.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
    host.appendChild(control);
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountControl();
    const initial = getLanguage();
    applyLanguage(initial);
    let queued = false;
    new MutationObserver(() => {
      if (queued || getLanguage() === "en") return;
      queued = true;
      requestAnimationFrame(() => { translate(document.body, getLanguage()); queued = false; });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
