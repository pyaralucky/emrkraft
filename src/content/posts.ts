export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  readingTime: string;
  category: string;
  body: { heading?: string; paragraphs: string[] }[];
};

/**
 * Insights articles. Editorial, opinion-style pieces only: no fabricated
 * statistics, customer names or outcome claims.
 */
export const posts: Post[] = [
  {
    slug: "what-ai-first-emr-means",
    title: "What an “AI-first” EMR should actually mean",
    description: "AI-first is not a chatbot bolted onto a form. It is a different way of designing clinical software — with the clinician firmly in charge.",
    date: "2026-11-18",
    readingTime: "5 min read",
    category: "AI in Healthcare",
    body: [
      { paragraphs: [
        "Almost every clinical software product now claims to be AI-powered. Often that means a chat window placed beside the same forms doctors have always filled in. That is AI as a feature. We think the more interesting question is what changes when intelligence is assumed from the first design decision.",
      ] },
      { heading: "Start from the consultation, not the database", paragraphs: [
        "Traditional EMRs are organised around data entry: fields, dropdowns and mandatory boxes. An AI-first record is organised around the consultation itself. The doctor talks, examines and decides; the software's job is to turn that into a structured record with as little friction as possible.",
        "This reframes documentation from something the doctor produces for the system into something the system drafts for the doctor.",
      ] },
      { heading: "Drafts, not decisions", paragraphs: [
        "The most important design principle is also the simplest: the assistant proposes, the clinician decides. Summaries, draft notes and suggested templates are starting points. Nothing should enter the medical record until the treating doctor has reviewed it.",
        "AI systems can be wrong, and in medicine the cost of a confident error is high. Interfaces must make AI output visibly distinct, easy to correct and impossible to mistake for a verified entry.",
      ] },
      { heading: "Retrieval is underrated", paragraphs: [
        "Much of the daily frustration with records is not writing but finding. What was the dose last time? When did this start? An assistant that can answer such questions from the patient's own record — and show where the answer came from — saves time without ever touching clinical judgment.",
      ] },
      { heading: "The standard to hold us to", paragraphs: [
        "AI should support clinical expertise, not replace clinical judgment. That sentence guides how we build EMRKraft, and it is the standard we would encourage every practice to apply when evaluating any AI-enabled clinical tool.",
      ] },
    ],
  },
  {
    slug: "choosing-emr-software-for-your-clinic",
    title: "Choosing EMR software for your clinic: a practical checklist",
    description: "A vendor-neutral list of questions to ask before committing your practice — and your patients' records — to any EMR.",
    date: "2026-10-27",
    readingTime: "6 min read",
    category: "Practice Guides",
    body: [
      { paragraphs: [
        "Selecting an EMR is one of the most consequential technology decisions a practice makes. Records outlive software contracts, and switching later is hard. These are the questions we would ask of any vendor — including ourselves.",
      ] },
      { heading: "1. Does it match how you actually consult?", paragraphs: [
        "Ask for a demonstration using a realistic consultation from your own specialty. Count the clicks. If documenting a routine follow-up takes longer than the follow-up itself, the software will not survive a busy OPD.",
      ] },
      { heading: "2. Who owns the data, and can you take it with you?", paragraphs: [
        "You should be able to export your patients' records in a usable format. Ask how, in what format, and whether there is a cost. Be cautious of vague answers.",
      ] },
      { heading: "3. How is access controlled and logged?", paragraphs: [
        "Reception, nursing staff and doctors need different levels of access. Ask whether permissions are role-based and whether access to records is logged in an audit trail.",
      ] },
      { heading: "4. What exactly do compliance claims mean?", paragraphs: [
        "Ask vendors to be specific. Is a certification independently verified, and by whom? “Designed with the DPDP Act in mind” and “certified compliant” are very different statements. A trustworthy vendor will tell you precisely which is true.",
      ] },
      { heading: "5. What happens when things go wrong?", paragraphs: [
        "Ask about backups, recovery and support hours. Ask what happens to your access if the internet goes down, and how you would be informed of an incident.",
      ] },
      { heading: "6. Is the roadmap honest?", paragraphs: [
        "Every product has features that are planned but not built. Ask which of the features you have been shown are live today. Buy what exists; treat the roadmap as a bonus.",
      ] },
    ],
  },
  {
    slug: "clinical-photography-in-dermatology-records",
    title: "Clinical photography belongs inside the dermatology record",
    description: "Why photographs stored on a phone gallery are a clinical and privacy problem — and what a better workflow looks like.",
    date: "2026-10-06",
    readingTime: "4 min read",
    category: "Dermatology",
    body: [
      { paragraphs: [
        "Dermatology is a visual specialty. A photograph often conveys more than a paragraph of description, and comparing images over time is central to judging treatment response. Yet in many clinics those photographs live on a personal phone, disconnected from the patient's notes.",
      ] },
      { heading: "The problem with the phone gallery", paragraphs: [
        "Images in a personal gallery are hard to find, easy to mix up between patients, and mingled with private photos. They are rarely backed up in a controlled way and are not covered by the clinic's access policies. For sensitive images, that is a real privacy concern.",
      ] },
      { heading: "What good looks like", paragraphs: [
        "Clinical photographs should be captured into the patient's record, tagged to the visit and body site, and visible alongside the notes written on the same day. Comparison across visits should take one action, not a scroll through hundreds of images.",
        "Consent should be recorded, access should follow clinical roles, and the images should be protected like any other part of the medical record.",
      ] },
      { heading: "Consistency helps more than equipment", paragraphs: [
        "You do not need a studio. Similar lighting, the same distance and angle, and a neutral background make before-and-after comparisons far more meaningful than an expensive camera used inconsistently.",
      ] },
      { heading: "How we think about it at EMRKraft", paragraphs: [
        "We treat clinical photography as a first-class part of the dermatology record — organised by patient, site and visit, with side-by-side comparison built in. It is one of the reasons dermatology is the first specialty we have designed for in depth.",
      ] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
