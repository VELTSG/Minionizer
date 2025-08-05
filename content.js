const myImage = chrome.runtime.getURL("images/minion.jpg");

function replaceThumbnails() {
    document.querySelectorAll("ytd-thumbnail img").forEach(img => {
        img.src = myImage;
        img.srcset = myImage; // For high-res thumbnails
    });
}

// Run once and then keep checking for new thumbnails
replaceThumbnails();
const observer = new MutationObserver(replaceThumbnails);
observer.observe(document.body, { childList: true, subtree: true });
