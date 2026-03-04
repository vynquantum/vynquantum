document.addEventListener('DOMContentLoaded', () => {
    const redirectBtn = document.getElementById('redirect-btn');

    redirectBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handleWeeklyRedirect();
    });
});

function handleWeeklyRedirect() {
    const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Example Redirect Logic
    const schedule = {
        0: "https://vynquantum.com/sunday-meditation",
        1: "https://vynquantum.com/monday-mindset",
        // Add other days here...
    };

    const targetUrl = schedule[today] || "https://portal.vynquantum.com";
    
    console.log("Redirecting to:", targetUrl);
    window.location.href = targetUrl;
}