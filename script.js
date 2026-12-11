
"use strict";

/* ==========================================
   REALSHIFT AI
   LIVE CAMERA & MICROPHONE STUDIO
========================================== */

const cameraPreview = document.getElementById("cameraPreview");
const placeholder = document.getElementById("placeholder");

const cameraBtn = document.getElementById("cameraBtn");
const micBtn = document.getElementById("micBtn");
const stopBtn = document.getElementById("stopBtn");

const statusText = document.getElementById("status");

let cameraStream = null;
let microphoneStream = null;

/* ==========================================
   STATUS MANAGEMENT
========================================== */

function updateStatus(message, color = "#49e4b1") {
  statusText.textContent = "● " + message;
  statusText.style.color = color;
}

/* ==========================================
   CAMERA FUNCTION
========================================== */

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    updateStatus("CAMERA NOT SUPPORTED", "#ff8394");
    alert("Camera access is unavailable. Open the website using HTTPS in an updated browser.");
    return;
  }

  if (cameraStream) {
    return;
  }

  try {
    updateStatus("REQUESTING CAMERA...");

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });

    cameraStream = stream;
    cameraPreview.srcObject = stream;

    cameraPreview.style.display = "block";
    placeholder.style.display = "none";

    await cameraPreview.play();

    cameraBtn.textContent = "Camera Active";
    updateStatus("CAMERA ACTIVE");

  } catch (error) {
    console.error("Camera error:", error);

    cameraStream = null;

    if (error.name === "NotAllowedError") {
      updateStatus("CAMERA PERMISSION DENIED", "#ff8394");
      alert("Please allow camera access in your browser settings.");
    } else if (error.name === "NotFoundError") {
      updateStatus("NO CAMERA FOUND", "#ff8394");
      alert("No camera was found on this device.");
    } else {
      updateStatus("CAMERA ERROR", "#ff8394");
      alert("Unable to start your camera. Please try again.");
    }
  }
}

/* ==========================================
   MICROPHONE FUNCTION
========================================== */

async function startMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia) {
    updateStatus("MICROPHONE NOT SUPPORTED", "#ff8394");
    alert("Microphone access is unavailable. Please use an updated browser over HTTPS.");
    return;
  }

  if (microphoneStream) {
    return;
  }

  try {
    updateStatus("REQUESTING MICROPHONE...");

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      },
      video: false
    });

    microphoneStream = stream;

    micBtn.textContent = "Microphone Active";
    updateStatus("MICROPHONE ACTIVE");

  } catch (error) {
    console.error("Microphone error:", error);

    microphoneStream = null;

    if (error.name === "NotAllowedError") {
      updateStatus("MICROPHONE PERMISSION DENIED", "#ff8394");
      alert("Please allow microphone access in your browser settings.");
    } else {
      updateStatus("MICROPHONE ERROR", "#ff8394");
      alert("Unable to activate your microphone. Please try again.");
    }
  }
}

/* ==========================================
   STOP CAMERA
========================================== */

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  cameraPreview.srcObject = null;
  cameraPreview.style.display = "none";
  placeholder.style.display = "flex";

  cameraBtn.textContent = "Start Camera";
}

/* ==========================================
   STOP MICROPHONE
========================================== */

function stopMicrophone() {
  if (microphoneStream) {
    microphoneStream.getTracks().forEach(track => track.stop());
    microphoneStream = null;
  }

  micBtn.textContent = "Enable Microphone";
}

/* ==========================================
   STOP ENTIRE STUDIO
========================================== */

function stopStudio() {
  stopCamera();
  stopMicrophone();

  updateStatus("STUDIO STOPPED");
}

/* ==========================================
   BUTTON EVENTS
========================================== */

cameraBtn.addEventListener("click", startCamera);

micBtn.addEventListener("click", async () => {
  if (microphoneStream) {
    stopMicrophone();
    updateStatus("MICROPHONE MUTED");
  } else {
    await startMicrophone();
  }
});

stopBtn.addEventListener("click", stopStudio);

/* ==========================================
   CLEANUP
========================================== */

window.addEventListener("pagehide", () => {
  stopCamera();
  stopMicrophone();
});

/* ==========================================
   INITIALIZATION
========================================== */

updateStatus("READY");

console.log("RealShift AI Live Studio initialized.");
