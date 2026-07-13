const toggle = document.getElementById('toggleSwitch');
const statusText = document.getElementById('statusText');

// Load the saved state when the popup opens (defaults to true)
chrome.storage.local.get({ blocksEnabled: true }, (data) => {
    toggle.checked = data.blocksEnabled;
    updateStatusText(data.blocksEnabled);
});

// Save the new state when the user clicks the toggle
toggle.addEventListener('change', () => {
    const isEnabled = toggle.checked;
    chrome.storage.local.set({ blocksEnabled: isEnabled });
    updateStatusText(isEnabled);
});

function updateStatusText(isEnabled) {
    statusText.textContent = isEnabled ? "Blocker is ON" : "Blocker is OFF";
}