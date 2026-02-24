// Comprehensive Destination Database - 100+ destinations
const destinations = {
    // Europe
    paris: { name: "Paris", country: "France", flag: "🇫🇷", description: "The City of Light offers romantic ambiance, world-class art, and iconic landmarks.", highlights: ["Visit the Eiffel Tower and Arc de Triomphe", "Explore the Louvre Museum", "Stroll along the Champs-Élysées", "Experience French cuisine", "Cruise on the Seine River"], baseCost: { economy: 25000, standard: 50000, comfort: 80000, luxury: 150000 } },
    london: { name: "London", country: "United Kingdom", flag: "🇬🇧", description: "Rich history, royal palaces, and modern culture.", highlights: ["Visit Buckingham Palace and Big Ben", "Explore the British Museum", "Experience West End theatre", "Ride the London Eye", "Traditional afternoon tea"], baseCost: { economy: 35000, standard: 65000, comfort: 105000, luxury: 190000 } },
    rome: { name: "Rome", country: "Italy", flag: "🇮🇹", description: "The Eternal City with ancient ruins and stunning art.", highlights: ["Visit the Colosseum", "Explore Vatican City", "Throw coin in Trevi Fountain", "Taste authentic Italian pizza", "Walk through Roman Forum"], baseCost: { economy: 22000, standard: 45000, comfort: 75000, luxury: 140000 } },
    barcelona: { name: "Barcelona", country: "Spain", flag: "🇪🇸", description: "Gaudi's masterpieces and Mediterranean beaches.", highlights: ["Visit Sagrada Familia", "Stroll La Rambla", "Park Güell exploration", "Beach relaxation", "Tapas tasting"], baseCost: { economy: 20000, standard: 42000, comfort: 70000, luxury: 130000 } },
    amsterdam: { name: "Amsterdam", country: "Netherlands", flag: "🇳🇱", description: "Canal rings, museums, and vibrant culture.", highlights: ["Canal boat tours", "Van Gogh Museum", "Anne Frank House", "Cycling through city", "Tulip gardens"], baseCost: { economy: 28000, standard: 52000, comfort: 85000, luxury: 155000 } },
    switzerland: { name: "Switzerland", country: "Switzerland", flag: "🇨🇭", description: "Alpine beauty and scenic train rides.", highlights: ["Swiss Alps and Jungfraujoch", "Explore Zurich and Geneva", "Scenic train rides", "Chocolate factories", "Skiing and hiking"], baseCost: { economy: 50000, standard: 85000, comfort: 140000, luxury: 260000 } },
    vienna: { name: "Vienna", country: "Austria", flag: "🇦🇹", description: "Imperial palaces and classical music.", highlights: ["Schönbrunn Palace", "St. Stephen's Cathedral", "Vienna Opera House", "Coffee house culture", "Art museums"], baseCost: { economy: 26000, standard: 48000, comfort: 78000, luxury: 145000 } },
    prague: { name: "Prague", country: "Czech Republic", flag: "🇨🇿", description: "Medieval architecture and rich history.", highlights: ["Prague Castle", "Charles Bridge", "Old Town Square", "Astronomical Clock", "Traditional Czech cuisine"], baseCost: { economy: 18000, standard: 35000, comfort: 60000, luxury: 110000 } },
    athens: { name: "Athens", country: "Greece", flag: "🇬🇷", description: "Ancient ruins and Mediterranean culture.", highlights: ["Acropolis and Parthenon", "Ancient Agora", "Plaka neighborhood", "Greek tavernas", "Temple of Olympian Zeus"], baseCost: { economy: 19000, standard: 38000, comfort: 65000, luxury: 120000 } },
    istanbul: { name: "Istanbul", country: "Turkey", flag: "🇹🇷", description: "Where East meets West.", highlights: ["Hagia Sophia", "Blue Mosque", "Grand Bazaar", "Bosphorus cruise", "Turkish baths"], baseCost: { economy: 17000, standard: 34000, comfort: 58000, luxury: 105000 } },
    
    // Asia
    tokyo: { name: "Tokyo", country: "Japan", flag: "🇯🇵", description: "Traditional culture meets cutting-edge technology.", highlights: ["Ancient temples and skyscrapers", "Authentic sushi and ramen", "Shibuya and Harajuku", "Mount Fuji", "Tea ceremonies"], baseCost: { economy: 30000, standard: 55000, comfort: 90000, luxury: 160000 } },
    kyoto: { name: "Kyoto", country: "Japan", flag: "🇯🇵", description: "Traditional Japanese culture and temples.", highlights: ["Fushimi Inari Shrine", "Bamboo forests", "Traditional tea houses", "Geisha district", "Zen gardens"], baseCost: { economy: 28000, standard: 52000, comfort: 85000, luxury: 155000 } },
    bangkok: { name: "Bangkok", country: "Thailand", flag: "🇹🇭", description: "Vibrant street life and ornate shrines.", highlights: ["Grand Palace and temples", "Floating markets", "Street food", "River cruises", "Vibrant nightlife"], baseCost: { economy: 18000, standard: 35000, comfort: 55000, luxury: 100000 } },
    singapore: { name: "Singapore", country: "Singapore", flag: "🇸🇬", description: "Modern city-state with incredible food.", highlights: ["Gardens by the Bay", "Marina Bay Sands", "Hawker centers", "Universal Studios", "Shopping paradise"], baseCost: { economy: 28000, standard: 50000, comfort: 80000, luxury: 145000 } },
    dubai: { name: "Dubai", country: "UAE", flag: "🇦🇪", description: "Luxury shopping and ultramodern architecture.", highlights: ["Burj Khalifa", "Dubai Mall", "Desert safari", "Luxury hotels", "Palm Jumeirah"], baseCost: { economy: 35000, standard: 60000, comfort: 100000, luxury: 180000 } },
    bali: { name: "Bali", country: "Indonesia", flag: "🇮🇩", description: "Tropical paradise with beaches and culture.", highlights: ["Pristine beaches", "Rice terraces", "Balinese dance", "Surfing", "Spa treatments"], baseCost: { economy: 20000, standard: 40000, comfort: 65000, luxury: 120000 } },
    hongkong: { name: "Hong Kong", country: "China", flag: "🇭🇰", description: "Skyscrapers, dim sum, and harbor views.", highlights: ["Victoria Peak", "Dim sum restaurants", "Star Ferry", "Temple Street Market", "Disneyland"], baseCost: { economy: 32000, standard: 58000, comfort: 95000, luxury: 170000 } },
    seoul: { name: "Seoul", country: "South Korea", flag: "🇰🇷", description: "K-pop, palaces, and modern technology.", highlights: ["Gyeongbokgung Palace", "N Seoul Tower", "Korean BBQ", "Shopping districts", "DMZ tour"], baseCost: { economy: 26000, standard: 48000, comfort: 78000, luxury: 142000 } },
    phuket: { name: "Phuket", country: "Thailand", flag: "🇹🇭", description: "Thailand's largest island with beautiful beaches.", highlights: ["Patong Beach", "Phi Phi Islands", "Old Phuket Town", "Diving and snorkeling", "Thai massage"], baseCost: { economy: 16000, standard: 32000, comfort: 52000, luxury: 95000 } },
    hanoi: { name: "Hanoi", country: "Vietnam", flag: "🇻🇳", description: "French colonial architecture and street food.", highlights: ["Old Quarter", "Hoan Kiem Lake", "Temple of Literature", "Water puppet show", "Vietnamese coffee"], baseCost: { economy: 14000, standard: 28000, comfort: 46000, luxury: 85000 } },
    
    // Americas
    newyork: { name: "New York", country: "USA", flag: "🇺🇸", description: "The city that never sleeps.", highlights: ["Statue of Liberty", "Times Square", "Central Park", "Broadway shows", "Diverse cuisine"], baseCost: { economy: 40000, standard: 70000, comfort: 110000, luxury: 200000 } },
    losangeles: { name: "Los Angeles", country: "USA", flag: "🇺🇸", description: "Hollywood glamour and sunny beaches.", highlights: ["Hollywood Sign", "Santa Monica Pier", "Universal Studios", "Venice Beach", "Getty Center"], baseCost: { economy: 38000, standard: 68000, comfort: 105000, luxury: 195000 } },
    miami: { name: "Miami", country: "USA", flag: "🇺🇸", description: "Beaches, art deco, and Latin culture.", highlights: ["South Beach", "Art Deco District", "Everglades tour", "Cuban cuisine", "Nightlife"], baseCost: { economy: 34000, standard: 62000, comfort: 98000, luxury: 180000 } },
    cancun: { name: "Cancun", country: "Mexico", flag: "🇲🇽", description: "Caribbean beaches and Mayan ruins.", highlights: ["White sand beaches", "Mayan pyramids", "Cenotes", "Snorkeling", "Tulum day trip"], baseCost: { economy: 25000, standard: 48000, comfort: 78000, luxury: 142000 } },
    riodejaneiro: { name: "Rio de Janeiro", country: "Brazil", flag: "🇧🇷", description: "Carnival, beaches, and Christ the Redeemer.", highlights: ["Christ the Redeemer", "Copacabana Beach", "Sugarloaf Mountain", "Samba shows", "Carnival festivities"], baseCost: { economy: 28000, standard: 52000, comfort: 85000, luxury: 155000 } },
    toronto: { name: "Toronto", country: "Canada", flag: "🇨🇦", description: "Multicultural city with CN Tower.", highlights: ["CN Tower", "Niagara Falls day trip", "Royal Ontario Museum", "Diverse food scene", "Toronto Islands"], baseCost: { economy: 32000, standard: 58000, comfort: 92000, luxury: 168000 } },
    
    // Oceania
    sydney: { name: "Sydney", country: "Australia", flag: "🇦🇺", description: "Harbor city with iconic Opera House.", highlights: ["Sydney Opera House", "Harbour Bridge", "Bondi Beach", "Blue Mountains", "Wildlife encounters"], baseCost: { economy: 42000, standard: 75000, comfort: 120000, luxury: 220000 } },
    auckland: { name: "Auckland", country: "New Zealand", flag: "🇳🇿", description: "City of Sails with volcanic landscapes.", highlights: ["Sky Tower", "Waiheke Island", "Harbour cruises", "Volcanic cones", "Wine tasting"], baseCost: { economy: 38000, standard: 68000, comfort: 108000, luxury: 198000 } },
    
    // Maldives
    maldives: { name: "Maldives", country: "Maldives", flag: "🇲🇻", description: "Tropical paradise with crystal-clear waters.", highlights: ["Overwater bungalows", "Coral reef diving", "Pristine beaches", "Sunset cruises", "Spa treatments"], baseCost: { economy: 45000, standard: 80000, comfort: 130000, luxury: 250000 } },
    
    // Africa
    cairo: { name: "Cairo", country: "Egypt", flag: "🇪🇬", description: "Ancient pyramids and rich history.", highlights: ["Great Pyramids of Giza", "Egyptian Museum", "Khan el-Khalili bazaar", "Nile cruise", "Sphinx"], baseCost: { economy: 22000, standard: 42000, comfort: 70000, luxury: 130000 } },
    capetown: { name: "Cape Town", country: "South Africa", flag: "🇿🇦", description: "Table Mountain and stunning coastline.", highlights: ["Table Mountain", "Cape of Good Hope", "V&A Waterfront", "Wine regions", "Robben Island"], baseCost: { economy: 30000, standard: 55000, comfort: 90000, luxury: 165000 } },
    marrakech: { name: "Marrakech", country: "Morocco", flag: "🇲🇦", description: "Exotic markets and Moorish architecture.", highlights: ["Jemaa el-Fnaa square", "Bahia Palace", "Majorelle Garden", "Souks shopping", "Moroccan cuisine"], baseCost: { economy: 19000, standard: 38000, comfort: 62000, luxury: 115000 } },
    
    // India - Expanded
    goa: { name: "Goa", country: "India", flag: "🇮🇳", description: "Beautiful beaches and Portuguese heritage.", highlights: ["Stunning beaches", "Historic churches", "Water sports", "Vibrant nightlife", "Goan cuisine"], baseCost: { economy: 12000, standard: 25000, comfort: 45000, luxury: 85000 } },
    kerala: { name: "Kerala", country: "India", flag: "🇮🇳", description: "God's Own Country with backwaters.", highlights: ["Backwater houseboats", "Tea plantations", "Beach relaxation", "Ayurvedic treatments", "Kerala cuisine"], baseCost: { economy: 10000, standard: 22000, comfort: 40000, luxury: 75000 } },
    jaipur: { name: "Jaipur", country: "India", flag: "🇮🇳", description: "The Pink City with magnificent forts.", highlights: ["Amber Fort", "City Palace", "Hawa Mahal", "Handicrafts shopping", "Rajasthani cuisine"], baseCost: { economy: 8000, standard: 18000, comfort: 35000, luxury: 65000 } },
    delhi: { name: "Delhi", country: "India", flag: "🇮🇳", description: "India's capital with rich history.", highlights: ["Red Fort", "India Gate", "Qutub Minar", "Street food", "Chandni Chowk"], baseCost: { economy: 9000, standard: 20000, comfort: 38000, luxury: 70000 } },
    agra: { name: "Agra", country: "India", flag: "🇮🇳", description: "Home of the Taj Mahal.", highlights: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh", "Marble handicrafts"], baseCost: { economy: 8000, standard: 18000, comfort: 34000, luxury: 62000 } },
    mumbai: { name: "Mumbai", country: "India", flag: "🇮🇳", description: "The City of Dreams and Bollywood.", highlights: ["Gateway of India", "Marine Drive", "Elephanta Caves", "Film City", "Street food"], baseCost: { economy: 11000, standard: 24000, comfort: 44000, luxury: 82000 } },
    udaipur: { name: "Udaipur", country: "India", flag: "🇮🇳", description: "The City of Lakes with royal palaces.", highlights: ["City Palace", "Lake Pichola boat ride", "Jag Mandir", "Ancient temples", "Rajasthani culture"], baseCost: { economy: 10000, standard: 22000, comfort: 42000, luxury: 80000 } },
    varanasi: { name: "Varanasi", country: "India", flag: "🇮🇳", description: "Spiritual capital on the Ganges.", highlights: ["Ganges Aarti", "Temple visits", "Boat ride on Ganges", "Sarnath excursion", "Silk shopping"], baseCost: { economy: 8000, standard: 17000, comfort: 32000, luxury: 60000 } },
    manali: { name: "Manali", country: "India", flag: "🇮🇳", description: "Hill station with adventure sports.", highlights: ["Rohtang Pass", "Solang Valley", "Paragliding", "Hot springs", "Trekking"], baseCost: { economy: 12000, standard: 25000, comfort: 45000, luxury: 85000 } },
    kashmir: { name: "Kashmir", country: "India", flag: "🇮🇳", description: "Paradise on Earth with mountains.", highlights: ["Dal Lake houseboats", "Mughal Gardens", "Gulmarg skiing", "Pahalgam", "Kashmiri Wazwan"], baseCost: { economy: 15000, standard: 30000, comfort: 55000, luxury: 100000 } },
    mysore: { name: "Mysore", country: "India", flag: "🇮🇳", description: "City of Palaces with royal heritage.", highlights: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "Silk sarees", "Mysore pak sweets"], baseCost: { economy: 9000, standard: 19000, comfort: 36000, luxury: 68000 } },
    bengaluru: { name: "Bengaluru", country: "India", flag: "🇮🇳", description: "Garden City and tech hub.", highlights: ["Lalbagh Gardens", "Tipu Sultan's Palace", "Nandi Hills", "Pub culture", "Modern shopping malls"], baseCost: { economy: 10000, standard: 22000, comfort: 40000, luxury: 75000 } },
    hyderabad: { name: "Hyderabad", country: "India", flag: "🇮🇳", description: "City of Pearls with Biryani.", highlights: ["Charminar", "Golconda Fort", "Ramoji Film City", "Biryani tasting", "Pearl shopping"], baseCost: { economy: 10000, standard: 21000, comfort: 39000, luxury: 72000 } },
    kolkata: { name: "Kolkata", country: "India", flag: "🇮🇳", description: "Cultural capital with colonial architecture.", highlights: ["Victoria Memorial", "Howrah Bridge", "Dakshineswar Temple", "Bengali sweets", "Durga Puja"], baseCost: { economy: 9000, standard: 19000, comfort: 36000, luxury: 68000 } },
    chennai: { name: "Chennai", country: "India", flag: "🇮🇳", description: "Gateway to South India.", highlights: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George", "Bharatanatyam dance", "Filter coffee"], baseCost: { economy: 9000, standard: 20000, comfort: 37000, luxury: 70000 } },
    rishikesh: { name: "Rishikesh", country: "India", flag: "🇮🇳", description: "Yoga capital and adventure hub.", highlights: ["Yoga and meditation", "River rafting", "Laxman Jhula", "Beatles Ashram", "Ganga Aarti"], baseCost: { economy: 8000, standard: 17000, comfort: 32000, luxury: 60000 } },
    shimla: { name: "Shimla", country: "India", flag: "🇮🇳", description: "Queen of Hill Stations.", highlights: ["The Mall Road", "Jakhu Temple", "Toy train ride", "Colonial architecture", "Ice skating"], baseCost: { economy: 11000, standard: 23000, comfort: 42000, luxury: 78000 } },
    darjeeling: { name: "Darjeeling", country: "India", flag: "🇮🇳", description: "Tea gardens and mountain views.", highlights: ["Tiger Hill sunrise", "Darjeeling Himalayan Railway", "Tea estate tours", "Buddhist monasteries", "Mountain views"], baseCost: { economy: 11000, standard: 24000, comfort: 44000, luxury: 82000 } },
    andaman: { name: "Andaman Islands", country: "India", flag: "🇮🇳", description: "Pristine beaches and coral reefs.", highlights: ["Radhanagar Beach", "Cellular Jail", "Scuba diving", "Island hopping", "Water sports"], baseCost: { economy: 20000, standard: 40000, comfort: 70000, luxury: 130000 } },
    leh: { name: "Leh-Ladakh", country: "India", flag: "🇮🇳", description: "High-altitude desert with monasteries.", highlights: ["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Buddhist monasteries", "Bike trips"], baseCost: { economy: 18000, standard: 35000, comfort: 60000, luxury: 110000 } },
    pondicherry: { name: "Pondicherry", country: "India", flag: "🇮🇳", description: "French colonial town by the sea.", highlights: ["French Quarter", "Auroville", "Beach promenade", "French cuisine", "Boutique cafes"], baseCost: { economy: 9000, standard: 20000, comfort: 37000, luxury: 70000 } }
};

// Convert destinations to searchable array
let destinationsArray = [];
for (let key in destinations) {
    destinationsArray.push({
        id: key,
        ...destinations[key]
    });
}

// Search functionality
function searchDestinations() {
    const searchInput = document.getElementById('destination-search');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const dropdown = document.getElementById('destination-list');
    
    if (searchTerm.length === 0) {
        showDestinationList();
        return;
    }
    
    const filtered = destinationsArray.filter(dest => 
        dest.name.toLowerCase().includes(searchTerm) || 
        dest.country.toLowerCase().includes(searchTerm)
    );
    
    displayDestinations(filtered);
    dropdown.classList.add('show');
}

function showDestinationList() {
    displayDestinations(destinationsArray);
    document.getElementById('destination-list').classList.add('show');
}

function displayDestinations(dests) {
    const dropdown = document.getElementById('destination-list');
    
    if (dests.length === 0) {
        dropdown.innerHTML = '<div style="padding: 1rem; text-align: center; color: #999;">No destinations found</div>';
        return;
    }
    
    dropdown.innerHTML = dests.map(dest => `
        <div class="destination-item" onclick="selectDestination('${dest.id}')">
            <span class="flag">${dest.flag}</span>
            <div class="dest-info">
                <span class="dest-name">${dest.name}</span>
                <span class="dest-country">${dest.country}</span>
            </div>
        </div>
    `).join('');
}

function selectDestination(destId) {
    const dest = destinations[destId];
    document.getElementById('destination').value = destId;
    document.getElementById('destination-search').value = `${dest.flag} ${dest.name}, ${dest.country}`;
    document.getElementById('destination-list').classList.remove('show');
    
    // Show selected destination
    const selectedDiv = document.getElementById('selected-destination');
    selectedDiv.innerHTML = `
        <span>${dest.flag} ${dest.name}, ${dest.country}</span>
        <button class="remove-btn" onclick="clearDestination()">✕ Clear</button>
    `;
    selectedDiv.classList.add('show');
}

function clearDestination() {
    document.getElementById('destination').value = '';
    document.getElementById('destination-search').value = '';
    document.getElementById('selected-destination').classList.remove('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const searchContainer = document.querySelector('.search-container');
    const dropdown = document.getElementById('destination-list');
    
    if (!searchContainer.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Comprehensive day-by-day activities by destination and day number
const detailedItineraries = {
    paris: {
        1: [
            { time: "9:00 AM", activity: "Visit Eiffel Tower - Ascend to the summit" },
            { time: "12:00 PM", activity: "Lunch at Trocadéro Gardens with tower view" },
            { time: "2:00 PM", activity: "Explore Arc de Triomphe and Champs-Élysées" },
            { time: "6:00 PM", activity: "Seine River dinner cruise" },
            { time: "9:00 PM", activity: "Watch Eiffel Tower light show" }
        ],
        2: [
            { time: "9:00 AM", activity: "Louvre Museum - Mona Lisa and masterpieces" },
            { time: "1:00 PM", activity: "Lunch at Le Marais district" },
            { time: "3:00 PM", activity: "Notre-Dame Cathedral and Île de la Cité" },
            { time: "6:00 PM", activity: "Explore Latin Quarter" },
            { time: "8:00 PM", activity: "Dinner at traditional bistro" }
        ],
        3: [
            { time: "9:00 AM", activity: "Palace of Versailles day trip" },
            { time: "12:00 PM", activity: "Explore Versailles gardens" },
            { time: "3:00 PM", activity: "Return to Paris - Montmartre visit" },
            { time: "6:00 PM", activity: "Sacré-Cœur Basilica sunset" },
            { time: "8:00 PM", activity: "Dinner in artistic Montmartre" }
        ],
        4: [
            { time: "10:00 AM", activity: "Musée d'Orsay - Impressionist art" },
            { time: "1:00 PM", activity: "Lunch at Saint-Germain-des-Prés" },
            { time: "3:00 PM", activity: "Explore Sainte-Chapelle stained glass" },
            { time: "6:00 PM", activity: "Shopping at Galeries Lafayette" },
            { time: "8:00 PM", activity: "Rooftop bar with city views" }
        ],
        5: [
            { time: "9:00 AM", activity: "Explore Le Marais neighborhood" },
            { time: "12:00 PM", activity: "Lunch at traditional patisserie" },
            { time: "2:00 PM", activity: "Visit Picasso Museum" },
            { time: "5:00 PM", activity: "Last-minute souvenir shopping" },
            { time: "7:00 PM", activity: "Farewell dinner at Michelin restaurant" }
        ]
    },
    tokyo: {
        1: [
            { time: "8:00 AM", activity: "Tsukiji Outer Market breakfast" },
            { time: "10:00 AM", activity: "Senso-ji Temple in Asakusa" },
            { time: "1:00 PM", activity: "Lunch at traditional ramen shop" },
            { time: "3:00 PM", activity: "Tokyo Skytree observation deck" },
            { time: "7:00 PM", activity: "Dinner and nightlife in Roppongi" }
        ],
        2: [
            { time: "9:00 AM", activity: "Meiji Shrine in forest setting" },
            { time: "11:00 AM", activity: "Harajuku fashion district shopping" },
            { time: "1:00 PM", activity: "Lunch at Shibuya - watch crossing" },
            { time: "4:00 PM", activity: "Explore Akihabara electronics district" },
            { time: "7:00 PM", activity: "Traditional izakaya dinner" }
        ],
        3: [
            { time: "7:00 AM", activity: "Mt. Fuji day trip - 5th Station" },
            { time: "11:00 AM", activity: "Lake Kawaguchiko cruise" },
            { time: "1:00 PM", activity: "Lunch with Mt. Fuji view" },
            { time: "4:00 PM", activity: "Return to Tokyo" },
            { time: "7:00 PM", activity: "Shinjuku Golden Gai bar hopping" }
        ],
        4: [
            { time: "9:00 AM", activity: "Imperial Palace East Gardens" },
            { time: "12:00 PM", activity: "Sushi lunch at Tsukiji" },
            { time: "2:00 PM", activity: "teamLab Borderless digital art" },
            { time: "6:00 PM", activity: "Odaiba waterfront sunset" },
            { time: "8:00 PM", activity: "Dinner at Robot Restaurant show" }
        ],
        5: [
            { time: "10:00 AM", activity: "Ueno Park and museums" },
            { time: "1:00 PM", activity: "Lunch in Yanaka old Tokyo" },
            { time: "3:00 PM", activity: "Shopping in Ginza luxury district" },
            { time: "6:00 PM", activity: "Traditional tea ceremony experience" },
            { time: "8:00 PM", activity: "Farewell kaiseki dinner" }
        ]
    },
    dubai: {
        1: [
            { time: "9:00 AM", activity: "Burj Khalifa - At the Top observation" },
            { time: "12:00 PM", activity: "Dubai Mall - shopping and lunch" },
            { time: "3:00 PM", activity: "Dubai Aquarium walkthrough" },
            { time: "6:00 PM", activity: "Dubai Fountain show" },
            { time: "8:00 PM", activity: "Dinner at Atmosphere - world's highest restaurant" }
        ],
        2: [
            { time: "8:00 AM", activity: "Desert safari - dune bashing" },
            { time: "12:00 PM", activity: "Camel riding and sandboarding" },
            { time: "2:00 PM", activity: "Traditional Bedouin lunch" },
            { time: "6:00 PM", activity: "Sunset over dunes" },
            { time: "8:00 PM", activity: "BBQ dinner with belly dancing" }
        ],
        3: [
            { time: "10:00 AM", activity: "Palm Jumeirah - Atlantis The Palm" },
            { time: "12:00 PM", activity: "Aquaventure Waterpark" },
            { time: "3:00 PM", activity: "The Lost Chambers Aquarium" },
            { time: "6:00 PM", activity: "Beach club relaxation" },
            { time: "8:00 PM", activity: "Marina Walk dinner" }
        ],
        4: [
            { time: "9:00 AM", activity: "Gold Souk shopping" },
            { time: "11:00 AM", activity: "Spice Souk exploration" },
            { time: "1:00 PM", activity: "Lunch at traditional Emirati restaurant" },
            { time: "3:00 PM", activity: "Dubai Museum and Al Fahidi Fort" },
            { time: "6:00 PM", activity: "Abra boat ride on Dubai Creek" },
            { time: "8:00 PM", activity: "Rooftop dinner at Burj Al Arab view" }
        ],
        5: [
            { time: "10:00 AM", activity: "Ski Dubai - indoor skiing" },
            { time: "1:00 PM", activity: "Mall of the Emirates lunch" },
            { time: "3:00 PM", activity: "Shopping for gold and perfumes" },
            { time: "6:00 PM", activity: "Dubai Marina cruise" },
            { time: "8:00 PM", activity: "Farewell dinner at fine dining restaurant" }
        ]
    },
    bali: {
        1: [
            { time: "6:00 AM", activity: "Sunrise at Tanah Lot Temple" },
            { time: "10:00 AM", activity: "Brunch at beachfront cafe" },
            { time: "1:00 PM", activity: "Seminyak Beach relaxation" },
            { time: "4:00 PM", activity: "Surf lesson for beginners" },
            { time: "7:00 PM", activity: "Sunset dinner at Jimbaran Bay" }
        ],
        2: [
            { time: "8:00 AM", activity: "Tegalalang Rice Terraces visit" },
            { time: "11:00 AM", activity: "Ubud Monkey Forest" },
            { time: "1:00 PM", activity: "Lunch at Ubud organic cafe" },
            { time: "3:00 PM", activity: "Ubud Art Market shopping" },
            { time: "6:00 PM", activity: "Traditional Balinese dance performance" },
            { time: "8:00 PM", activity: "Dinner in Ubud center" }
        ],
        3: [
            { time: "7:00 AM", activity: "Mount Batur sunrise trek" },
            { time: "12:00 PM", activity: "Hot springs relaxation" },
            { time: "2:00 PM", activity: "Lunch with volcano view" },
            { time: "4:00 PM", activity: "Coffee plantation tour" },
            { time: "7:00 PM", activity: "Return and spa massage" }
        ],
        4: [
            { time: "9:00 AM", activity: "Snorkeling at Nusa Penida" },
            { time: "12:00 PM", activity: "Beach picnic lunch" },
            { time: "2:00 PM", activity: "Kelingking Beach viewpoint" },
            { time: "5:00 PM", activity: "Angel's Billabong natural pool" },
            { time: "7:00 PM", activity: "Return to main island - dinner" }
        ],
        5: [
            { time: "10:00 AM", activity: "Luxury spa day package" },
            { time: "1:00 PM", activity: "Poolside lunch" },
            { time: "3:00 PM", activity: "Beach club afternoon" },
            { time: "6:00 PM", activity: "Sunset cocktails" },
            { time: "8:00 PM", activity: "Farewell seafood BBQ on beach" }
        ]
    },
    // Default template for destinations without specific itineraries
    default: {
        1: [
            { time: "9:00 AM", activity: "Visit main landmark and attraction" },
            { time: "12:00 PM", activity: "Lunch at popular local restaurant" },
            { time: "2:00 PM", activity: "Explore cultural and historical sites" },
            { time: "5:00 PM", activity: "Shopping at local markets" },
            { time: "7:00 PM", activity: "Dinner and evening entertainment" }
        ],
        2: [
            { time: "9:00 AM", activity: "Museum and art gallery visits" },
            { time: "12:00 PM", activity: "Traditional cuisine lunch" },
            { time: "2:00 PM", activity: "Neighborhood exploration walk" },
            { time: "5:00 PM", activity: "Visit observation deck or viewpoint" },
            { time: "7:00 PM", activity: "Dinner at rooftop restaurant" }
        ],
        3: [
            { time: "8:00 AM", activity: "Day trip to nearby attraction" },
            { time: "12:00 PM", activity: "Lunch at scenic location" },
            { time: "3:00 PM", activity: "Continue exploring surroundings" },
            { time: "6:00 PM", activity: "Return to city center" },
            { time: "8:00 PM", activity: "Evening show or performance" }
        ],
        4: [
            { time: "10:00 AM", activity: "Relaxation and leisure activities" },
            { time: "1:00 PM", activity: "Lunch at trendy cafe" },
            { time: "3:00 PM", activity: "Adventure or water activities" },
            { time: "6:00 PM", activity: "Sunset viewing" },
            { time: "8:00 PM", activity: "Nightlife exploration" }
        ],
        5: [
            { time: "9:00 AM", activity: "Last-minute sightseeing" },
            { time: "12:00 PM", activity: "Farewell lunch" },
            { time: "2:00 PM", activity: "Souvenir shopping" },
            { time: "5:00 PM", activity: "Relax at hotel or park" },
            { time: "7:00 PM", activity: "Special farewell dinner" }
        ]
    }
};

// Start planning function
function startPlanning() {
    const introSection = document.getElementById('intro-section');
    const planningSection = document.getElementById('planning-section');
    
    introSection.classList.add('fade-out');
    
    setTimeout(() => {
        introSection.style.display = 'none';
        planningSection.classList.add('active');
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('start-date').min = today;
        document.getElementById('start-date').value = today;
        
        // Initialize with all destinations
        displayDestinations(destinationsArray);
    }, 800);
}

// Calculate budget
function calculateBudget(destination, days, people, budgetLevel, transport, accommodation, meals) {
    const destData = destinations[destination] || destinations.goa;
    let baseCost = destData.baseCost[budgetLevel] || 50000;

    const transportCosts = {
        plane: days * 2000,
        train: days * 800,
        bus: days * 400,
        car: days * 1500,
        bike: days * 600
    };

    const accommodationCosts = {
        hostel: 1000,
        'budget-hotel': 2000,
        '3star': 3500,
        '4star': 6000,
        '5star': 12000,
        resort: 15000,
        villa: 20000
    };

    const mealCosts = {
        none: 500,
        breakfast: 800,
        'half-board': 1500,
        'full-board': 2500,
        'all-inclusive': 3500
    };

    const transportCost = transportCosts[transport] * people;
    const accommodationCost = accommodationCosts[accommodation] * days;
    const mealCost = mealCosts[meals] * days * people;
    const activitiesCost = days * 2000 * people;
    const miscCost = days * 1000 * people;

    const totalPerPerson = baseCost + (transportCost + accommodationCost + mealCost + activitiesCost + miscCost) / people;
    const totalCost = totalPerPerson * people;

    return {
        transport: transportCost,
        accommodation: accommodationCost,
        meals: mealCost,
        activities: activitiesCost,
        miscellaneous: miscCost,
        perPerson: Math.round(totalPerPerson),
        total: Math.round(totalCost)
    };
}

// Generate itinerary with unique days
function generateItinerary(destination, days, activities, tripType) {
    const destItinerary = detailedItineraries[destination] || detailedItineraries.default;
    const itinerary = [];

    for (let day = 1; day <= days; day++) {
        const dayActivities = destItinerary[day] || destItinerary[1] || detailedItineraries.default[1];
        
        itinerary.push({
            day: day,
            activities: dayActivities.map(activity => ({
                time: activity.time,
                description: activity.activity
            }))
        });
    }

    return itinerary;
}

// Generate plan
function generatePlan() {
    const destination = document.getElementById('destination').value;
    const days = parseInt(document.getElementById('days').value);
    const people = parseInt(document.getElementById('people').value);
    const budget = document.getElementById('budget').value;
    const transport = document.querySelector('input[name="transport"]:checked');
    const accommodation = document.getElementById('accommodation').value;
    const tripType = document.getElementById('trip-type').value;
    const meals = document.getElementById('meals').value;
    const startDate = document.getElementById('start-date').value;

    if (!destination || !budget || !transport || !accommodation || !tripType || !meals || !startDate) {
        alert('Please fill in all required fields!');
        return;
    }

    const activities = Array.from(document.querySelectorAll('input[name="activities"]:checked'))
        .map(cb => cb.value);

    const budgetBreakdown = calculateBudget(destination, days, people, budget, transport.value, accommodation, meals);
    const itinerary = generateItinerary(destination, days, activities, tripType);

    displayResults(destination, budgetBreakdown, itinerary, days, people, transport.value);
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

// Display results
function displayResults(destination, budget, itinerary, days, people, transport) {
    document.getElementById('results-section').style.display = 'block';

    const budgetHTML = `
        <div class="budget-item">
            <span class="budget-item-label">🚗 Transportation</span>
            <span class="budget-item-value">₹${budget.transport.toLocaleString()}</span>
        </div>
        <div class="budget-item">
            <span class="budget-item-label">🏨 Accommodation</span>
            <span class="budget-item-value">₹${budget.accommodation.toLocaleString()}</span>
        </div>
        <div class="budget-item">
            <span class="budget-item-label">🍽️ Meals</span>
            <span class="budget-item-value">₹${budget.meals.toLocaleString()}</span>
        </div>
        <div class="budget-item">
            <span class="budget-item-label">🎪 Activities</span>
            <span class="budget-item-value">₹${budget.activities.toLocaleString()}</span>
        </div>
        <div class="budget-item">
            <span class="budget-item-label">📦 Miscellaneous</span>
            <span class="budget-item-value">₹${budget.miscellaneous.toLocaleString()}</span>
        </div>
        <div class="budget-item budget-total">
            <span class="budget-item-label">💰 Total Cost (${people} ${people > 1 ? 'people' : 'person'})</span>
            <span class="budget-item-value">₹${budget.total.toLocaleString()}</span>
        </div>
        <div class="budget-item">
            <span class="budget-item-label">👤 Per Person</span>
            <span class="budget-item-value">₹${budget.perPerson.toLocaleString()}</span>
        </div>
    `;
    document.getElementById('budget-details').innerHTML = budgetHTML;

    let itineraryHTML = '';
    itinerary.forEach(day => {
        itineraryHTML += `
            <div class="day-plan">
                <div class="day-title">Day ${day.day}</div>
                ${day.activities.map(activity => `
                    <div class="activity">
                        <span class="activity-time">${activity.time}</span>
                        <span class="activity-description">${activity.description}</span>
                    </div>
                `).join('')}
            </div>
        `;
    });
    document.getElementById('itinerary-details').innerHTML = itineraryHTML;

    const destData = destinations[destination];
    const destinationHTML = `
        <p><strong>${destData.flag} ${destData.name}, ${destData.country}</strong></p>
        <p>${destData.description}</p>
        <div class="highlights">
            <h4>Top Highlights:</h4>
            <ul>
                ${destData.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
            </ul>
        </div>
        <p><strong>Travel Mode:</strong> ${transport.charAt(0).toUpperCase() + transport.slice(1)}</p>
        <p><strong>Duration:</strong> ${days} ${days > 1 ? 'days' : 'day'}</p>
    `;
    document.getElementById('destination-info').innerHTML = destinationHTML;
}

// Download plan
function downloadPlan() {
    const destination = document.getElementById('destination').value;
    const days = document.getElementById('days').value;
    const people = document.getElementById('people').value;
    const destData = destinations[destination];
    
    let planText = `
TRAVEL PLAN
===========

Destination: ${destData.flag} ${destData.name}, ${destData.country}
Duration: ${days} days
Travelers: ${people} people

${destData.description}

Top Highlights:
${destData.highlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}

Generated by Travel Planner - Pottabathini Sidhu
    `.trim();

    const blob = new Blob([planText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travel-plan-${destination}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    alert('Travel plan downloaded successfully!');
}

// Share plan
function sharePlan() {
    const destination = document.getElementById('destination').value;
    const destData = destinations[destination];
    const shareText = `Check out my travel plan to ${destData.flag} ${destData.name}! Planning an amazing ${document.getElementById('days').value}-day trip. 🌍✈️`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Travel Plan',
            text: shareText,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Travel plan details copied to clipboard!');
        });
    }
}

// Reset form
function resetForm() {
    document.getElementById('results-section').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    clearDestination();
    document.getElementById('days').value = '5';
    document.getElementById('people').value = '2';
    document.getElementById('budget').value = '';
    document.getElementById('accommodation').value = '';
    document.getElementById('trip-type').value = '';
    document.getElementById('meals').value = '';
    
    document.querySelectorAll('input[name="transport"]').forEach(radio => {
        radio.checked = false;
    });
    
    document.querySelectorAll('input[name="activities"]').forEach(checkbox => {
        checkbox.checked = false;
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Travel Planner initialized - ' + destinationsArray.length + ' destinations available!');
});
