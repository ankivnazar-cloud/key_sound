const brands = {
    aula: ["AULA F75", "AULA F87", "AULA WIN60", "AULA F2088", "AULA S98"],
    hator: ["Hator Rockfall", "Hator Skyfall", "Hator HTK", "Hator Icefall", "Hator Aurora"],
    apple: ["Magic Keyboard", "Magic Keyboard with Touch ID", "Apple Wireless Keyboard", "MacBook Keyboard", "Magic Keyboard Numeric"],
    epomaker: ["EPOMAKER TH80", "EPOMAKER RT100", "EPOMAKER TH66", "EPOMAKER GK68XS", "EPOMAKER SKYLOONG SK64"],
    ajazz: ["AJAZZ AK820", "AJAZZ AK35I", "AJAZZ AK992", "AJAZZ AK680", "AJAZZ AK535"],
    keychron: ["Keychron V1 Ultra", "Keychron V1", "Keychron K2", "Keychron K6", "Keychron Q1"],
    logitech: ["Logitech G Pro X", "Logitech G915", "Logitech MX Mechanical", "Logitech G413", "Logitech G813"],
    razer: ["Razer BlackWidow V4", "Razer Huntsman V3", "Razer DeathStalker V2", "Razer Huntsman Mini", "Razer BlackWidow X"],
    "4tech": ["4Tech Bloody S87", "4Tech Bloody B820R", "4Tech Bloody B930", "4Tech FX506", "4Tech 730N"],
    officepro: ["OfficePro DK900", "OfficePro L302", "OfficePro M200", "OfficePro G1", "OfficePro T88"],
    gamepro: ["GamePro K108", "GamePro GK450", "GamePro MK75", "GamePro X60", "GamePro RGB100"],
    prove: ["Proove Wave", "Proove Type", "Proove Compact", "Proove Mini", "Proove Pro"],
    bloody: ["Bloody B760", "Bloody B820R", "Bloody B930", "Bloody S510R", "Bloody T87"]
};

const brandNames = {
    aula: "AULA",
    hator: "HATOR",
    apple: "Apple",
    epomaker: "EPOMAKER",
    ajazz: "AJAZZ",
    keychron: "Keychron",
    logitech: "Logitech",
    razer: "Razer",
    "4tech": "4tech",
    officepro: "OfficePro",
    gamepro: "GamePro",
    prove: "Proove",
    bloody: "Bloody"
};

const GOOGLE_ANALYTICS_ID = "G-N4ESKZGYGC";
const ANALYTICS_CONSENT_KEY = "keySoundAnalyticsConsent";

let activeAudio;
let activeButton;

