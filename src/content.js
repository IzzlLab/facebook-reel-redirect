// Default setting
let enabled = true;
let savedOnly = false;
let lastUrl = location.href;

// Load saved setting
chrome.storage.sync.get(
    {
        enabled: true,
        savedOnly: false,
    },
    (result) => {
        enabled = result.enabled;
        checkNavigation();
    }
);

// Update when popup changes setting
chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled) {
        enabled = changes.enabled.newValue;
        checkNavigation();
    }
});

function checkNavigation() {

    if (!enabled)
        return;

    const url = new URL(window.location.href);

    if (
        url.pathname === "/watch/" &&
        url.searchParams.has("v")
    ) {
        const id = url.searchParams.get("v");

        const target = `https://www.facebook.com/reel/${id}`;

        if (window.location.href !== target) {
            window.location.replace(target);
        }
    }
}

function urlChanged() {
    if (location.href === lastUrl) return;

    lastUrl = location.href;
    checkNavigation();
}

const observer = new MutationObserver(() => {
    urlChanged();
});

observer.observe(document, {
    subtree: true,
    childList: true
});

// Detect SPA navigation

(function(history){

    // const pushState = history.pushState;

    // history.pushState = function () {

    //     pushState.apply(history, arguments);

    //     setTimeout(checkNavigation, 50);
    // };

    const originalPush = history.pushState;

    history.pushState = function (...args) {
        originalPush.apply(this, args);
        urlChanged();
    };

})(window.history);

(function(history){

    // const replaceState = history.replaceState;

    // history.replaceState = function () {

    //     replaceState.apply(history, arguments);

    //     setTimeout(checkNavigation, 50);
    // };
    const originalReplace = history.replaceState;

    history.replaceState = function (...args) {
        originalReplace.apply(this, args);
        urlChanged();
    };

})(window.history);

window.addEventListener("popstate", urlChanged);

setInterval(urlChanged, 500);

// Initial page
checkNavigation();