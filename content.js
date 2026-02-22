// ---------- CONFIGURATION ----------

const EDUCATIONAL_KEYWORDS = [
    "lecture", "tutorial", "course", "lesson",
    "python", "programming", "math", "physics",
    "jee", "neet", "explained", "training"
];

let focusMode = true;
let sessionStart = Date.now();

// ---------- UTILITIES ----------

function getVideoTitle() {
    const titleEl = document.querySelector("h1.title yt-formatted-string");
    return titleEl ? titleEl.innerText.toLowerCase() : "";
}

function containsEducationalKeyword(title) {
    return EDUCATIONAL_KEYWORDS.some(k => title.includes(k));
}

// ---------- DISTRACTION BLOCKING ----------

function injectStyles() {
    const style = document.createElement("style");
    style.innerHTML = `
        #related, ytd-watch-next-secondary-results-renderer,
        #comments, ytd-reel-shelf-renderer {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
}

// ---------- RECOMMENDATION FILTER ----------

function filterRecommendations() {
    const title = getVideoTitle();
    if (!title) return;

    const words = title.split(" ").slice(0, 3); // simple relevance seed

    document.querySelectorAll("ytd-compact-video-renderer")
        .forEach(video => {
            const text = video.innerText.toLowerCase();
            const relevant = words.some(w => text.includes(w));
            if (!relevant) video.style.display = "none";
        });
}

// ---------- ANALYTICS ----------

function updateAnalytics() {
    const duration = Date.now() - sessionStart;

    chrome.storage.local.get(["focusTime"], data => {
        const total = (data.focusTime || 0) + duration;
        chrome.storage.local.set({ focusTime: total });
    });

    sessionStart = Date.now();
}

// ---------- MAIN EXECUTION ----------

function enableFocusFeatures() {
    injectStyles();
    filterRecommendations();
}

function run() {
    const title = getVideoTitle();
    if (!title) return;

    if (containsEducationalKeyword(title)) {
        enableFocusFeatures();
    }
}

// Handle dynamic YouTube navigation
const observer = new MutationObserver(run);
observer.observe(document.body, { childList: true, subtree: true });

// Track session updates
setInterval(updateAnalytics, 5000);