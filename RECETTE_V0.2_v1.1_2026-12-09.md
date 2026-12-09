# Champly.fr V0.2 — Rapport de recette complémentaire

**Version :** 1.1 · **Date :** 9 décembre 2026 (Europe/Paris) · **Branche :** `feat/astro-v0.2` · **Source propriétaire :** code de la PR #2, contrôles locaux et fiches GitHub/Netlify. Ce rapport actualise la [recette v1.0](RECETTE_V0.2_v1.0_2026-12-09.md), sans l'écraser.

## État distant constaté avant cette mise à jour

| Élément | Vérifié |
| --- | --- |
| [PR #2](https://github.com/benchamply-cmyk/Champly.fr/pull/2) | Ouverte, branche `feat/astro-v0.2`, commit initial `e70e97c2ff7a168e43d0fea834bde4b17f463ede` |
| [Deploy Preview Netlify](https://deploy-preview-2--benleclone.netlify.app/) | `ready` et statut GitHub `success` pour ce commit initial ; `/`, `/fr/`, `/es/`, `/admin/` répondent en 200, `/yachting-development/` en 404 sans lien public |
| Production `champly.fr` | Déploiement `ready` de `main` au commit V0.1 `ffd80bea0ea2c11249dc4ad5dff7423a8eca8e57` |
| Tag V0.1 | `v0.1-before-astro-2026-12-09` présent sur ce commit |
| CI GitHub | Un seul statut relevé : Deploy Preview Netlify ; aucun workflow GitHub Actions pour le commit initial |

Les formulations « aucun push », « aucune PR », « aucune preview » et « aucun tag distant » de la recette v1.0 décrivent son instant de rédaction et ne sont plus l'état actuel.

## Changements exécutés dans la copie de travail

- Prévisualisation Decap activée pour les collections « traductions » et « réglages » (`editor.preview: true`). Son fonctionnement et sa fidélité visuelle après authentification restent **non vérifiés**.
- Contenu de travail EN/FR/ES enrichi à partir de la V0.1 publiée. Les expériences, la formation et les langues nécessitant des détails supplémentaires sont dans les données mais `visible: false`, et ne sont pas dans les pages construites.
- Convention simple de futures vues `#` et routes `/` documentée ; aucun mini-site Yachting ni espace fictif n'a été ajouté.
- Documentation versionnée mise à jour pour refléter la PR, la preview, le tag et la décision sur l'adresse de connexion. Le backend GitHub reste en place tant qu'une nouvelle connexion n'est pas validée et configurée ; les commandes de publication CMS restent désactivées.

## Contrôles de cette mise à jour

| Contrôle | Résultat |
| --- | --- |
| `npm run check:content` | **VÉRIFIÉ : réussi** ; schémas et contrastes prévus valides |
| `npm run build` avec Node 24.23.0 | **VÉRIFIÉ : réussi** ; quatre pages statiques générées |
| `CONTEXT=production npm run check:content` | **VÉRIFIÉ : échec attendu** sur `en`, encore `proposed` |
| Fichiers construits | **VÉRIFIÉ :** aucune mention « à confirmer » des entrées masquées dans `dist/` |
| Navigateur local à 375 px | **VÉRIFIÉ :** portail lisible, `#presentation` accessible, rechargement de l'ancre fonctionnel, passage EN → FR conservant `#presentation` |
| Entrée directe ES `#nautic-development`, 375 et 768 px | **VÉRIFIÉ :** vue et navigation visibles, sans débordement constaté dans les captures examinées |
| Connexion, édition, aperçu et sauvegarde CMS | **NON VÉRIFIÉ :** nouvelle connexion non installée |
| Nouveau commit sur Deploy Preview Netlify | **NON VÉRIFIÉ** avant push de la branche |

Un premier build local a échoué parce que la télémétrie Astro voulait écrire dans un répertoire système non autorisé par l'environnement de travail. Le build a ensuite réussi avec `ASTRO_TELEMETRY_DISABLED=1` ; ce réglage d'essai ne change pas `netlify.toml` ni les sources.

## Critères encore ouverts

1. **Administration :** l'écran actuel offre une connexion GitHub alors que l'utilisateur accepte un compte distinct portant la même adresse que son compte Netlify. Decap Turbo est proposé ; nouvelle connexion GitHub et site Turbo à valider avant création. Puis tester lecture, sauvegarde, preview et publication de bout en bout.
2. **Prévisualisation :** la zone Decap est activée dans le code, mais sa fidélité au site et les liens vers une Deploy Preview de brouillon doivent être essayés avec un vrai compte et une modification témoin.
3. **Contenu :** vérifier les organisations, dates, établissement et niveaux linguistiques avant d'afficher les entrées masquées. Relire les traductions et ne passer à `editorialStatus: validated` qu'après approbation de publication.
4. **Production :** tester la compatibilité des règles de `main` avec le CMS, prévoir un retour arrière, puis demander une validation distincte avant fusion et publication.

**Bilan :** la base de travail et le build sont vérifiés localement. Le CMS utilisable et la V0.2 en production ne sont pas exécutés ni vérifiés.
