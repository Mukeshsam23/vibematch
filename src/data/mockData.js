// Mock Data for VibeMatch App

export const currentUser = {
  id: 1,
  name: "Aria Chen",
  age: 24,
  avatar: "https://i.pravatar.cc/300?img=47",
  bio: "Music is my love language 🎵 Jazz mornings, indie evenings.",
  location: "San Francisco, CA",
  topArtists: ["The Weeknd", "Billie Eilish", "Frank Ocean", "FKA Twigs", "James Blake"],
  topGenres: ["R&B", "Indie Pop", "Neo Soul", "Electronic", "Jazz"],
  moods: ["Melancholic", "Dreamy", "Chill", "Romantic"],
  playlists: [
    { name: "Late Night Drives", tracks: 42, cover: "🌙" },
    { name: "Sunday Mornings", tracks: 28, cover: "☀️" },
    { name: "Heartbreak Hotel", tracks: 19, cover: "💔" },
  ],
  compatibility: 87,
  vibeScore: 94,
};

export const matchedUser = {
  id: 2,
  name: "Noah Park",
  age: 26,
  avatar: "https://i.pravatar.cc/300?img=11",
  bio: "Chasing feelings through frequencies 🎸 Guitar player, vinyl collector.",
  location: "Oakland, CA · 3.2 mi away",
  topArtists: ["Frank Ocean", "Radiohead", "The Weeknd", "Bon Iver", "Sufjan Stevens"],
  topGenres: ["Indie Rock", "R&B", "Alternative", "Folk", "Electronic"],
  moods: ["Nostalgic", "Romantic", "Dreamy", "Intense"],
  playlists: [
    { name: "Rainy Day Loops", tracks: 37, cover: "🌧️" },
    { name: "3AM Thoughts", tracks: 22, cover: "🌃" },
    { name: "Vinyl Classics", tracks: 55, cover: "🎵" },
  ],
  compatibility: 87,
};

export const sharedData = {
  compatibility: 87,
  sharedArtists: ["Frank Ocean", "The Weeknd"],
  sharedGenres: ["R&B", "Electronic", "Dreamy"],
  sharedMoods: ["Romantic", "Dreamy"],
  sharedPlaylists: ["Late Night Vibes"],
  topMatch: "Frank Ocean",
};

export const swipeProfiles = [
  {
    id: 3,
    name: "Luna Park",
    age: 23,
    avatar: "https://i.pravatar.cc/300?img=44",
    location: "SF · 0.8 mi",
    topArtists: ["Mitski", "Phoebe Bridgers", "Japanese Breakfast"],
    genres: ["Indie Folk", "Dream Pop", "Shoegaze"],
    compatibility: 91,
    vibe: "Melancholic Dreamer",
    gradient: "linear-gradient(160deg, #1a0933 0%, #2d1155 50%, #0d0818 100%)",
  },
  {
    id: 4,
    name: "Zara Ahmed",
    age: 25,
    avatar: "https://i.pravatar.cc/300?img=43",
    location: "Oakland · 2.1 mi",
    topArtists: ["SZA", "Summer Walker", "H.E.R."],
    genres: ["Neo Soul", "R&B", "Alternative"],
    compatibility: 84,
    vibe: "Soul Searcher",
    gradient: "linear-gradient(160deg, #2d0a1f 0%, #1a1026 50%, #0d0818 100%)",
  },
  {
    id: 5,
    name: "Kai Rivera",
    age: 27,
    avatar: "https://i.pravatar.cc/300?img=15",
    location: "Berkeley · 4.5 mi",
    topArtists: ["Childish Gambino", "Tyler the Creator", "BROCKHAMPTON"],
    genres: ["Hip-Hop", "Neo Soul", "Experimental"],
    compatibility: 79,
    vibe: "Creative Soul",
    gradient: "linear-gradient(160deg, #0f1a33 0%, #1a1026 50%, #0d1a0d 100%)",
  },
  {
    id: 6,
    name: "Mia Torres",
    age: 22,
    avatar: "https://i.pravatar.cc/300?img=45",
    location: "SF · 1.2 mi",
    topArtists: ["Lana Del Rey", "Mazzy Star", "Beach House"],
    genres: ["Dream Pop", "Shoegaze", "Ambient"],
    compatibility: 96,
    vibe: "Ethereal Wanderer",
    gradient: "linear-gradient(160deg, #1a0a2e 0%, #2a1040 50%, #0d0818 100%)",
  },
];

export const chatMessages = [
  { id: 1, sender: "them", text: "ok but Frank Ocean's Blonde is literally a whole emotional experience 😭", time: "9:41 AM", type: "text" },
  { id: 2, sender: "me", text: "RIGHT? I was literally crying in my car to Ivy last week", time: "9:43 AM", type: "text" },
  { id: 3, sender: "them", text: null, track: { name: "Self Control", artist: "Frank Ocean", duration: "4:09", cover: "🎵" }, time: "9:44 AM", type: "music" },
  { id: 4, sender: "me", text: "nooo why would you send this 💀💀", time: "9:45 AM", type: "text" },
  { id: 5, sender: "me", text: null, track: { name: "Nights", artist: "Frank Ocean", duration: "5:07", cover: "🌙" }, time: "9:46 AM", type: "music" },
  { id: 6, sender: "them", text: "THE BEAT SWITCH THO 😭🔥 we are literally the same person", time: "9:47 AM", type: "text" },
  { id: 7, sender: "them", text: "wanna grab coffee and put our headphones together? ☕🎧", time: "9:48 AM", type: "text" },
  { id: 8, sender: "me", text: "that is the most romantic thing anyone has ever said to me 🥺", time: "9:49 AM", type: "text" },
];

export const explorePlaylists = [
  { id: 1, name: "Midnight Feelings", curator: "VibeMatch AI", tracks: 48, listeners: "12.4K", cover: "🌙", gradient: "linear-gradient(135deg, #1a0933, #2d1155)" },
  { id: 2, name: "Golden Hour Love", curator: "Sofia K.", tracks: 32, listeners: "8.7K", cover: "✨", gradient: "linear-gradient(135deg, #2d1520, #1a1026)" },
  { id: 3, name: "Rainy Day Feels", curator: "VibeMatch AI", tracks: 55, listeners: "21K", cover: "🌧️", gradient: "linear-gradient(135deg, #0a1a2d, #1a1026)" },
  { id: 4, name: "Late Night Drive", curator: "Alex M.", tracks: 27, listeners: "5.2K", cover: "🚗", gradient: "linear-gradient(135deg, #1a0a0a, #1a1026)" },
];

export const nearbyUsers = [
  { id: 7, name: "Ellie", age: 24, avatar: "https://i.pravatar.cc/150?img=48", compatibility: 89, genre: "Dream Pop" },
  { id: 8, name: "James", age: 28, avatar: "https://i.pravatar.cc/150?img=12", compatibility: 82, genre: "Jazz Fusion" },
  { id: 9, name: "Sora", age: 22, avatar: "https://i.pravatar.cc/150?img=46", compatibility: 94, genre: "Ambient" },
  { id: 10, name: "Marcus", age: 26, avatar: "https://i.pravatar.cc/150?img=14", compatibility: 77, genre: "Neo Soul" },
  { id: 11, name: "Yuki", age: 23, avatar: "https://i.pravatar.cc/150?img=47", compatibility: 91, genre: "Shoegaze" },
];
