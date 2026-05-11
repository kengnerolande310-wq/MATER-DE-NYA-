/**
 * Fonction de filtrage des produits
 * @param {string} categorie - La catégorie choisie (lait, savon, tout, etc.)
 */
function filtrerProduits(categorie) {
    // 1. On récupère tous les éléments de produit
    const produits = document.querySelectorAll('.produit-item');
    
    // 2. On récupère tous les boutons de filtre
    const boutons = document.querySelectorAll('.filter-btn');

    // 3. Gestion visuelle des boutons (Active / Inactive)
    boutons.forEach(btn => {
        btn.classList.remove('active');
        // On cherche le bouton qui a été cliqué via l'attribut onclick
        if (btn.getAttribute('onclick').includes(categorie)) {
            btn.classList.add('active');
        }
    });

    // 4. Logique d'affichage des produits
    produits.forEach(produit => {
        // Si on clique sur 'tout', on affiche tout
        if (categorie === 'tout') {
            produit.style.display = 'block';
            produit.style.opacity = '1';
        } else {
            // Sinon, on compare la catégorie de la carte avec celle demandée
            if (produit.getAttribute('data-category') === categorie) {
                produit.style.display = 'block';
                produit.style.opacity = '1';
            } else {
                produit.style.display = 'none';
                produit.style.opacity = '0';
            }
        }
    });
}