export const fetchTrendingSongs = async () => {
    try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/songs`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn("API fetch failed, falling back to mock data:", error);

        // Fallback mock data
        return [
            {
                id: 1,
                title: "Espresso",
                artist: "Sabrina Carpenter",
                albumArt: "https://upload.wikimedia.org/wikipedia/en/7/71/Sabrina_Carpenter_-_Espresso.png",
                stats: { streams: "12.5M", growth: "+15%" }
            },
            {
                id: 2,
                title: "Million Dollar Baby",
                artist: "Tommy Richman",
                albumArt: "https://upload.wikimedia.org/wikipedia/en/5/5e/Tommy_Richman_-_Million_Dollar_Baby.png",
                stats: { streams: "8.2M", growth: "+42%" }
            },
            {
                id: 3,
                title: "Not Like Us",
                artist: "Kendrick Lamar",
                albumArt: "https://upload.wikimedia.org/wikipedia/en/3/33/Kendrick_Lamar_-_Not_Like_Us.png",
                stats: { streams: "25M", growth: "+10%" }
            },
            {
                id: 4,
                title: "I Had Some Help",
                artist: "Post Malone ft. Morgan Wallen",
                albumArt: "https://upload.wikimedia.org/wikipedia/en/d/df/Post_Malone_featuring_Morgan_Wallen_-_I_Had_Some_Help.png",
                stats: { streams: "18M", growth: "+5%" }
            }
        ];
    }
};
