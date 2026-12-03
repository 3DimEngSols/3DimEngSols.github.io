import React from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import HorizontalScroller from "./HorizontalScroller.tsx";
import SectionHeader from "./SectionHeader.tsx";

interface Post {
  title: string;
  content: string;
  image?: string;
  journal?: string;
  link?: string;
  status?: string;
  authors?: string;
  acceptanceDate?: string;
  journalLink?: string;
  document?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
}

const posts: Post[] = [
  {
    title: "Advancing Bilingual, Privacy-Aware AI for Contextualised Mental Health Support",
    journal: "Interpersona: An International Journal (ISSN: 1981-6472)",
    status: "Accepted for Publication",
    content: `We are pleased to share the acceptance of our research paper titled “LLaMA-BiCMHS: Bilingual, Privacy-Aware Large Language Model Framework for Contextualised Mental Health Support” for publication in Interpersona: An International Journal (ISSN: 1981-6472).

This research explores the intersection of artificial intelligence, large language models, bilingual communication, privacy-aware technologies, and contextualised mental health support, reflecting our commitment to advancing responsible AI research with meaningful societal applications.

The study presents LLaMA-BiCMHS, a proposed bilingual and privacy-aware large language model framework designed to support contextualised mental health support.`,
    authors: "Ahmed Waqar Rao, Huzaifa Azam, Shahab Uddin, Puspanathan Doraisingam, Yeo Kim Teng, Amares Singh.",
    acceptanceDate: "2026-11-30",
    link: "https://lnkd.in/p/gfJzd8i7",
    journalLink: "https://ojs.interpersonajournal.com/index.php/ojs/index",
    document: "/Documents/INTERPERSONA%202425.pdf",
    screenshots: [
      {
        src: "/Images/interpersona-acceptance-letter.jpeg",
        alt: "Interpersona acceptance letter for LLaMA-BiCMHS, dated 30 November 2026, naming all six authors.",
        caption: "Acceptance letter",
        width: 852,
        height: 904,
      },
      {
        src: "/Images/interpersona-editorial-decision.jpeg",
        alt: "Interpersona editorial decision email confirming that LLaMA-BiCMHS has been accepted for publication following peer review and editorial evaluation.",
        caption: "Editorial decision email",
        width: 1125,
        height: 1347,
      },
    ],
  },
  {
    title: "Recent advances in chitosan-based active composites for sustainable food packaging and preservation",
    journal: "Journal of Reinforced Plastics and Composites",
    content: `This review examines how chitosan-based packaging can progress toward practical industrial use. It covers biopolymer blending, chemical cross-linking and bioactive fillers, and how these strategies affect mechanical strength, barrier properties and antimicrobial performance for preserving produce, meat and seafood.

It also addresses the barriers to commercial adoption, including moisture sensitivity, brittleness, processing constraints and regulatory concerns over nanoparticle migration.`,
    image: "/Images/paper-chitosan-packaging.jpg",
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_advancing-sustainablepackaging-chitosan-activity-7521381093661671425-C3RZ",
  },
  {
    title: "Numerical modelling of pull forces considering the pipe–soil interaction in pipe bursting for trenchless replacement",
    journal: "Canadian Geotechnical Journal",
    content: `This study develops a material-specific numerical model that predicts the pulling forces required for trenchless pipe replacement, distinguishing brittle concrete fracture from ductile high-density polyethylene deformation.

Validated on two DN300 field projects in Xinjiang, China, the model reduced prediction error by up to 31.37% for concrete pipes and 45.49% for HDPE pipes.`,
    image: "/Images/paper-pipe-bursting.jpg",
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_advancing-civilengineering-geotechnicalengineering-activity-7522535301420990464-5Ip-",
  },
  {
    title: "Asymmetric Effect of Transport Infrastructure Investment on Economic Development: A Quantile Regression and Wavelet Analysis of China and Oman",
    journal: "Industrial Engineering and Management Systems",
    content: `This study uses quantile regression, quantile causality and wavelet coherence analysis to investigate how transport infrastructure affects economic growth across development stages.

It finds asymmetric, time-varying effects: China shows a strong and steady response to infrastructure investment, while Oman's effects depend on urbanization, energy use and foreign direct investment.`,
    image: "/Images/paper-transport-infrastructure.jpg",
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_advancing-activity-7415239424172822529-CpZ9",
  },
  {
    title: "Biomechanical Evaluation of Implant Materials and Connection Designs – Published in Odontology 🦷📖",
    content: `We are delighted to announce the publication of our latest research paper titled 
“Biomechanical Evaluation of Implant Materials and Connection Designs: A Structured Narrative Review of Titanium and Zirconia” 
in *Odontology (Springer)*.  

This study explores the biomechanical performance, stress distribution, and connection design behavior 
of titanium and zirconia implants using finite element analysis (FEA).  

Conducted at 3Dim Engineering Solutions, the research highlights our commitment to advancing biomedical 
engineering, material science, and clinical innovation for long-term success.`,
    link: "https://lnkd.in/g7m8Ta7u",
  },
    {
    title: "🚀 Proud Moment for 3Dim Engineering Solutions! 🚀",
    content: `We are excited to announce our representation at 
The AI Summit held at the Javits Center, New York, USA 🇺🇸 (Dec 11-13, 2024).  

✨ Key Highlight: Launch of our innovative AI-driven NLP tool that automates technical processes!  

Features:  
🔹 Converts text to technical specifications instantly  
🔹 Boosts productivity  
🔹 Smart optimization capabilities  
🔹 Developer-friendly assistant  

👏 Special thanks to our team members for their role in this achievement.`,
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_3dimengineeringsolutions-ai-aiautomation-activity-7299635743876882433-VR0K?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE",
  },
  {
    title: "Achieving Excellence in Research and Collaboration 📚🌍",
    content: `We are proud to announce the publication of our recent work titled 
"An Explainable Machine Learning (XML) Approach" 
in a prestigious academic journal. 

This accomplishment is the result of the dedication and hard work of our team at 3Dim Engineering Solutions, 
committed to pushing the boundaries of technology and innovation.`,
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_an-explainable-machine-learning-xml-approach-activity-7307786878848483331-Sjd8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE",
    // image:'/Images/post1.jpg'
  },
  {
    title: " Excellence Driven by Our Expert Team",
    content: `We are thrilled to announce the successful completion of several high-profile initiatives. 
Our firm continues to deliver innovative solutions across various domains, ensuring outstanding results.

Highlights:
- Advanced materials modeling operations
- Current testing applications using ML & signal processing  
- Automated measurement and detection systems
- Multi-agent optimization via advanced learning methods

At 3Dim Engineering Solutions, we thrive on innovation and collaboration.`,
    link:'https://www.linkedin.com/posts/3dim-engineering-solutions_projectsuccess-engineeringsolutions-numericalmodeling-activity-7254742901249716226-p4ok?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE'
  },
  
  {
    title: "# Achieving Excellence in Research and Collaboration 📚🌍",
    content: `We are excited to share that our recent work has been officially published in 
a prestigious academic journal.  

Our approach applies *explainable machine learning* to enhance technical practices. 
This milestone reflects our dedication to combining engineering with AI-driven innovation.`,
link:'https://www.linkedin.com/posts/3dim-engineering-solutions_achieving-civilengineering-machinelearning-activity-7314894150116560898-ZL7_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE'
  },
  {
    title: "# Research Excellence and Sustainable Innovation 📚🌍",
    content: `We are proud to announce the publication of our recent work 
in a leading technical journal.  

This publication highlights our mission at 3Dim Engineering Solutions: integrating 
machine learning and innovative materials to advance sustainable solutions.`,
    link: "https://www.linkedin.com/posts/3dim-engineering-solutions_toward-transparent-ai-predicting-strength-activity-7361597199081701376-xhUK?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE",
  },
  {
    title: "Collaboration Opportunity 🤝",
    content: `We are exploring innovative applications of computer vision models 
on edge computing platforms.  

We are inviting collaborators for an exciting technical initiative involving 
UAV-based applications and resource-constrained devices.  

If interested in partnership opportunities, let's connect.`,
link:'https://www.linkedin.com/posts/3dim-engineering-solutions_title-optimizing-real-time-precision-spraying-activity-7339871924308627456-mtZH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEIRLXUBNqn3izflLuzBbOK4tfkiIaZbzYE'
  },
];

