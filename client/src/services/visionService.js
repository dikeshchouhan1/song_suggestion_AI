// Simulates an AI Vision API response
export const analyzeImage = async (imageFile) => {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing time

    // Randomly select a scenario to simulate different image inputs
    const scenarios = [
        {
            mood: "Energetic",
            scene: "Party / Club",
            objects: ["Neon Lights", "Drinks", "Crowd"],
            colorPalette: "Vibrant Purple & Blue",
            suggestedGenre: "Pop / EDN"
        },
        {
            mood: "Melancholic",
            scene: "Rainy Window",
            objects: ["Raindrops", "Glass", "City Lights"],
            colorPalette: "Grey & Blue",
            suggestedGenre: "Lo-Fi / Acoustic"
        },
        {
            mood: "Peaceful",
            scene: "Sunset Beach",
            objects: ["Ocean", "Sand", "Sun"],
            colorPalette: "Orange & Gold",
            suggestedGenre: "Chill / Tropical House"
        },
        {
            mood: "Adventurous",
            scene: "Mountain Road",
            objects: ["Car", "Trees", "Road"],
            colorPalette: "Green & Earth Tones",
            suggestedGenre: "Indie Rock / Folk"
        }
    ];

    const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    return randomScenario;
};

// Mock function to get songs based on genre/mood
export const getSongsForMood = (mood) => {
    const songDatabase = {
        "Energetic": [
            { id: 101, title: "Level Up", artist: "Ciara", cover: "https://placehold.co/100?text=LevelUp", reason: "High BPM and aggressive bass match the chaotic club energy." },
            { id: 102, title: "I Gotta Feeling", artist: "Black Eyed Peas", cover: "https://placehold.co/100?text=Feeling", reason: "Universally recognized party anthem that aligns with the neon aesthetic." },
            { id: 103, title: "Titanium", artist: "David Guetta", cover: "https://placehold.co/100?text=Titanium", reason: "Driving synth leads complement dynamic movement." },
            { id: 104, title: "Don't Start Now", artist: "Dua Lipa", cover: "https://placehold.co/100?text=Dua", reason: "Nu-disco grooves perfect for a modern dance floor." },
            { id: 105, title: "Can't Stop the Feeling!", artist: "Justin Timberlake", cover: "https://placehold.co/100?text=Justin", reason: "Infectious rhythm that forces you to move." },
            { id: 106, title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", cover: "https://placehold.co/100?text=Funk", reason: "Classic funk elements that bring immediate energy." },
            { id: 107, title: "Blinding Lights", artist: "The Weeknd", cover: "https://placehold.co/100?text=Weeknd", reason: "Fast-paced retro-synthwave perfect for night drives or runs." },
            { id: 108, title: "Dynamite", artist: "BTS", cover: "https://placehold.co/100?text=BTS", reason: "Explosive positivity and bright pop production." }
        ],
        "Melancholic": [
            { id: 201, title: "Someone Like You", artist: "Adele", cover: "https://placehold.co/100?text=Adele", reason: "Piano ballads resonate with the rainy visual cues." },
            { id: 202, title: "Drivers License", artist: "Olivia Rodrigo", cover: "https://placehold.co/100?text=Drivers", reason: "Lyrics about driving alone fit the isolated city lights vibe." },
            { id: 203, title: "The Night We Met", artist: "Lord Huron", cover: "https://placehold.co/100?text=Night", reason: "Haunting vocals that echo the theme of lost time." },
            { id: 204, title: "Liability", artist: "Lorde", cover: "https://placehold.co/100?text=Lorde", reason: "Minimalist production highlights solitary reflection." },
            { id: 205, title: "Skinny Love", artist: "Bon Iver", cover: "https://placehold.co/100?text=Skinny", reason: "Raw acoustic emotion that feels incredibly intimate." },
            { id: 206, title: "when the party's over", artist: "Billie Eilish", cover: "https://placehold.co/100?text=Billie", reason: "Quiet, almost whispering production for deep sadness." },
            { id: 207, title: "All I Want", artist: "Kodaline", cover: "https://placehold.co/100?text=Kodaline", reason: "Building crescendo that releases pent-up emotion." },
            { id: 208, title: "Exile", artist: "Taylor Swift ft. Bon Iver", cover: "https://placehold.co/100?text=Exile", reason: "Duet vocals illustrating a fractured relationship." }
        ],
        "Peaceful": [
            { id: 301, title: "Banana Pancakes", artist: "Jack Johnson", cover: "https://placehold.co/100?text=Banana", reason: "Acoustic guitar textures mimic the warmth of the sunset." },
            { id: 302, title: "Here Comes The Sun", artist: "The Beatles", cover: "https://placehold.co/100?text=Sun", reason: "Optimistic composition matches the golden hour lighting." },
            { id: 303, title: "Weightless", artist: "Marconi Union", cover: "https://placehold.co/100?text=Weightless", reason: "Scientifically designed specifically to lower heart rate." },
            { id: 304, title: "Holocene", artist: "Bon Iver", cover: "https://placehold.co/100?text=BonIver", reason: "Ethereal soundscapes that blend with open horizons." },
            { id: 305, title: "Put Your Records On", artist: "Corinne Bailey Rae", cover: "https://placehold.co/100?text=Records", reason: "Breezy melody that encourages relaxation." },
            { id: 306, title: "Sunrise", artist: "Norah Jones", cover: "https://placehold.co/100?text=Sunrise", reason: "Soft jazz notes perfect for a slow morning or evening." },
            { id: 307, title: "Space Song", artist: "Beach House", cover: "https://placehold.co/100?text=Space", reason: "Dream pop that feels like floating in calm water." },
            { id: 308, title: "Bloom", artist: "The Paper Kites", cover: "https://placehold.co/100?text=Bloom", reason: "Gentle fingerstyle guitar for a grounded feeling." }
        ],
        "Adventurous": [
            { id: 401, title: "Born to Run", artist: "Bruce Springsteen", cover: "https://placehold.co/100?text=Run", reason: "Driving rhythm mimics the turning wheels on a road trip." },
            { id: 402, title: "Riptide", artist: "Vance Joy", cover: "https://placehold.co/100?text=Riptide", reason: "Upbeat indie-folk that feels like summer freedom." },
            { id: 403, title: "Ophelia", artist: "The Lumineers", cover: "https://placehold.co/100?text=Ophelia", reason: "Stomping percussion fits a journey into the unknown." },
            { id: 404, title: "Adventure of a Lifetime", artist: "Coldplay", cover: "https://placehold.co/100?text=Coldplay", reason: "Psychedelic pop touches that suggest discovery." },
            { id: 405, title: "Home", artist: "Edward Sharpe", cover: "https://placehold.co/100?text=Home", reason: "Communal, shouting chorus perfect for group travels." },
            { id: 406, title: "Renegades", artist: "X Ambassadors", cover: "https://placehold.co/100?text=Renegades", reason: "Anthem for those who go off the beaten path." },
            { id: 407, title: "Dog Days Are Over", artist: "Florence + The Machine", cover: "https://placehold.co/100?text=Florence", reason: "Explosive harp and drums for running free." },
            { id: 408, title: "Life is a Highway", artist: "Rascal Flatts", cover: "https://placehold.co/100?text=Highway", reason: "The ultimate road trip classic." }
        ]
    };

    return songDatabase[mood] || [];
};
