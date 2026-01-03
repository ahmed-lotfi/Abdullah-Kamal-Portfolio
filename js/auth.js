import { auth, provider } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const loginButton = document.getElementById("loginBtn");
const userDisplay = document.getElementById("userDisplay");
const userImage = document.getElementById("userImage");
const userName = document.getElementById("userName");

export function initAuth() {
  if (loginButton) {
    loginButton.addEventListener("click", handleAuthAction);
  }

  // Listen for auth state changes
  onAuthStateChanged(auth, (user) => {
    if (user) {
      // User is signed in.
      console.log("User is signed in:", user.displayName);
      showUserUI(user);
    } else {
      // No user is signed in.
      console.log("User is signed out");
      showLoginUI();
    }
  });
}

async function handleAuthAction() {
  const user = auth.currentUser;
  if (user) {
    // Logout
    try {
      await signOut(auth);
      // UI update is handled by onAuthStateChanged
    } catch (error) {
      console.error("Error signing out:", error);
      alert("Error signing out: " + error.message);
    }
  } else {
    // Login
    try {
      const result = await signInWithPopup(auth, provider);
      // The signed-in user info.
      // const user = result.user;
      // UI update is handled by onAuthStateChanged
    } catch (error) {
      console.error("Error signing in:", error);
      alert("Error signing in: " + error.message);
    }
  }
}

function showUserUI(user) {
    if(loginButton) {
        loginButton.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
        loginButton.title = "Logout";
        loginButton.classList.add("btn-logout");
    }
    if (userDisplay) {
        userDisplay.style.display = "flex";
        if (userName) userName.textContent = user.displayName || user.email;
        if (userImage) {
            if (user.photoURL) {
                userImage.src = user.photoURL;
                userImage.style.display = "block";
            } else {
                 userImage.style.display = "none";
            }
        }
    }
}

function showLoginUI() {
    if(loginButton) {
        loginButton.innerHTML = '<i class="fab fa-google"></i> Login';
        loginButton.title = "Login with Google";
        loginButton.classList.remove("btn-logout");
    }
    if (userDisplay) {
        userDisplay.style.display = "none";
    }
}
