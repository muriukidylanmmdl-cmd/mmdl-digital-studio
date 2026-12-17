document.addEventListener("DOMContentLoaded", async function () {
  const client = window.mmdlSupabase;
  const nav = document.getElementById("nav");
  if (!client || !nav) return;

  const signInLink = Array.from(nav.querySelectorAll('a')).find(a => /sign in/i.test(a.textContent));
  const profile = document.createElement("div");
  profile.className = "account-nav";
  profile.innerHTML = '<button class="account-trigger" type="button" aria-expanded="false"><span class="account-avatar">M</span><span class="account-label">My account</span><span class="account-chevron">▾</span></button><div class="account-dropdown" hidden><strong class="account-name">My account</strong><span class="account-email"></span><a href="login.html" class="account-login">Sign in</a><button type="button" class="account-logout" hidden>Sign out</button></div>';
  const trigger = profile.querySelector(".account-trigger");
  const dropdown = profile.querySelector(".account-dropdown");
  const name = profile.querySelector(".account-name");
  const email = profile.querySelector(".account-email");
  const login = profile.querySelector(".account-login");
  const logout = profile.querySelector(".account-logout");
  nav.insertBefore(profile, nav.querySelector(".theme-controls") || null);

  trigger.addEventListener("click", function () {
    const open = dropdown.hidden;
    dropdown.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
  });
  logout.addEventListener("click", async function () {
    logout.disabled = true;
    const result = await client.auth.signOut();
    if (result.error) {
      logout.disabled = false;
      alert(result.error.message);
      return;
    }
    window.location.href = "index.html";
  });

  async function update(user) {
    if (user) {
      const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "My account";
      profile.classList.add("signed-in");
      profile.querySelector(".account-avatar").textContent = displayName.charAt(0).toUpperCase();
      profile.querySelector(".account-label").textContent = displayName;
      name.textContent = displayName;
      email.textContent = user.email || "";
      login.hidden = true;
      logout.hidden = false;
      if (signInLink) signInLink.hidden = true;
    } else {
      profile.classList.remove("signed-in");
      profile.querySelector(".account-avatar").textContent = "M";
      profile.querySelector(".account-label").textContent = "My account";
      name.textContent = "Welcome to MMDL";
      email.textContent = "Sign in to access your account";
      login.hidden = false;
      logout.hidden = true;
      if (signInLink) signInLink.hidden = false;
    }
  }

  const initial = await client.auth.getUser();
  await update(initial.data?.user || null);
  client.auth.onAuthStateChange(function (_event, session) {
    update(session?.user || null);
  });
});