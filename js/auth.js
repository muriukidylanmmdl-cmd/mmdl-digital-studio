document.addEventListener("DOMContentLoaded", function () {
  const client = window.mmdlSupabase;
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginMessage = document.getElementById("loginMessage");
  const registerMessage = document.getElementById("registerMessage");
  const signedInPanel = document.getElementById("signedInPanel");

  function show(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    el.classList.toggle("success", type === "success");
    el.classList.toggle("error", type === "error");
  }

  function setBusy(form, busy, label) {
    const button = form && form.querySelector('button[type="submit"]');
    if (!button) return;
    if (busy) {
      button.dataset.originalText = button.textContent;
      button.disabled = true;
      button.textContent = label;
    } else {
      button.disabled = false;
      button.textContent = button.dataset.originalText || "Submit";
    }
  }

  if (!client) {
    show(loginMessage, "The account service could not load. Refresh the page and try again.", "error");
    show(registerMessage, "The account service could not load. Refresh the page and try again.", "error");
    return;
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("verified") === "1") {
    show(loginMessage, "Your email link was opened. You can sign in now.", "success");
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      show(loginMessage, "", "");
      setBusy(loginForm, true, "Signing in...");
      try {
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const result = await client.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        if (!result.data || !result.data.session) {
          show(loginMessage, "Sign-in did not create a session. Please try again.", "error");
          return;
        }
        show(loginMessage, "You are signed in successfully.", "success");
        if (signedInPanel) {
          signedInPanel.hidden = false;
          signedInPanel.textContent = "Signed in as " + (result.data.user.email || "your account") + ". ";
          const out = document.createElement("button");
          out.className = "btn secondary";
          out.type = "button";
          out.textContent = "Sign out";
          out.addEventListener("click", async function () {
            const signedOut = await client.auth.signOut();
            if (signedOut.error) {
              show(loginMessage, signedOut.error.message, "error");
              return;
            }
            window.location.reload();
          });
          signedInPanel.appendChild(out);
        }
      } catch (error) {
        show(loginMessage, error.message || "Sign-in failed. Check your email and password.", "error");
      } finally {
        setBusy(loginForm, false);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      show(registerMessage, "", "");
      const name = document.getElementById("registerName").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const password = document.getElementById("registerPassword").value;
      const confirm = document.getElementById("registerConfirm").value;

      if (!name) {
        show(registerMessage, "Please enter your name.", "error");
        return;
      }
      if (password.length < 8) {
        show(registerMessage, "Please use a password with at least 8 characters.", "error");
        return;
      }
      if (password !== confirm) {
        show(registerMessage, "The passwords do not match.", "error");
        return;
      }

      setBusy(registerForm, true, "Creating account...");
      try {
        const result = await client.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } }
        });
        if (result.error) throw result.error;

        if (result.data && result.data.user) {
          if (result.data.session) {
            show(registerMessage, "Your account has been created and saved. You are now signed in. You can use the Login page next time.", "success");
          } else {
            show(registerMessage, "Your account request was accepted, but no sign-in session was created. Please try the Login page. If it fails, contact support.", "error");
          }
        } else {
          show(registerMessage, "No account was returned by the authentication service. Please try again.", "error");
        }
      } catch (error) {
        show(registerMessage, error.message || "Account creation failed. Please try again.", "error");
      } finally {
        setBusy(registerForm, false);
      }
    });
  }

  client.auth.getSession().then(function (result) {
    if (result.error) return;
    if (signedInPanel && result.data.session) {
      signedInPanel.hidden = false;
      signedInPanel.textContent = "You are already signed in as " + (result.data.session.user.email || "your account") + ".";
    }
  });
});