const Posts: React.FC = () => (
  <HorizontalScroller
    label="Recent posts"
    perView={1.5}
    minHeight="md:min-h-[clamp(360px,calc(100svh-218px),560px)]"
    header={
      <SectionHeader
        compact
        hideLeadOnShort
        eyebrow="Latest News"
        title={<>Recent Updates & <span className="text-primary-600">Posts</span></>}
        lead="Stay updated with our latest achievements, research breakthroughs, and industry insights."
      />
    }
  >
    {posts.map((post, i) => (
      <article
        key={i}
        data-card
        className={`card-premium snap-start shrink-0 w-[var(--card-w)] ${post.image || post.screenshots ? "" : "md:w-[calc(var(--card-w)*0.6)]"} p-5 md:p-4 lg:p-5 flex flex-col text-left`}
      >
        {/* Cards with a paper cover: text beside the image on tablet/desktop, so the card stays short */}
        <div className={post.image || post.screenshots ? "md:grid md:grid-cols-[1fr_1.05fr] md:gap-5 flex-1" : "flex-1"}>
          <div className="min-w-0">
            {post.status && (
              <p className="mb-2 inline-flex rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800">
                {post.status}
              </p>
            )}
            <h3 className="text-base md:text-[15px] font-bold text-neutral-900 mb-1.5 leading-snug">
              {post.title.replace(/^#\s*/, "").trim()}
            </h3>
            {post.journal && (
              <p className="text-xs font-semibold text-primary-700 mb-1.5">{post.status ? "Journal" : "Publication"}: {post.journal}</p>
            )}
            <p className="text-sm md:text-[13.5px] md:leading-[1.55] text-neutral-600 leading-relaxed whitespace-pre-line">
              {post.content}
            </p>
            {post.authors && (
              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                <span className="font-semibold text-neutral-900">Authors: </span>{post.authors}
              </p>
            )}
            {post.acceptanceDate && (
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                <span className="font-semibold text-neutral-900">Acceptance Date: </span>
                <time dateTime={post.acceptanceDate}>
                  {new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${post.acceptanceDate}T00:00:00Z`))}
                </time>
              </p>
            )}
          </div>
          {post.image && (
            <a
              href={post.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full-size cover: ${post.title}`}
              className="mt-3 md:mt-0 h-56 md:h-auto md:min-h-[260px] block rounded-lg border border-neutral-200 bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md"
            >
              <img
                src={post.image}
                alt={`Cover of: ${post.title}`}
                loading="lazy"
                width={600}
                height={256}
                className="w-full h-full object-contain"
              />
            </a>
          )}
          {post.screenshots && (
            <div className="mt-4 md:mt-0 grid gap-3 content-start">
              {post.screenshots.map((screenshot) => (
                <figure key={screenshot.src} className="min-w-0">
                  <a
                    href={screenshot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size ${screenshot.caption.toLowerCase()} for LLaMA-BiCMHS (opens in a new tab)`}
                    className="block rounded-lg border border-neutral-200 bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md"
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      loading="lazy"
                      width={screenshot.width}
                      height={screenshot.height}
                      className="w-full h-auto md:h-56 object-contain"
                    />
                  </a>
                  <figcaption className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {screenshot.caption} · Open image for full size
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
        {post.document && (
          <a
            href={post.document}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 self-start rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 min-h-11 text-sm font-semibold text-primary-800 hover:bg-primary-100 transition-colors duration-200"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            Official Acceptance Letter (PDF)
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        )}
        <div className="flex flex-wrap items-center gap-x-5">
        {post.link && (
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 min-h-11 md:min-h-8 text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            {post.status ? "LinkedIn Reference" : "Read More"} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
        {post.journalLink && (
          <a
            href={post.journalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 min-h-11 text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            Journal Website <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
        </div>
      </article>
    ))}
  </HorizontalScroller>
);

export default Posts;
