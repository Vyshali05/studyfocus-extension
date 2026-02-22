chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set({
        focusTime: 0,
        whitelist: []
    });
});