// Base URL of the API
const rootPath = "https://mysite.itvarsity.org/api/ContactBook/";

// Check API key from localStorage and redirect if missing
const apiKey = checkApiKey();

function checkApiKey() {
    const key = localStorage.getItem("apiKey");
    if (!key) {
        window.open("enter-api-key.html", "_self");
    }
    return key;
}

// Helper function to fetch from the API with API key
async function fetchWithApiKey(endpoint) {
    try {
        const response = await fetch(rootPath + endpoint + "?apiKey=" + apiKey);
        // Always parse as JSON for your contact API
        return await response.json();
    } catch (err) {
        console.error("Failed to fetch from API:", err);
        return null;
    }
}
