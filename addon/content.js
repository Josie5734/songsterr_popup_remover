let settings = {}; //settings 
const consoleOutput = "bettersongsterr: ";

//close the youtube blocker popup (actually just injects css to make it invisible)
async function closeYTBlockerPopup() {
  //exit if set to false
  if (settings.YTBlocker === false) {
    return;
  }

  const style = document.createElement("style"); //create a <style> tag in <head>
  style.textContent = `
    .PdDsXq_controlsBlocker, .w_eHuW_modal.w_eHuW_modalRedesign, .idrtTa_controlsBlurOverlay, ._6jiALa_tabBlurOverlay, .w_eHuW_modal {
      display: none !important;
    }
  `; //set the display property of the popup and all blurring elements to none so they are invisible
  (document.head || document.documentElement).appendChild(style); //append <style> to page

  console.log(consoleOutput + "applied ytblocker styles");
}

async function closePopup() {
  //exit if set to false
  if (settings.YTBlocker === false) {
    return;
  }

  const button = document.querySelector("._2e9mvq_popup.w_eHuW_popupRedesign .w_eHuW_continueLink a"); //check for popup div, click continue button if it exists
  if (button) {
    button.click();
    console.log(consoleOutput + "clicked to close ytPopup");
  }
}

//delete the banner add
async function closeBannerAd() {
  //exit if set to false
  if (settings.bannerBlocker === false) {
    return;
  }

  const banner = document.getElementById("showroom"); //get the entire banner ad section
  if (banner) { //if got it
    banner.style.display = "none";
  }
} //avoids the popup that tries to offer the subscription


async function startup() {

  settings = await browser.storage.local.get(); //get settings

  console.log(consoleOutput + "loaded");
  if (settings.bannerBlocker) {
    console.log(consoleOutput + "bannerBlocker enabled");
  } else {
    console.log(consoleOutput + "bannerBlocker disabled");
  }
  if (settings.YTBlocker) {
    console.log(consoleOutput + "ytBlocker enabled");
  } else {
    console.log(consoleOutput + "ytBlocker disabled");
  }

  //run on startup for things that are already there
  closeBannerAd();
  closeYTBlockerPopup();
  closePopup();

  //observer for page change 
  const observer = new MutationObserver(() => {
    closeBannerAd();

    closePopup();
  });

  //start observer
  observer.observe(document.getElementById("apptab"), {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "style"]
  });


}

//wait for document.body to exist before startup
if (document.body) {
  startup();
} else {
  window.addEventListener("DOMContentLoaded", startup);
}

