/**
 * Single source of truth for every piece of copy on the page.
 *
 * NOTE: items marked `// verify` were read off the low-resolution mockup and
 * should be confirmed against the firm's real data before launch.
 */

export const firm = {
  name: "Eenzes Law Office",
  tagline:
    "Litigation & non-litigation legal services — Civil, Criminal, Business and Corporate Law.",
  email: "eenzeslawoffice@gmail.com",
  instagram: "@eenzeslawoffice",
  instagramUrl: "https://instagram.com/eenzeslawoffice",
  phonePrimary: "0813 1507 3922",
  phoneSecondary: "0813 6160 7270",
  whatsapp: "6281315073922",
  whatsappUrl: "https://wa.me/6281315073922",
  address: {
    street: "Jl. Sei Mencirim No. 51, Lt. 2, Kel. Babura,",
    city: "Kec. Medan Baru, Kota Medan",
    short: "Kota Medan, Sumatera Utara",
  },
}

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Clients", href: "#clients" },
  { label: "People", href: "#people" },
  // { label: "Insights", href: "#insights" }, // hidden with the Insights section
  { label: "Contact", href: "#contact" },
]

export const hero = {
  eyebrow: "Medan · Indonesia · Since 2022",
  titleLines: [
    { text: "A trusted legal partner," },
    { text: "from boardroom", italic: true, suffix: " to" },
    { text: "courtroom." },
  ],
  body: "Litigation and non-litigation counsel delivered in a professional, prompt and targeted manner — across Civil, Criminal, Business and Corporate Law.",
  primaryCta: "Schedule a consultation",
  secondaryCta: "Explore our expertise",
}

export const stats = [
  { value: "2022", label: "Established in Medan" },
  { value: "09", label: "Practice areas" },
  { value: "11", label: "Corporate clients" },
  { value: "05", label: "Legal professionals" },
]

export const about = {
  eyebrow: "About the firm",
  index: "01",
  heading: [
    { text: "Resolving legal matters " },
    { text: "efficiently", italic: true },
    { text: " — without compromising quality or integrity." },
  ],
  body: "Eenzes Law Office is a law firm providing litigation and non-litigation services, supported by a team of attorneys experienced in Civil, Criminal, Business and Corporate Law. Our approach rests on thorough analysis, tailored strategies and transparent communication.",
  pullQuote: "Every client has unique legal needs.",
  pullQuoteSource: "Our principle",
  principles: [
    {
      index: "01",
      title: "Thorough analysis",
      body: "Every matter starts with the facts.",
    },
    {
      index: "02",
      title: "Tailored strategy",
      body: "Built around the client's position.",
    },
    {
      index: "03",
      title: "Transparent communication",
      body: "No surprises, at any stage.",
    },
  ],
  cta: "Request our firm profile",
  // Opens WhatsApp with this message; the office replies with the PDF.
  // Swap for a direct PDF link once an up-to-date profile is approved.
  ctaMessage: "Hello Eenzes Law Office, I would like to request your firm profile.",
}

export const vision = {
  lead: "With a vision to be a ",
  italic: "trusted legal partner",
  rest: " in Indonesia, we are committed to protecting rights, safeguarding interests and delivering legal solutions that produce tangible results.",
  caption: "Our vision",
}

export const expertise = {
  eyebrow: "What we do",
  index: "02",
  heading: [{ text: "Areas of " }, { text: "expertise", italic: true }],
  body: "We focus on business, economic and dispute-settlement matters across the corporate lifecycle — combining commercial understanding with disciplined legal practice.",
  cta: "Discuss your matter",
  items: [
    {
      index: "01",
      icon: "FilePen",
      title: "Contract Drafting",
      body: "Drafting and reviewing commercial contracts and agreements.",
    },
    {
      index: "02",
      icon: "Search",
      title: "Legal Opinion & Due Diligence",
      body: "Independent legal opinions and comprehensive legal due diligence.",
    },
    {
      index: "03",
      icon: "Handshake",
      title: "Mergers & Acquisitions",
      body: "Structuring, documentation and closing support for corporate deals.",
    },
    {
      index: "04",
      icon: "Scale",
      title: "Competition Law",
      body: "Advisory and representation in business competition matters.",
    },
    {
      index: "05",
      icon: "Users",
      title: "Alternative Dispute Resolution",
      body: "Mediation and arbitration as an efficient route to settlement.",
    },
    {
      index: "06",
      icon: "Landmark",
      title: "Civil Procedural Law",
      body: "Representation in civil proceedings before Indonesian courts.",
    },
    {
      index: "07",
      icon: "ShieldCheck",
      title: "Criminal Procedural Law",
      body: "Defence and assistance at every stage of criminal proceedings.",
    },
    {
      index: "08",
      icon: "MessagesSquare",
      title: "Negotiation & Problem Solving",
      body: "Commercially minded negotiation to resolve disputes early.",
    },
    {
      index: "09",
      icon: "Lightbulb",
      title: "Intellectual Property",
      body: "Protection, registration and enforcement of IP rights.",
    },
  ],
}

