const statusBadge = document.querySelector("#status-badge");
const responseOutput = document.querySelector("#response-output");
const buttons = document.querySelectorAll("button[data-path]");

async function callRoute(method, routePath) {
  statusBadge.textContent = "Loading...";
  responseOutput.textContent = `Sending ${method} ${routePath}...`;

  try {
    const response = await fetch(`.${routePath}`, { method });
    const contentType = response.headers.get("content-type") || "";
    const rawText = await response.text();

    let formattedBody = rawText;
    if (contentType.includes("application/json") && rawText.trim() !== "") {
      try {
        formattedBody = JSON.stringify(JSON.parse(rawText), null, 2);
      } catch {
        formattedBody = rawText;
      }
    }

    statusBadge.textContent = `HTTP ${response.status} ${response.statusText}`;
    responseOutput.textContent = [
      `Request: ${method} .${routePath}`,
      `Status: ${response.status} ${response.statusText}`,
      `Content-Type: ${contentType || "unknown"}`,
      "",
      formattedBody || "(empty body)"
    ].join("\n");
  } catch (err) {
    statusBadge.textContent = "Network Error";
    responseOutput.textContent = `Request failed: ${err.message}`;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const method = button.dataset.method;
    const routePath = button.dataset.path;
    callRoute(method, routePath);
  });
}