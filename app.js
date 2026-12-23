
/* =====================================
   MANANJARY MY
   APPLICATION JAVASCRIPT
===================================== */

// Recherche des éléments
const searchInput = document.querySelector(
    '.search-box input'
);

const searchButton = document.querySelector(
    '.search-box button'
);

const categoryCards = document.querySelectorAll(
    '.category-card'
);

// Recherche
function searchContent() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        alert('Ampidiro aloha izay zavatra tadiavinao.');
        searchInput.focus();
        return;
    }

    const categories = [
        {
            name: 'commerces',
            keywords: ['boutique', 'commerce', 'epicerie', 'magasin']
        },
        {
            name: 'restaurants',
            keywords: ['restaurant', 'repas', 'nourriture', 'fast-food']
        },
        {
            name: 'livraison',
            keywords: ['livraison', 'livreur', 'commander']
        },
        {
            name: 'services',
            keywords: ['service', 'artisan', 'reparation']
        },
        {
            name: 'transport',
            keywords: ['transport', 'taxi', 'tuc tuc']
        },
        {
            name: 'hébergement',
            keywords: ['hotel', 'chambre', 'hebergement']
        }
    ];

    const result = categories.find(category =>
        category.name.includes(query) ||
        category.keywords.some(keyword =>
            keyword.includes(query) || query.includes(keyword)
        )
    );

    if (result) {
        const card = [...categoryCards].find(item =>
            item.querySelector('h3')
                .textContent.toLowerCase() === result.name
        );

        if (card) {
            card.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            card.style.outline = '3px solid #f28b32';

            setTimeout(() => {
                card.style.outline = 'none';
            }, 2000);

            return;
        }
    }

    alert(
        'Aucun résultat pour "' + query +
        '". Essayez un autre mot-clé.'
    );
}

// Bouton rechercher
searchButton.addEventListener('click', searchContent);

// Recherche avec Entrée
searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        searchContent();
    }
});

// Navigation des catégories
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;

        alert(
            'Catégorie : ' + category +
            '\nLes établissements seront bientôt disponibles.'
        );
    });
});

// Message de bienvenue
console.log('MANANJARY MY est prêt !');
console.log('Bienvenue sur notre plateforme.');
