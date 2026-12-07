(() => {
  const version = "2.5.0";
  document.querySelectorAll("[data-app-version]").forEach(label => {
    label.textContent = `Version ${version}`;
  });
})();
