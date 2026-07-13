// Function to apply the block rules based on the toggle state
function applyBlockerState(isBlocked) {
    // Ensure the body element exists before modifying it
    if (!document.body) {
        requestAnimationFrame(() => applyBlockerState(isBlocked));
        return;
    }

    if (isBlocked) {
        document.body.classList.add("shorts-blocked");
        
        // If we are currently watching a Short, redirect to homepage
        if (window.location.href.includes("youtube.com/shorts/")) {
            window.location.replace("https://www.youtube.com/");
        }
    } else {
        document.body.classList.remove("shorts-blocked");
    }
}

// 1. Run immediately when the page loads
chrome.storage.local.get({ blocksEnabled: true }, (data) => {
    applyBlockerState(data.blocksEnabled);
});

// 2. Listen for clicks on the popup toggle to update instantly without refreshing
chrome.storage.onChanged.addListener((changes) => {
    if (changes.blocksEnabled) {
        applyBlockerState(changes.blocksEnabled.newValue);
    }
});

// 3. Re-check when clicking around inside YouTube (since it doesn't do full page reloads)
window.addEventListener("yt-navigate-finish", () => {
    chrome.storage.local.get({ blocksEnabled: true }, (data) => {
        applyBlockerState(data.blocksEnabled);
    });
});