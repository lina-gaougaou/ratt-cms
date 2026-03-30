let venues = [];

async function fetchVenues() {
    try {
        const response = await fetch('http://localhost:5000/api/v1/venues');
        const json = await response.json();
        if (json.success) {
            venues = json.data;
            renderVenues();
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des salles :', error);
        // Fallback to hardcoded if server is down (though we just set it up to be up)
    }
}

function renderVenues() {
    const grid = document.getElementById('venue-grid');
    if (!grid) return;

    if (venues.length === 0) {
        grid.innerHTML = '<p class="no-data">Aucune salle disponible pour le moment.</p>';
        return;
    }

    grid.innerHTML = venues.map(venue => `
        <article class="venue-card">
            <div class="card-price">${venue.price}€ / jour</div>
            <div class="card-image">
                <img src="${venue.image}" alt="${venue.name}">
            </div>
            <div class="card-body">
                <h3 class="card-title">${venue.name}</h3>
                <div class="card-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    ${venue.location}
                </div>
                <div class="card-footer">
                    <div class="card-capacity">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                        ${venue.capacity} pers.
                    </div>
                    <a href="details.html?id=${venue._id || venue.id}" class="btn-details">
                        Détails
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

document.addEventListener('DOMContentLoaded', fetchVenues);

document.addEventListener('DOMContentLoaded', renderVenues);
