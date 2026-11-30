
document.addEventListener("DOMContentLoaded", () => {

  const manifests = [
    "namespace.yaml",
    "deployment.yaml",
    "service.yaml"
  ];

  const tabs = document.querySelectorAll("[data-manifest]");
  const yamlViewer = document.getElementById("yaml");
  const filename = document.getElementById("filename");
  const editorLines = document.getElementById("editor-lines");
  const copyButton = document.getElementById("copy");

  let currentContent = "";

  // CARGAR MANIFIESTOS

  async function loadManifest(name) {
    if (!manifests.includes(name)) return;

    filename.textContent = name;
    yamlViewer.textContent = "Cargando manifiesto...";
    currentContent = "";

    tabs.forEach(tab => {
      tab.classList.toggle(
        "active",
        tab.dataset.manifest === name
      );
    });

    try {
      const response = await fetch(
        `/manifests/${name}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const content = await response.text();

      currentContent = content;
      yamlViewer.textContent = content;

      const lines = content.split("\n").length;
      editorLines.textContent = `${lines} líneas`;

    } catch (error) {
      yamlViewer.textContent =
        "No se pudo cargar el manifiesto.\n" +
        "Verifica que Nginx esté ejecutándose correctamente.";

      editorLines.textContent = "Error de carga";
      console.error(error);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      loadManifest(tab.dataset.manifest);
    });
  });

  // COPIAR YAML

  copyButton.addEventListener("click", async () => {
    if (!currentContent) return;

    try {
      await navigator.clipboard.writeText(currentContent);

      copyButton.textContent = "Copiado";
      setTimeout(() => {
        copyButton.textContent = "Copiar código";
      }, 1800);

    } catch {
      copyButton.textContent = "Error al copiar";
      setTimeout(() => {
        copyButton.textContent = "Copiar código";
      }, 1800);
    }
  });

  // COPIAR COMANDOS

  const commandButtons =
    document.querySelectorAll("[data-copy-command]");

  commandButtons.forEach(button => {
    button.addEventListener("click", async () => {
      const command = button.dataset.copyCommand;

      try {
        await navigator.clipboard.writeText(command);
        button.textContent = "Copiado";

        setTimeout(() => {
          button.textContent = "Copiar";
        }, 1800);

      } catch {
        button.textContent = "Error";
        setTimeout(() => {
          button.textContent = "Copiar";
        }, 1800);
      }
    });
  });

  // NAVEGACION

  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(item =>
        item.classList.remove("active")
      );

      link.classList.add("active");
    });
  });

  // ARCHIVO INICIAL

  loadManifest("namespace.yaml");

});