export const clients = {
  eyebrow: "Trusted by",
  index: "03",
  heading: [
    { text: "Companies across manufacturing, commodities, energy and international trade " },
    { text: "place their trust", italic: true },
    { text: " in us." },
  ],
  cta: "Work with us",
  list: [
    "PT Siar Haramain International",
    "PT CTCI International Indonesia",
    "PT Alpine Biofuels Commodities",
    "PT Bugak Brawang Cemerlang",
    "PT Patria Kamou",
    "PT Bumi Sawit Oils",
    "PT Zhongyu Hua Qiang",
    "PT Yorokonde Reka Ruang",
    "PT Medan Industri Cemerlang",
    "PT Sunatman Terbang Mendunia",
    "PT Global Chandra Bersatu",
  ],
}

export const team = {
  eyebrow: "Our people",
  index: "04",
  heading: [
    { text: "The team " },
    { text: "behind", italic: true },
    { text: " the firm" },
  ],
  body: "Two managing partners, two associates and a paralegal, experienced in Civil, Criminal, Business and Corporate Law. Select a name to read their profile.",
  groups: [
    {
      label: "Partners",
      members: [
        {
          id: "barran",
          name: "Barran Hamzah Nasution",
          degree: "S.H., M.CL.",
          role: "Managing Partner",
          photo: "/Tim-Barran.png",
          focus: "Business Law · Corporate Law · Banking Law",
          education:
            "LL.B., Universitas Sumatera Utara · M.CL., Universiti Malaya · Ph.D. in Law candidate, Universitas Sumatera Utara",
          bio: [
            "Barran Hamzah Nasution, S.H., M.CL. is a legal practitioner specializing in Business Law. His professional practice focuses on various aspects of business-related legal matters, particularly Corporate Law and Banking Law.",
            "He holds a Bachelor of Laws (LL.B.) degree from Universitas Sumatera Utara and a Master of Commercial Law (M.CL.) degree from Universiti Malaya, Malaysia. His academic background in business law provides him with a broad perspective on regulatory developments, legal systems, and business practices, both at national and international levels. He is currently pursuing a Doctor of Law (Ph.D. in Law) at Universitas Sumatera Utara, with research interests focusing on Green Economy and Green Banking.",
            "Prior to developing his legal career, he gained professional experience as an Associate at several law firms in Jakarta. This experience has contributed to his understanding of legal dispute resolution, legal advisory matters, and the evolving legal needs of the business sector.",
            "Alongside his legal practice, he is actively involved in academia as a lecturer at the Department of Economic Law, Faculty of Law, Universitas Sumatera Utara. His academic engagements include research and scholarly publications, particularly in Banking Law, Green Banking, Economic Law, and Environmental Law, reflecting his contribution to the advancement of legal scholarship and contemporary business practices.",
            "By integrating academic insight with professional legal experience, he is committed to delivering comprehensive and strategic legal approaches, with an emphasis on legal certainty and the protection of clients' interests in conducting business and commercial activities.",
          ],
        },
        {
          id: "baginda",
          name: "Baginda Rizky Arievy Sitanggang",
          degree: "S.H.",
          role: "Managing Partner",
          photo: "/Tim-Baginda.png",
          focus: "Criminal Law · Criminal Defence · Litigation",
          education:
            "S.H., Universitas Sumatera Utara · Master of Laws candidate (Criminal Law) · PERADI member",
          bio: [
            "Baginda Rizky Arievy Sitanggang, S.H. is an Advocate and legal practitioner who has been engaged in legal practice since 2020. He is a member of the Indonesian Advocates Association (Perhimpunan Advokat Indonesia — PERADI), under the leadership of Prof. Dr. Otto Hasibuan, S.H., M.M. He obtained his Bachelor of Laws degree from Universitas Sumatera Utara and is currently pursuing a Master of Laws degree with a concentration in Criminal Law, as part of his ongoing academic and professional development.",
            "His legal practice focuses on Criminal Law, with experience in handling a range of criminal legal matters and cases involving both individual and corporate clients. His scope of practice includes legal consultations, legal assistance, criminal defense, and the handling of cases at various stages of criminal proceedings. His litigation experience since 2020 has contributed to his professional approach to examining legal issues, identifying relevant legal considerations, and formulating case strategies with diligence and precision.",
            "In the practice of law, he adopts an analytical and strategic approach, with a strong emphasis on safeguarding the legal rights and interests of his clients. Guided by the principles of integrity, professionalism, and professional responsibility, he is committed to providing comprehensive legal assistance and defense in accordance with applicable laws and regulations and the principles of justice.",
          ],
        },
      ],
    },
    {
      label: "Associates",
      members: [
        {
          id: "krisna",
          name: "Krisna Arief Wardhana",
          degree: "S.H., M.H.",
          role: "Associate",
          photo: "/Tim-Krisna.png",
          focus: "Business Law · Commercial Contracts · Dispute Resolution",
          education:
            "S.H. and M.H. (Business Law), Universitas Sumatera Utara · PERADI member",
          bio: [
            "Krisna Arief Wardhana is a licensed advocate under PERADI (led by Prof. Dr. Otto Hasibuan, S.H., M.M.) who began his active legal practice in 2026. Holding both a Bachelor of Laws (S.H.) and a Master of Laws (M.H.) majoring in Business Law from Universitas Sumatera Utara (USU), he brings a solid commercial perspective to everyday business operations and transactions.",
            "At Eenzes Law Office, his work centers on drafting and reviewing key legal documents, including commercial business contracts, employment agreements, and investment deals. Beyond transactional and advisory work, he also assists clients in navigating dispute resolution and civil litigation matters.",
            "Krisna believes that well-structured agreements are the first line of defense in protecting any business. By combining careful legal scrutiny with clear, practical communication, he helps clients move forward with confidence and minimize legal risks along the way.",
          ],
        },
        {
          id: "mahmud",
          name: "Mahmud Haidir Harahap",
          degree: "S.H.",
          role: "Associate",
          photo: "/Tim-Mahmud.png",
          focus: "Civil Law · Civil Litigation · Contract Drafting & Review",
          education:
            "S.H., Universitas Sumatera Utara · M.H. candidate (Business Law), Universitas Sumatera Utara",
          bio: [
            "Mahmud Haidir Harahap, S.H. is an Advocate and Legal Consultant specializing in Civil Law, particularly in civil litigation and dispute resolution. He obtained his Bachelor of Laws (S.H.) degree from Universitas Sumatera Utara and is currently pursuing a Master of Laws (M.H.) degree at the same university, with a concentration in Business Law.",
            "Throughout his professional practice, Mahmud has gained experience in providing legal assistance and representation to clients in a wide range of civil law matters. His areas of expertise include breach of contract claims, tort claims (unlawful acts), land and property disputes, family law, inheritance law, division of marital assets, and other civil matters concerning the protection and enforcement of private rights and legal interests.",
            "In addition to handling legal disputes, Mahmud has experience in drafting, reviewing, and assessing various types of agreements, including employment agreements, business cooperation agreements, investment agreements, sale and purchase agreements, and other contractual instruments. His work emphasizes contractual validity, the protection of the rights and obligations of the parties, and the identification and mitigation of potential legal risks.",
            "Mahmud adopts a strategic, analytical, and client-oriented approach in handling legal matters. His practice encompasses dispute resolution through litigation before the District Courts and Religious Courts, as well as alternative dispute resolution mechanisms outside the courtroom, particularly through negotiation and mediation, while prioritizing the protection of clients' legal interests and the achievement of legal certainty for all parties involved.",
          ],
        },
      ],
    },
    {
      label: "Paralegal",
      members: [
        {
          id: "dzakwan",
          name: "Dzakwan Ash Shiddiq",
          degree: "S.H.",
          role: "Paralegal",
          photo: "/Tim-Dzakwan.png",
          focus: "Legal Drafting · Non-Litigation · Legal Research",
          education: "S.H., Faculty of Law, Universitas Sumatera Utara (2022)",
          bio: [
            "Dzakwan Ash Shiddiq, S.H., is a Paralegal at Eenzes Law Office. He graduated from the Faculty of Law, Universitas Sumatera Utara, in 2022, and has since been building his practice in legal support, with a focus on legal drafting and non-litigation matters.",
            "As a paralegal, Dzakwan is responsible for preparing and reviewing a wide range of legal documents, including lawsuits, responses, petitions, legal opinions, powers of attorney, and correspondence. He works closely with the firm's advocates to make sure every document is accurate, well-structured, and in line with applicable laws and court procedures.",
            "In non-litigation matters, Dzakwan assists clients with contract drafting and review, legal research, document due diligence, and corporate administrative compliance. He is known for his attention to detail and his ability to turn complex legal issues into clear, practical documents for clients.",
            "Dzakwan also supports the firm in negotiation processes, from preparing case analyses and negotiation strategies to drafting settlement agreements. He believes that a well-prepared negotiation can often resolve disputes more efficiently than litigation, saving clients time and cost while protecting their interests.",
          ],
        },
      ],
    },
  ],
}

