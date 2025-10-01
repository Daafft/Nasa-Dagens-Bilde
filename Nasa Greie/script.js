async function fetchNasaApod() {
    // The API URL now points directly to the NASA API using the DEMO_KEY
    const apiUrl = 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY';

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        const apodImage = document.getElementById('apod-image');
        const apodTitle = document.getElementById('apod-title');
        const apodExplanation = document.getElementById('apod-explanation');

        // Update the HTML content with the data from the API
        if (data.media_type === 'image') {
            apodImage.src = data.url;
            apodImage.alt = data.title;
        } else {
            apodImage.style.display = 'none';
            apodTitle.textContent = 'Sorry, the media of the day is a video.';
            apodExplanation.textContent = 'Please check the NASA APOD website directly for today\'s video.';
        }
        apodTitle.textContent = data.title;
        apodExplanation.textContent = data.explanation;

    } catch (error) {
        console.error('Error fetching data:', error);
        const container = document.querySelector('.container');
        container.innerHTML = '<h2>Something went wrong. Please check your internet connection.</h2>';
    }
}

fetchNasaApod();