document.documentElement.getAttribute("data-bs-theme")
const enabled = document.getElementById("enabled");
const savedOnly = document.getElementById("savedOnly");

const dot = document.getElementById("dot");
const statusText = document.getElementById("statusText");
const statusSub = document.getElementById("statusSub");


chrome.storage.sync.get({

    enabled: true,
    savedOnly: false,
    
}, settings => {

    enabled.checked = settings.enabled;
    savedOnly.checked = settings.savedOnly;
    updateStatus();

});

chrome.storage.onChanged.addListener(changes => {

    if (
        changes.facebookTheme ||
        changes.appearance
    ) {

        chrome.storage.sync.get(
            ["appearance","facebookTheme"],
            applyTheme
        );

    }

});

enabled.addEventListener("change", save);
savedOnly.addEventListener("change", save);

function save(){

    chrome.storage.sync.set({

        enabled:enabled.checked,
        savedOnly:savedOnly.checked

    });

    updateStatus();

}

function updateStatus(){

    if(enabled.checked){

        dot.style.background="#3fb950";
        statusText.textContent="Running";

        statusSub.textContent =
            savedOnly.checked
                ? "Redirecting saved videos only"
                : "Redirecting all Watch URLs";

    }else{

        dot.style.background="#d73a49";
        statusText.textContent="Disabled";
        statusSub.textContent="Automatic redirect is off";

    }

}

function updateTheme() {

    const current = detectFacebookTheme();

    if (current === lastTheme)
        return;

    lastTheme = current;

    chrome.storage.sync.set({
        facebookTheme: current
    });

}



updateTheme();