export const insights = {
  eyebrow: "Insights & legal updates",
  index: "05",
  heading: [
    { text: "Perspectives " },
    { text: "from our practice", italic: true },
  ],
  cta: "View all insights",
  featured: {
    tags: ["Featured", "Corporate"],
    date: "[Date]",
    title: "[Featured article title — to be written by the firm]",
    summary: "[One-line summary of the article.]",
    image: "/Foto-Perpustakaan.jpg",
  },
  list: [
    {
      category: "Client alert",
      date: "[Date]",
      title: "[Regulatory update title]",
      summary: "[Summary line]",
    },
    {
      category: "Litigation",
      date: "[Date]",
      title: "[Article title]",
      summary: "[Summary line]",
    },
    {
      category: "Intellectual property",
      date: "[Date]",
      title: "[Article title]",
      summary: "[Summary line]",
    },
  ],
}

export const careers = {
  eyebrow: "Careers",
  heading: [{ text: "Build your practice " }, { text: "with us.", italic: true }],
  body: `We are looking for driven lawyers and interns who value rigour, integrity and close communication. Send your CV to ${firm.email}.`,
  cta: "Apply by email",
}

export const consultation = {
  eyebrow: "Consultation",
  heading: [
    { text: "Facing a legal matter?" },
    { text: "Let's talk.", italic: true, newLine: true },
  ],
  body: "Tell us about your situation and an attorney will get back to you with a clear next step.",
  primaryCta: "Book a consultation",
  secondaryCta: "Chat on WhatsApp",
}

