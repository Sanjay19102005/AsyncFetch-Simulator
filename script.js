// Function that simulates fetching data with 2-second delay
function fetchData() {
    return new Promise((resolve, reject) => {

        // Simulating network delay using setTimeout()
        setTimeout(() => {

            // Simulating success 90% of the time
            let success = true;

            if (success) {
                resolve("Data fetched successfully");
            } else {
                reject("Error: Failed to fetch data");
            }

        }, 2000); // 2 seconds
    });
}

// Async function to handle fetch process
async function startFetching() {

    const msg = document.getElementById("message");
    msg.innerHTML = "Fetching data... Please wait.";

    try {
        // Awaiting the simulated data fetch
        const result = await fetchData();

        // Display success message
        msg.innerHTML = result;
        msg.style.color = "green";
    } 
    catch (error) {
        // Handling potential errors
        msg.innerHTML = error;
        msg.style.color = "red";
    }
}
