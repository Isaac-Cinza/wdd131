const STORAGE_KEY = "cinzaSavedServices";

const categoryLabels = {
    data: "Data and Statistics",
    collection: "Data Collection",
    writing: "Writing and Quality",
    support: "Research Support"
};

const services = [
    { id: "methodology", name: "Research Methodology Advice", category: "support",
      summary: "Choose the right design, sampling and tools for your study.",
      includes: ["Study design", "Sampling strategy", "Choice of tools"] },
    { id: "questionnaire", name: "Questionnaire Design", category: "collection",
      summary: "Clear, valid questionnaires ready for the field.",
      includes: ["Question writing", "Pilot review", "Digital form setup"] },
    { id: "analysis", name: "Statistical Data Analysis", category: "data",
      summary: "Rigorous analysis of your dataset with clear outputs.",
      includes: ["Data cleaning", "Descriptive and inferential tests", "Tables and charts"] },
    { id: "interpretation", name: "Interpretation of Results", category: "data",
      summary: "Plain-language explanation of what your numbers mean.",
      includes: ["Results narrative", "Limits of the study", "Discussion points"] },
    { id: "writing", name: "Scientific Writing Support", category: "writing",
      summary: "Structure and polish for theses, articles and reports.",
      includes: ["IMRaD structure", "Language editing", "Citation formatting"] },
    { id: "quality", name: "Quality Review", category: "writing",
      summary: "A final check of your work before submission.",
      includes: ["Consistency check", "Reference check", "Plagiarism-risk review"] },
    { id: "literature", name: "Literature Search and Summaries", category: "support",
      summary: "Targeted searches and concise summaries of key papers.",
      includes: ["Database searching", "Reading summaries", "Reference lists"] },
    { id: "premium", name: "Full Research Support (Premium)", category: "support",
      summary: "End-to-end accompaniment from idea to final document.",
      includes: ["Dedicated follow-up", "Priority delivery", "All services above"] }
];

function getSavedServices() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
        return [];
    }
}

function saveServices(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
