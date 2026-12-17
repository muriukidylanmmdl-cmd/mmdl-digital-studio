document.addEventListener("DOMContentLoaded", function () {
  const client = window.mmdlSupabase;
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginMessage = document.getElementById("loginMessage");
  const registerMessage = document.getElementById("registerMessage");

  function show(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    el.classList.toggle("success", type === "success");
    el.classList.toggle("error", type === "error");
  }
  function busy(form, state, label) {
    const button = form?.querySelector('button[type="submit"]');
    if (!button) return;
    if (state) {
      button.dataset.oldText = button.textContent;
      button.disabled = true;
      button.textContent = label;
    } else {
      button.disabled = false;
      button.textContent = button.dataset.oldText || "Submit";
    }
  }
  if (!client) {
    show(loginMessage, "Account service unavailable. Please refresh and try again.", "error");
    show(registerMessage, "Account service unavailable. Please refresh and try again.", "error");
    return;
  }

  client.auth.getSession().then(({data}) => {
    if (data?.session && (loginForm || registerForm)) window.location.replace("index.html");
  });

  if (loginForm) loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    busy(loginForm, true, "Signing in...");
    try {
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const {data, error} = await client.auth.signInWithPassword({email, password});
      if (error) throw error;
      if (!data?.session) throw new Error("Sign-in did not create a session. Please try again.");
      show(loginMessage, "Signed in. Taking you to MMDL...", "success");
      window.location.replace("index.html");
    } catch (error) {
      show(loginMessage, error.message || "Sign-in failed. Check your details.", "error");
      busy(loginForm, false);
    }
  });

  if (registerForm) registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const fullName = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("registerConfirm").value;
    if (!fullName) return show(registerMessage, "Please enter your name.", "error");
    if (password.length < 8) return show(registerMessage, "Use a password with at least 8 characters.", "error");
    if (password !== confirm) return show(registerMessage, "The passwords do not match.", "error");
    busy(registerForm, true, "Creating account...");
    try {
      const {data, error} = await client.auth.signUp({email, password, options:{data:{full_name:fullName}}});
      if (error) throw error;
      if (!data?.user || !data?.session) throw new Error("Your account was not signed in. Please try the login page.");
      show(registerMessage, "Account created. Taking you to MMDL...", "success");
      window.location.replace("index.html");
    } catch (error) {
      show(registerMessage, error.message || "Account creation failed.", "error");
      busy(registerForm, false);
    }
  });
});