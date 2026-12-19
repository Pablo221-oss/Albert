import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";
import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

const form = document.querySelector("[data-auth-mode]");
const message = form.querySelector(".form-message");
const submitButton = form.querySelector('button[type="submit"]');
const mode = form.dataset.authMode;

function getAuthErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "An account already exists for this email.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/weak-password": "Choose a stronger password.",
    "auth/too-many-requests": "Too many attempts. Please wait and try again."
  };

  return messages[error.code] || error.message || "Authentication failed. Please try again.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  submitButton.disabled = true;

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  let accountCreated = false;

  try {
    if (mode === "register") {
      const username = document.getElementById("name").value.trim();
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      accountCreated = true;

      await setDoc(doc(db, "users", credential.user.uid), {
        uid: credential.user.uid,
        username,
        email,
        createdAt: new Date()
      });
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }

    window.location.assign("index.html");
  } catch (error) {
    console.error("Firebase authentication failed:", error);
    message.textContent = accountCreated
      ? `Your account was created, but its profile could not be saved: ${error.message}`
      : getAuthErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});
