# Champly.fr V0.2 — Recette CMS et intégration éditoriale

**Version :** 1.2 · **Date :** 9 décembre 2026 (Europe/Paris) · **Source propriétaire des critères :** mission CMS V1.0 et intégration éditoriale V1.0 de Benjamin Champly. Ce document complète [la recette v1.1](RECETTE_V0.2_v1.1_2026-12-09.md) sans la remplacer.

## Vérifications locales — VÉRIFIÉ

- `npm run check:content` valide les données CMS, les identifiants, les textes nautiques EN/FR/ES, les références d'expertise, les chemins de médias, la navigation et les contrastes clair/sombre et des boutons.
- `npm run build` avec Node 24 a réussi. Le build normal génère quatre pages : `/`, `/fr/`, `/es/`, `/admin/`. Aucun article fictif n'a été ajouté.
- Un article de test temporaire, retiré après l'essai, a généré les trois routes `/insights/<slug>/`, `/fr/insights/<slug>/` et `/es/insights/<slug>/`. Son brouillon parallèle n'a généré aucune route ; le HTML inséré dans son Markdown a été échappé. Le fichier réel `insights.json` est revenu vide après cet essai.
- Le navigateur local a affiché les contenus nautiques FR et ES, les six expertises et six applications, sans débordement horizontal à 375 px et 768 px. Les trois lignes du hero sont distinctes sur ordinateur. Le thème clair et sombre, le CTA vers les expertises et l'ouverture d'une carte ont fonctionné. La présentation ES a conservé ses quatre cartes visibles.
- `/admin/` charge Decap en français et affiche la connexion GitHub. Le script de prévisualisation se charge sans erreur JavaScript après correction. L'aperçu en situation d'édition n'est pas vérifié car la connexion n'est pas opérationnelle.

## Vingt scénarios d'acceptation

| # | Scénario | État au 9 décembre 2026 | Évidence / limite |
| ---: | --- | --- | --- |
| 1 | Connexion à l'administration | **Non testé** | Compte autonome et backend cible non configurés ; bouton GitHub encore visible. |
| 2 | Modification du profil | **Partiellement vérifié** | Fichier et champs CMS validés ; aucune sauvegarde réelle. |
| 3 | Création d'une expertise | **Partiellement vérifié** | Liste CMS et six entrées affichées ; ajout depuis l'interface non testé. |
| 4 | Modification d'une application sectorielle | **Partiellement vérifié** | Six entrées éditables dans la configuration ; sauvegarde non testée. |
| 5 | Ajout d'une expérience | **Partiellement vérifié** | Collection et deux brouillons invisibles validés ; ajout réel non testé. |
| 6 | Mise à jour du statut d'un voyage | **Partiellement vérifié** | Modèle et statuts disponibles ; aucun voyage confirmé ni essai CMS. |
| 7 | Création d'un article en brouillon | **Partiellement vérifié** | Brouillon de test local absent du build ; création dans le CMS non testée. |
| 8 | Modification des opportunités | **Partiellement vérifié** | Champs et fichier invisibles validés ; aucune disponibilité ajoutée. |
| 9 | Modification d'une coordonnée | **Partiellement vérifié** | Champs et adresse actuelle validés ; écriture CMS non testée. |
| 10 | Réorganisation des sections | **Partiellement vérifié** | L'ordre vient de Navigation ; manipulation dans le CMS non testée. |
| 11 | Masquage d'une section | **Partiellement vérifié** | Le rendu vérifie `visible` ; manipulation dans le CMS non testée. |
| 12 | Couleurs et typographie | **Partiellement vérifié** | Variables CSS et contrastes contrôlés au build ; édition CMS non testée. |
| 13 | Changement de logo | **Partiellement vérifié** | Champs et rendu conditionnel présents ; aucun logo téléversé. |
| 14 | Traductions EN, FR et ES | **Partiellement vérifié** | Données et rendu FR/ES vérifiés ; édition CMS EN/FR/ES non testée. |
| 15 | Ajout d'une photographie | **Non testé** | Médiathèque configurée ; aucun téléversement. |
| 16 | Prévisualisation des modifications | **Partiellement vérifié** | Templates et script sans erreur ; pas d'édition authentifiée. |
| 17 | Enregistrement versionné dans GitHub | **Non testé** | Aucune sauvegarde CMS. Le push du code sur la PR est un autre flux. |
| 18 | Build Netlify | **Non testé pour ce changement** | À vérifier sur la Deploy Preview après le push autorisé. |
| 19 | Rendu mobile et tablette | **Réussi localement** | 375 px et 768 px, FR/ES, sans débordement horizontal. |
| 20 | Retour arrière d'une modification test | **Non testé** | Aucun test de réversion GitHub ou Netlify. |

## Limites et risques avant production

1. **Bloquant :** la connexion avec le même e-mail que le compte Netlify n'est pas configurée. Le backend GitHub actuel ne répond pas à la préférence validée ; une nouvelle connexion Decap Turbo est proposée et demande autorisation.
2. **Bloquant :** les textes généraux EN/FR/ES restent `editorialStatus: proposed`. Le build `CONTEXT=production` les bloque. Le contenu Nautic Development V1.0 est validé éditorialement, mais sa publication sur champly.fr doit être validée séparément.
3. **À vérifier :** Decap Editorial Workflow crée une branche/PR à l'enregistrement puis fusionne lors de « Publier ». Compatibilité avec les règles de `main`, permissions du compte, Deploy Preview, éditeur mobile, médias et prévisualisation en cours d'édition non testées.
4. **À compléter :** certaines rubriques ont leurs champs et fichiers mais ne disposent pas encore d'une section visible dans le site : Maritime Journey, Opportunities et listes d'articles. Leurs contenus sont vides/invisibles. Le formulaire de contact est désactivé ; l'activation Netlify Forms et son flux de soumission ne sont pas testés.
5. **Protection des brouillons :** le dépôt est public. Un brouillon masqué sur le site reste lisible dans GitHub. Aucun secret ni information client confidentielle ne doit y être enregistré.

## Fichiers concernés

Configuration CMS : `public/admin/config.yml`, `public/admin/preview.js`, `public/admin/preview.css`, `src/pages/admin/index.astro`. Données : `src/content/admin/*.json`, `src/content/site.*.json`, `src/config/*.json`. Validation : `src/content/admin-schema.mjs`, `src/content/schema.mjs`, `scripts/check-content.mjs`. Affichage : `src/components/NauticEditorial.astro`, `src/components/PortalPage.astro`, `src/layouts/BaseLayout.astro`, `src/pages/[...insight].astro`, `src/styles/global.css`, `public/navigation.js`. Dépendances : `package.json`, `package-lock.json`. Documentation : ce rapport et le README v1.2.

**Prochaine action :** après le push autorisé, vérifier le commit, les checks et la Deploy Preview de la PR #2. Configurer ensuite l'accès CMS uniquement après validation spécifique des nouvelles connexions et permissions ; refaire les scénarios externes avant fusion et publication en production.