export const contact = {
  eyebrow: "Contact",
  index: "05", // "06" again if Insights comes back
  heading: [
    { text: "We would be glad" },
    { text: "to ", newLine: true },
    { text: "hear from you.", italic: true },
  ],
  form: {
    title: "Request a consultation",
    subtitle:
      "Your request opens in WhatsApp, ready to send to our office. All information is treated in strict confidence.",
    submit: "Send via WhatsApp",
    opened:
      "WhatsApp has opened with your request. Press Send in WhatsApp to deliver it to our office.",
    reopen: "Open WhatsApp again",
  },
  concerns: [
    "Corporate & commercial",
    "Civil litigation",
    "Criminal defence",
    "Contract drafting & review",
    "Mergers & acquisitions",
    "Intellectual property",
    "Other",
  ],
}

export const footer = {
  columns: [
    {
      title: "Firm",
      links: [
        { label: "About", href: "#about" },
        { label: "People", href: "#people" },
        { label: "Clients", href: "#clients" },
        { label: "Careers", href: "#careers" },
      ],
    },
    {
      title: "Expertise",
      links: [
        { label: "Corporate & M&A", href: "#expertise" },
        { label: "Litigation (Civil & Criminal)", href: "#expertise" },
        { label: "Dispute Resolution", href: "#expertise" },
        { label: "Intellectual Property", href: "#expertise" },
      ],
    },
  ],
  legal:
    "All rights reserved. Information on this website is general and not legal advice.",
}
