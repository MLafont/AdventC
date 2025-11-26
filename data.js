const PASSWORD_HASH = "a6574f4560162263ee1fa613b0a4fc3e4dcc8a7b40fc89cbefefa4feb9c453ac";

const calendarData = [
    {
        day: 1,
        type: 'text',
        content: "Bienvenue mon amour ! Voici le début de ton calendrier. Je t'aime ❤️",
        image: 'https://via.placeholder.com/150/0f2027/ffffff?text=1' // Remplace par tes images
    },
    {
        day: 2,
        type: 'youtube',
        content: 'https://www.youtube.com/watch?v=HuW3vYc1zWc', // Met le lien normal, le script convertira
        image: 'https://via.placeholder.com/150/203a43/ffffff?text=2'
    },
    {
        day: 3,
        type: 'spotify',
        content: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn?si=EXAMPLE', // Lien de partage Spotify
        image: 'https://via.placeholder.com/150/2c5364/ffffff?text=3'
    },
    {
        day: 4,
        type: 'image',
        content: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=500', // URL de la photo à afficher dans la pop-up
        image: 'https://via.placeholder.com/150/000000/ffffff?text=4'
    },
    // ... Tu dois copier/coller ces blocs jusqu'au jour 25 ...
];

// Génère les jours restants pour l'exemple (à supprimer quand tu auras rempli les 25 vrais)
for (let i = 5; i <= 25; i++) {
    calendarData.push({
        day: i,
        type: 'text',
        content: `Contenu surprise du jour ${i} !`,
        image: `https://via.placeholder.com/150/1a2a33/ffffff?text=${i}`
    });
}