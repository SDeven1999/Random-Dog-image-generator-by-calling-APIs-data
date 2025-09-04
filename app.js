const URL = "https://dog.ceo/api/breeds/image/random";
const btn = document.getElementById("dogBtn");
const imgContainer = document.getElementById("imageContainer");

const getDogImage = async () => {
  try {
    console.log("Fetching Dog Image...");
    let response = await fetch(URL);
    console.log(response.status);

    if (!response.ok) {
      throw new Error("Failed to fetch image");
    }

    let data = await response.json();
    console.log(data);

    // Display image
    imgContainer.innerHTML = `<img src="${data.message}" alt="Dog Image">`;
  } catch (error) {
    console.error("Error:", error);
    imgContainer.innerHTML = `<p style="color:red;">Failed to load dog image. Try again!</p>`;
  }
};

// Show a random dog image on page load
window.addEventListener("DOMContentLoaded", getDogImage);

// Change dog image on button click
btn.addEventListener("click", getDogImage);
