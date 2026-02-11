// ==UserScript==
// @name        [Intranet] Activity Color if Teacher
// @namespace   Violentmonkey Scripts
// @match       https://intra.epitech.eu/planning/
// @grant       none
// @version     1.2
// @author      alexxaso
// @updateURL   https://raw.githubusercontent.com/alexxasO/violent-monkey-scripts/refs/heads/main/intra/color_activity_teacher.js
// @description 11/02/2026 12:00:00
// ==/UserScript==

// Select the node that will be observed for mutations
const targetNode = document.getElementById('content');

// Options for the observer (which mutations to observe)
const config = { attributes: true, childList: true, subtree: true };

// Callback function to execute when mutations are observed
const callback = function(mutationList, observer) {
    var appointments = document.getElementsByClassName("appoint");
    for (appointment of appointments) {
      if (appointment.attributes["class"].nodeValue.includes("present") || appointment.attributes["class"].nodeValue.includes("perso_registered") || (appointment.attributes["class"].nodeValue.includes("prof_inst") && appointment.attributes["class"].nodeValue.includes("accept"))) {
            appointment.style["background-image"] = "url(\"https://www.transparentpng.com/download/pattern/p3NBVZ-data-security-and-privacy-software-services-safe-data.png\"), linear-gradient(#9a0007, #1a0001)"
            appointment.childNodes[0].childNodes[0].childNodes[0].childNodes[0].childNodes[0].style["color"] = "#ffffff"
            appointment.style["color"] = "#ffffff"
            appointment.lastChild.style["background-color"] = "#9a0007"
            appointment.lastChild.style["color"] = "#ffffff"
      }
    }
    return;
};

// Create an observer instance linked to the callback function
const observer = new MutationObserver(callback);

// Start observing the target node for configured mutations
observer.observe(targetNode, config);
