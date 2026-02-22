const statsDiv = document.getElementById("stats");

document.getElementById("showStats").onclick = () => {
    chrome.storage.local.get(["focusTime"], data => {
        const minutes = Math.floor((data.focusTime || 0) / 60000);
        statsDiv.innerText = `Focused Time: ${minutes} mins`;
    });
};

document.getElementById("addChannel").onclick = () => {
    const value = document.getElementById("channelInput").value;

    chrome.storage.local.get(["whitelist"], data => {
        const updated = [...(data.whitelist || []), value];
        chrome.storage.local.set({ whitelist: updated });
    });

    statsDiv.innerText = "Channel Added ✔";
};