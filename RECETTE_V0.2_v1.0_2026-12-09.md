# Champly.fr V0.2 — Rapport de recette locale

**Version :** 1.0 · **Date :** 9 décembre 2026 (Europe/Paris)
**Branche :** `feat/astro-v0.2`, locale seulement
**Source V0.1 :** `main` au commit `ffd80bea0ea2c11249dc4ad5dff7423a8eca8e57`
**Statut global :** développement local exécuté ; validation éditoriale, CMS connecté, Deploy Preview et production non vérifiés.

## Résultat exécuté

- Migration vers Astro statique 7.4.14, avec `/`, `/fr/`, `/es/` et `/admin/`.
- Portail minimal, vues `#presentation` et `#nautic-development`, navigation native par hash et prise en charge des anciens liens de la V0.1.
- Thèmes clair et sombre, tokens de couleurs, police, espacement, arrondis et logo éditables.
- Contenus structurés EN, FR et ES marqués `proposed`, sans réalisations ni qualifications nautiques inventées. Emplacements vides pour expériences, formations, langues et images futures.
- CMS Decap 3.19.0 préparé avec backend GitHub, workflow éditorial et publication désactivée. Aucune connexion OAuth créée.
- `netlify.toml` définit le build statique et Node 24. Les pages hors contexte production demandent aux moteurs de ne pas les indexer.
- Les fichiers HTML/CSS/JS de la V0.1 restent intacts dans le checkout ; le commit de départ est connu. Aucun tag distant n'a été créé.

## Vérifications réalisées

| Vérification | Résultat |
| --- | --- |
| `npm run build` sous Node 24.23.0 | **VÉRIFIÉ : réussi** ; quatre pages statiques générées, dont `/admin/` |
| Validation JSON et contrastes des textes sur les fonds clair/sombre | **VÉRIFIÉ : réussi** ; seuil WCAG AA 4,5:1 pour les combinaisons prévues |
| Garde de production avec `CONTEXT=production` | **VÉRIFIÉ : échec attendu** tant que les contenus restent `proposed` |
| `/`, `/#presentation`, `/#nautic-development` | **VÉRIFIÉ** dans le navigateur local |
| Rechargement de `/#presentation` et retour navigateur | **VÉRIFIÉ** |
| Changement de langue en conservant la vue | **VÉRIFIÉ** de EN/Nautic vers FR/Nautic ; entrée directe ES/Présentation vérifiée |
| Ancienne ancre `/#expertises` | **VÉRIFIÉ** : vue Présentation et section visible |
| Ancre inconnue `/#future-activity` | **VÉRIFIÉ** : retour au portail ; aucun espace fictif généré |
| Menu mobile tactile et fermeture après navigation | **VÉRIFIÉ** à 320 px |
| Thèmes clair/sombre et mémorisation locale | Bascule **vérifiée** ; persistance entre pages observée, sans test de toutes les préférences système |
| Débordement horizontal | **Absent** dans les états testés à 320, 375, 700, 768, 860 et 1024 px |
| Seuil tablette à 700 px | Collision initiale du menu corrigée ; capture et contrôle final **vérifiés** |
| `/admin/` | Écran « Login with GitHub » **vérifié localement** ; authentification et écriture non testées |
| Métadonnées de langue | `lang`, canonical, `hreflang` et `noindex` de preview constatés dans le build |
| Erreurs console navigateur sur la vue testée | Aucune erreur rapportée lors du dernier contrôle |
| Route `/yachting-development/` | Absente des fichiers générés, conformément au périmètre |

Le navigateur local a servi aux contrôles de rendu et de navigation. Les tests de performance chiffrés, l'audit d'accessibilité complet, les appareils physiques et le fonctionnement avec JavaScript désactivé n'ont pas été vérifiés. La réduction des animations est prévue dans le CSS mais n'a pas été émulée dans le navigateur.

## Fichiers

**Modifié :** `README.md` reçoit un avertissement indiquant que son contenu historique décrit la V0.1.

**Ajoutés :** `.gitignore`, `.nvmrc`, `package.json`, `package-lock.json`, `astro.config.mjs`, `netlify.toml`, `README_V0.2_v1.0.md`, ce rapport, les routes et composants sous `src/`, les données et leur schéma sous `src/content/` et `src/config/`, la feuille de style sous `src/styles/`, `scripts/check-content.mjs`, `public/navigation.js`, `public/favicon.svg`, `public/admin/config.yml` et `public/media/.gitkeep`. Les fichiers racine `index.html`, `styles.css`, `script.js`, `config.js` et `favicon.svg` de V0.1 n'ont pas été modifiés.

## Limites et décisions

1. **Contenus :** les formulations EN/FR/ES, la biographie et les éventuelles expériences doivent être relues et approuvées avant de passer `editorialStatus` à `validated`.
2. **CMS :** créer et autoriser la connexion OAuth GitHub/Netlify, puis tester une vraie sauvegarde sur une branche prévue à cet effet. L'écran de connexion seul ne rend pas le CMS opérationnel. L'activation de la publication depuis Decap est une décision ultérieure.
3. **Netlify :** contrôler les réglages de build du projet relié et le comportement des Deploy Previews avant toute pull request.
4. **Dépôt distant :** le push de la branche, le tag V0.1, la pull request, la fusion et la publication demandent les validations distinctes prévues au cahier. Aucun n'a été exécuté.
5. **Retour arrière :** le commit V0.1 est identifié ; un tag distant et un exercice de restauration restent à faire après autorisation.

## Sources effectivement consultées

- Cahier des charges V0.2 version 1.0, fourni par l'utilisateur le 9 décembre 2026.
- Dépôt [`benchamply-cmyk/Champly.fr`](https://github.com/benchamply-cmyk/Champly.fr), branche `main`, commit du 30 septembre 2026.
- Fiches Netlify du projet `benleclone` et du déploiement corrigé, consultées le 9 décembre 2026.
- Conversation référencée « Branche · Créer une page web services », pour la validation du positionnement hybride datée du 8 décembre 2026.
- Documentations officielles [Astro i18n](https://docs.astro.build/en/guides/internationalization/), [Decap CMS](https://decapcms.org/docs/github-backend/) et [Netlify](https://docs.netlify.com/deploy/deploy-types/deploy-previews/).
- Build et observations du navigateur local du 9 décembre 2026.

**Prochaine action :** faire relire les contenus proposés et demander une autorisation précise avant le premier push distant et la création d'une preview Netlify.
