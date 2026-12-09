# Champly.fr V0.2 — Vérification distante de la PR #2

**Version :** 1.3 · **Date :** 9 décembre 2026 (Europe/Paris) · **Source propriétaire :** GitHub `benchamply-cmyk/Champly.fr`, projet Netlify `benleclone` et aperçu servi ; contrôles réalisés par Codex après le push autorisé. Cette version complète [la recette v1.2](RECETTE_V0.2_v1.2_2026-12-09.md), dont les vingt scénarios et les essais locaux restent applicables.

## État vérifié après le push

- La [PR #2](https://github.com/benchamply-cmyk/Champly.fr/pull/2) est ouverte au commit [`6f7cec16c7014324b359c4fbc6dc788973b84438`](https://github.com/benchamply-cmyk/Champly.fr/commit/6f7cec16c7014324b359c4fbc6dc788973b84438). Sa base est `main` au commit `ffd80bea0ea2c11249dc4ad5dff7423a8eca8e57`. Une seconde lecture du connecteur GitHub indique `mergeable: true` ; aucune fusion n'a été effectuée.
- Le statut GitHub `netlify/benleclone/deploy-preview` est `success`. Le [déploiement Netlify de la PR](https://app.netlify.com/sites/6dca6dca-870d-499c-916b-c79f379869b2/deploys/6b18d169284eee2582eb905d) est `ready`, contexte `deploy-preview`, branche `feat/astro-v0.2`, même SHA, sans erreur signalée. Il n'est pas publié sur `champly.fr`.
- L'[aperçu public de la PR](https://deploy-preview-2--benleclone.netlify.app/fr/#nautic-development) sert les quatre sections éditoriales FR, six expertises et six applications sectorielles. La variante ES sert le hero correspondant. La balise `robots` indique `noindex,nofollow`.
- La fiche Netlify indique que le déploiement publié sur `champly.fr` reste celui de `main`/V0.1. La page `/admin/` de l'aperçu affiche encore « Se connecter avec GitHub » : l'authentification souhaitée, la sauvegarde et l'aperçu éditorial en session restent non testés.

**Mise à jour du scénario 18 de la recette v1.2 : Réussi pour le build et le déploiement de preview de ce commit.** Ce résultat ne valide pas la publication en production ni le fonctionnement du CMS après connexion. Les scénarios 1, 15, 17 et 20 restent non testés ; les autres statuts de la v1.2 ne changent pas.

**Prochaine action :** obtenir la validation distincte de la connexion CMS proposée et des textes généraux encore `proposed`, puis exécuter les essais de sauvegarde, preview, publication et retour arrière avant toute fusion de `main`.
