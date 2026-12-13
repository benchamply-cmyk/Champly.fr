# CHAMPLY.FR · Ocean Explorer V0.4

Branche de revue issue de df7dfe8. Utiliser Node 24, npm ci, npm run dev puis npm run build et npm run preview. Netlify utilise dist. Les trois traductions restent en revue. Pour contrôler le verrou éditorial, exécuter CONTEXT=production npm run build.

## Édition manuelle

- src/content/site.{en,fr,es}.json contient la présentation et les métadonnées. src/content/ocean.json regroupe le carnet, le cas illustratif et les libellés de contact.
- src/content/admin reste un dossier de données JSON utilisé par Astro. Les composants Decap désactivés sont dans archive/decap, hors de public et de src/pages.
- src/config contient couleurs, navigation et paramètres de contact. src/styles/ocean.css surcharge les styles historiques.
- public/media contient les CV de synthèse à actualiser avec le parcours, les polices et les images. Les CV ne comprennent aucun employeur ni résultat non documenté.
- Le carnet décrit un projet. Actualiser le calendrier et les étapes avant toute diffusion. Le cas de rotation est un scénario de travail, sans référence client.

## Recette avant production

Vérifier identité, dates, CV, mentions éditeur et hébergeur, traitement et conservation des demandes. Tester sur une prévisualisation Netlify la détection du formulaire champly-contact et la réception avec consentement. Contrôler les liens vers le pilote externe. Après validation effective des trois langues uniquement, définir editorialStatus à validated dans chaque traduction, relancer les contrôles et la compilation de production. Vérifier la branche et le projet champlyfr avant toute publication.

## Sources

Emblèmes et favicon extraits du kit CHAMPLY V1.0, tracés à valider visuellement. Illustrations Unsplash converties en WebP, sans lien documentaire avec le convoyage. Vérifier les droits et crédits avant publication.

- https://images.unsplash.com/photo-1540946485063-a40da27545f8
- https://images.unsplash.com/photo-1500514966906-fe245eea9344

Manrope, Bodoni Moda et IBM Plex Mono via Fontsource, licences locales dans public/media.
