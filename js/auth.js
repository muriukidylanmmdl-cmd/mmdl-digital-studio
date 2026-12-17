document.addEventListener("DOMContentLoaded", function () {
  const client = window.mmdlSupabase;
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginMessage = document.getElementById("loginMessage");
  const registerMessage = document.getElementById("registerMessage");
  const signedInPanel = document.getElementById("signedInPanel");
  function show(el, message) { if (!el) return; el.textContent = message; el.classList.add("show"); }
  if (!client) {
    show(loginMessage, "Authentication could not load. Please refresh the page and try again.");
    show(registerMessage, "Authentication could not load. Please refresh the page and try again.");
    return;
  }
  if (new URLSearchParams(location.search).get("verified") === "1") show(loginMessage, "Your email confirmation link was opened. You can now sign in.");
  if (new URLSearchParams(location.search).get("reset") === "1") show(loginMessage, "If you requested a password reset, follow the instructions in your email.");
  if (loginForm) loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = loginForm.querySelector("button[type=submit]"); button.disabled = true; button.textContent = "Signing in…";
    const { data, error } = await client.auth.signInWithPassword({ email: document.getElementById("loginEmail").value.trim(), password: document.getElementById("loginPassword").value });
    button.disabled = false; button.textContent = "Sign in";
    if (error) { show(loginMessage, error.message); return; }
    show(loginMessage, "You are signed in successfully.");
    if (signedInPanel) { signedInPanel.hidden = false; signedInPanel.textContent = "Signed in as " + (data.user.email || "your account") + ". "; const out = document.createElement("button"); out.className = "btn secondary"; out.type = "button"; out.textContent = "Sign out"; out.addEventListener("click", async function () { await client.auth.signOut(); location.reload(); }); signedInPanel.appendChild(out); }
  });
  if (registerForm) registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("registerConfirm").value;
    if (password.length < 8) { show(registerMessage, "Please use a password with at least 8 characters."); return; }
    if (password !== confirm) { show(registerMessage, "The passwords do not match."); return; }
    const button = registerForm.querySelector("button[type=submit]"); button.disabled = true; button.textContent = "Creating account…";
    const redirect = new URL("login.html", location.href).href;
    const { data, error } = await client.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: redirect } });
    button.disabled = false; button.textContent = "Create account";
    if (error) { show(registerMessage, error.message); return; }
    if (data.session) { show(registerMessage, "Your account has been created and you are signed in. You can now sign in from the login page."); }
    else { show(registerMessage, "Account created. Check your email and open the confirmation link before signing in."); registerForm.reset(); }
  });
  client.auth.getSession().then(({ data }) => {
    if (signedInPanel && data.session) { signedInPanel.hidden = false; signedInPanel.textContent = "You are already signed in as " + (data.session.user.email || "your account") + "."; }
  });
});
