console.log("Better-Songsterr addon loaded");

//close the youtube blocker popup (actually just injects css to make it invisible)
async function closeYTBlockerPopup() {
  const settings = await browser.storage.local.get("YTBlocker"); //get settings state

  //exit if set to false
  if (settings.YTBlocker === false) {
    return;
  }

  const style = document.createElement("style"); //create a <style> tag in <head>
  style.textContent = `
    .PdDsXq_controlsBlocker, .w_eHuW_modal.w_eHuW_modalRedesign, .idrtTa_controlsBlurOverlay, ._6jiALa_tabBlurOverlay {
      display: none !important;
    }
  `; //set the display property of the popup and all blurring elements to none so they are invisible
  (document.head || document.documentElement).appendChild(style); //append <style> to page
}

//delete the banner add
async function closeBannerAd() {
  const settings = await browser.storage.local.get("bannerBlocker");

  //exit if set to false
  if (settings.bannerBlocker === false) {
    return;
  }

  const banner = document.getElementById("showroom"); //get the entire banner ad section
  if (banner) { //if got it
    banner.style.display = "none";
  }
} //avoids the popup that tries to offer the subscription



function startup() {

  //run on startup for things that are already there
  closeBannerAd();
  closeYTBlockerPopup()

  //observer for page change 
  const observer = new MutationObserver(() => {
    closeBannerAd();
  });

  //start observer
  observer.observe(document.getElementById("apptab"), {
    childList: true,
    subtree: true
  });
}

//wait for document.body to exist before startup
if (document.body) {
  startup();
} else {
  window.addEventListener("DOMContentLoaded", startup);
}