function loadGoogleAnalytics() {
    if (!window.gtag) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };
        window.gtag("consent", "default", { analytics_storage: "denied" });
        window.gtag("js", new Date());
        window.gtag("config", GOOGLE_ANALYTICS_ID, { send_page_view: false });

        const script = document.createElement("script");
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`;
        script.addEventListener("error", () => {
            console.error("Google Analytics could not be loaded.");
        });
        document.head.appendChild(script);
    }

    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("event", "page_view");
}

function trackKeyboardSound(name) {
    if (
        localStorage.getItem(ANALYTICS_CONSENT_KEY) === "accepted" &&
        typeof window.gtag === "function"
    ) {
        window.gtag("event", "keyboard_sound_play", {
            keyboard_model: name
        });
    }
}

function initializeAnalyticsConsent() {
    const banner = document.createElement("section");
    banner.className = "analytics-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "analytics-consent-title");

    const message = document.createElement("div");
    message.className = "analytics-consent__message";
    const title = document.createElement("strong");
    title.id = "analytics-consent-title";
    title.textContent = "Help improve Keysound";
    const description = document.createElement("p");
    description.textContent =
        "Allow Google Analytics to count visits and keyboard sound button clicks? Your choice is saved on this device.";
    message.append(title, description);

    const actions = document.createElement("div");
    actions.className = "analytics-consent__actions";
    const acceptButton = document.createElement("button");
    acceptButton.type = "button";
    acceptButton.textContent = "Accept analytics";
    acceptButton.addEventListener("click", () => {
        localStorage.setItem(ANALYTICS_CONSENT_KEY, "accepted");
        banner.hidden = true;
        settingsButton.hidden = false;
        loadGoogleAnalytics();
    });

    const rejectButton = document.createElement("button");
    rejectButton.type = "button";
    rejectButton.textContent = "Reject";
    rejectButton.addEventListener("click", () => {
        localStorage.setItem(ANALYTICS_CONSENT_KEY, "rejected");
        if (typeof window.gtag === "function") {
            window.gtag("consent", "update", { analytics_storage: "denied" });
        }
        banner.hidden = true;
        settingsButton.hidden = false;
    });
    actions.append(acceptButton, rejectButton);
    banner.append(message, actions);

    const settingsButton = document.createElement("button");
    settingsButton.className = "analytics-settings";
    settingsButton.type = "button";
    settingsButton.textContent = "Privacy settings";
    settingsButton.hidden = true;
    settingsButton.addEventListener("click", () => {
        banner.hidden = false;
        settingsButton.hidden = true;
    });

    document.body.append(banner, settingsButton);

    const consent = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (consent === "accepted") {
        banner.hidden = true;
        settingsButton.hidden = false;
        loadGoogleAnalytics();
    } else if (consent === "rejected") {
        banner.hidden = true;
        settingsButton.hidden = false;
    }
}

function stopSound() {
    if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio = null;
    }
    if (activeButton) {
        activeButton.classList.remove("playing");
        activeButton = null;
    }
}

function playKeyboardSound(name, button) {
    if (activeButton === button) {
        stopSound();
        return;
    }

    stopSound();
    const lowerName = name.toLowerCase();
    let soundFile = "assets/audio/computer-keyboard.ogg";

    if (lowerName === "aula s98") {
        soundFile = "assets/audio/ibm-m2.ogg";
    } else if (/apple|magic|macbook|laptop|office|compact/.test(lowerName)) {
        soundFile = "assets/audio/laptop-keyboard.ogg";
    } else if (/th80|th66|g915|k2|k6|q1|rockfall|skyfall|icefall|aurora|razer|bloody|4tech/.test(lowerName)) {
        soundFile = "assets/audio/ibm-m2.ogg";
    } else if (/typewriter|win60|g813|mx mechanical/.test(lowerName)) {
        soundFile = "assets/audio/typewriter.ogg";
    }

    const audio = new Audio(soundFile);
    audio.loop = true;
    audio.volume = 0.8;
    audio.addEventListener("error", () => {
        if (soundFile !== "assets/audio/computer-keyboard.ogg") {
            const fallback = new Audio("assets/audio/computer-keyboard.ogg");
            fallback.loop = true;
            fallback.volume = 0.8;
            fallback.play().catch(() => {});
            activeAudio = fallback;
            activeButton = button;
            button.classList.add("playing");
        }
    }, { once: true });
    audio.play().catch(() => {
        button.classList.remove("playing");
    });

    activeAudio = audio;
    activeButton = button;
    button.classList.add("playing");
    trackKeyboardSound(name);
}

function initializeModelPage() {
    const brandKey = document.body.dataset.brand;
    const models = brands[brandKey];
    if (!models) return;

    const heading = document.querySelector("[data-brand-name]");
    if (heading) heading.textContent = brandNames[brandKey];

    const grid = document.querySelector(".model-grid");
    if (!grid) return;

    for (const model of models) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = model;
        button.addEventListener("click", () => playKeyboardSound(model, button));
        grid.appendChild(button);
    }
}

function initializeSearch() {
    const input = document.querySelector("#keyboard-search");
    const result = document.querySelector(".search-result");
    if (!input || !result) return;

    const pageByBrand = {
        aula: "page2.html", hator: "page3.html", apple: "page4.html",
        epomaker: "page5.html", ajazz: "page6.html", keychron: "page7.html",
        logitech: "page8.html", razer: "page9.html", "4tech": "page10.html",
        officepro: "page11.html", gamepro: "page12.html", prove: "page13.html",
        bloody: "page14.html"
    };

    function normalize(value) {
        return value
            .toLowerCase()
            .replace(/[^a-z0-9а-яіїєґ]+/gi, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function similarity(query, model) {
        const normalizedQuery = normalize(query);
        const normalizedModel = normalize(model);
        if (!normalizedQuery) return 0;
        if (normalizedModel === normalizedQuery) return 100;
        if (normalizedModel.includes(normalizedQuery)) return 90;

        const queryWords = normalizedQuery.split(" ");
        const modelWords = normalizedModel.split(" ");
        const matchedWords = queryWords.filter((word) =>
            modelWords.some((modelWord) => modelWord.includes(word) || word.includes(modelWord))
        );
        return matchedWords.length / queryWords.length * 70;
    }

    function search() {
        const query = input.value.trim();
        result.replaceChildren();
        if (!query) return;

        const matches = [];

        for (const [brand, models] of Object.entries(brands)) {
            const brandScore = similarity(query, brandNames[brand]);
            for (const model of models) {
                const modelScore = similarity(query, model);
                const brandBonus = normalize(query).split(" ").some((word) =>
                    normalize(brandNames[brand]).includes(word)
                ) ? 15 : 0;
                const score = Math.max(modelScore, brandScore) + brandBonus;
                if (score > 25) {
                    matches.push({ model, brand, score });
                }
            }
        }

        matches.sort((a, b) => b.score - a.score);
        const uniqueMatches = matches.filter((match, index, list) =>
            list.findIndex((item) => item.model === match.model) === index
        ).slice(0, 8);

        if (uniqueMatches.length === 0) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = input.value.trim();
            button.addEventListener("click", () => playKeyboardSound(input.value.trim(), button));
            result.appendChild(button);
            return;
        }

        for (const match of uniqueMatches) {
            const link = document.createElement("a");
            link.href = pageByBrand[match.brand];
            link.style.textDecoration = "none";
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = match.model;
            link.appendChild(button);
            result.appendChild(link);
        }
    }

    input.addEventListener("input", search);
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") search();
    });
    document.querySelector("#keyboard-search-button")?.addEventListener("click", search);
}

initializeModelPage();
initializeSearch();
initializeAnalyticsConsent();
