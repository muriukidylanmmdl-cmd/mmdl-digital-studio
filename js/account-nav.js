(function () {
  async function initAccountNav() {
    const client = window.mmdlSupabase;
    const header = document.querySelector(".header");
    const nav = document.getElementById("nav");
    const quickSignIn = document.querySelector(".mobile-signin");

    if (!client || !header || !nav || header.dataset.accountNavReady === "true") return;
    header.dataset.accountNavReady = "true";

    const signInLink = Array.from(nav.querySelectorAll("a")).find((a) =>
      /sign in|login/i.test(a.textContent || "")
    );

    const profile = document.createElement("div");
    profile.className = "account-nav";
    profile.innerHTML = `
      <button class="account-trigger" type="button" aria-label="Open account menu" aria-expanded="false">
        <span class="account-avatar">M</span>
        <span class="account-label">My account</span>
        <span class="account-chevron" aria-hidden="true">⌄</span>
      </button>
      <div class="account-dropdown" hidden>
        <strong class="account-name">My account</strong>
        <span class="account-email"></span>
        <a class="account-login" href="login.html">Sign in</a>
        <button class="account-logout" type="button" hidden>Sign out</button>
      </div>`;

    const trigger = profile.querySelector(".account-trigger");
    const dropdown = profile.querySelector(".account-dropdown");
    const nameEl = profile.querySelector(".account-name");
    const emailEl = profile.querySelector(".account-email");
    const avatarEl = profile.querySelector(".account-avatar");
    const loginEl = profile.querySelector(".account-login");
    const logoutEl = profile.querySelector(".account-logout");

    function placeProfile() {
      if (window.matchMedia("(max-width: 760px)").matches) {
        header.insertBefore(profile, nav);
      } else {
        const themeControls = nav.querySelector(".theme-controls");
        nav.insertBefore(profile, themeControls || null);
      }
    }

    placeProfile();
    window.addEventListener("resize", placeProfile);

    trigger.addEventListener("click", () => {
      const opening = dropdown.hidden;
      dropdown.hidden = !opening;
      trigger.setAttribute("aria-expanded", String(opening));
    });

    document.addEventListener("click", (event) => {
      if (!profile.contains(event.target)) {
        dropdown.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    logoutEl.addEventListener("click", async () => {
      logoutEl.disabled = true;
      logoutEl.textContent = "Signing out...";
      const { error } = await client.auth.signOut();
      if (error) {
        logoutEl.disabled = false;
        logoutEl.textContent = "Sign out";
        alert(error.message || "Could not sign out. Please try again.");
        return;
      }
      window.location.href = "index.html";
    });

    function showUser(user) {
      if (user) {
        const displayName =
          user.user_metadata?.full_name ||
          user.user_metadata?.fullName ||
          user.email?.split("@")[0] ||
          "My account";

        avatarEl.textContent = displayName.charAt(0).toUpperCase();
        profile.querySelector(".account-label").textContent = "Account";
        nameEl.textContent = displayName;
        emailEl.textContent = user.email || "";
        loginEl.hidden = true;
        logoutEl.hidden = false;
        if (signInLink) signInLink.hidden = true;
        if (quickSignIn) quickSignIn.hidden = true;
        profile.hidden = false;
      } else {
        avatarEl.textContent = "M";
        profile.querySelector(".account-label").textContent = "My account";
        nameEl.textContent = "Welcome to MMDL";
        emailEl.textContent = "Sign in to access your account";
        loginEl.hidden = false;
        logoutEl.hidden = true;
        if (signInLink) signInLink.hidden = false;
        if (quickSignIn) quickSignIn.hidden = false;
        profile.hidden = true;
      }
    }

    const { data, error } = await client.auth.getUser();
    if (!error) showUser(data?.user || null);

    client.auth.onAuthStateChange((_event, session) => {
      showUser(session?.user || null);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAccountNav, { once: true });
  } else {
    initAccountNav();
  }
})();