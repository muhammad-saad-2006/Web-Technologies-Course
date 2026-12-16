const checkApiButton = document.getElementById("check-api-button");
const apiStatus = document.getElementById("api-status");

if (checkApiButton && apiStatus) {
  checkApiButton.addEventListener("click", async () => {
    checkApiButton.disabled = true;
    apiStatus.textContent = "Checking the API...";

    try {
      const response = await fetch("/api/health");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "The API request failed.");
      }

      apiStatus.textContent = `Success: ${result.message}`;
    } catch (error) {
      apiStatus.textContent = `Could not contact the API: ${error.message}`;
    } finally {
      checkApiButton.disabled = false;
    }
  });
}
