
const button = document.getElementById("loadUsers");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
    try {
        const url = "http://localhost:8000/backend/api/users.php";

        const response = await fetch(url);

        const raw = await response.text();

        console.log("URL:", url);
        console.log("HTTP STATUS:", response.status);
        console.log("CONTENT TYPE:", response.headers.get("content-type"));
        console.log("SERVER RESPONSE:", raw);

        result.textContent = raw;

    } catch (error) {
        console.error(error);
        result.textContent = error.message;
    }
});
