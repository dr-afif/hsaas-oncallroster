const account = document.querySelector(".account");

if (account) {
  const accountToggle = account.querySelector("summary");
  const closeButton = account.querySelector(".account-close");
  const logout = account.querySelector(".account-logout");
  const status = account.querySelector(".account-status");

  function closeAccount() {
    account.open = false;
    accountToggle.focus();
  }

  closeButton.addEventListener("click", closeAccount);

  document.addEventListener("click", event => {
    if (account.open && !account.contains(event.target)) account.open = false;
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && account.open) closeAccount();
  });

  logout.addEventListener("click", async () => {
    logout.disabled = true;
    status.textContent = "Signing out…";
    try {
      await window.Auth.logout();
    } catch (error) {
      console.error("Sign-out failed:", error);
      status.textContent = "Could not sign out. Please try again.";
      logout.disabled = false;
    }
  });
}
