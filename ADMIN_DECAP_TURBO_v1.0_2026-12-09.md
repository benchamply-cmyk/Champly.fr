# Administration Decap Turbo — Champly.fr

**Version :** 1.0 · **Date :** 9 décembre 2026 (Europe/Paris) · **Source propriétaire :** Benjamin Champly pour les décisions ; Decap Turbo, GitHub et ce dépôt pour les états vérifiés.

## État

- **VALIDÉ :** Decap Turbo Free, sans abonnement payant, limité au seul dépôt `benchamply-cmyk/Champly.fr`.
- **EXÉCUTÉ :** site Champly.fr créé dans Decap Turbo, identifiant `b8e92140-123e-4dcf-87ec-97c786e965fb` ; backend `turbo-github` configuré sur cette branche de travail.
- **VÉRIFIÉ :** formule active Free (un site, un utilisateur, 100 sauvegardes CMS et 5 Go par mois). L'application GitHub Decap Turbo et le filtre interne Decap autorisent uniquement `benchamply-cmyk/Champly.fr`. Le membre du site dispose du rôle `Full access`.
- **NON TESTÉ :** connexion depuis `/admin/`, sauvegarde, aperçu dans l'éditeur et sur Netlify, publication et retour arrière.

## Branche de test

Sur cette branche, `public/admin/config.yml` cible `feat/decap-turbo-free`. Decap écrit sur la branche indiquée dans ce fichier même si `/admin/` est ouvert dans un aperçu Netlify. Les futurs essais d'enregistrement doivent donc utiliser l'aperçu de cette branche. Avant toute fusion vers `main`, remplacer cette valeur par `main` et refaire la vérification du fichier de configuration. Ne pas utiliser une sauvegarde CMS pour des données privées : le dépôt GitHub est public.

Le site Turbo conserve `main` comme branche par défaut et lit sa configuration dans `public/admin/config.yml`. Il signale encore l'ancien backend GitHub tant que `main` n'a pas reçu la nouvelle configuration. Cela n'empêche pas un aperçu de branche d'utiliser le backend Turbo de sa propre configuration.

## Parcours prévu après autorisation

1. Ouvrir la Deploy Preview de la branche et contrôler l'affichage « Login with Turbo ».
2. Se connecter avec le compte autorisé, puis vérifier la lecture des collections.
3. Modifier un champ neutre de test, enregistrer un brouillon et vérifier le commit ainsi que la PR temporaire créés sur la branche de test.
4. Vérifier la prévisualisation Decap et la Deploy Preview Netlify ; remettre ensuite la valeur initiale, puis vérifier le retour arrière.
5. Si ces essais réussissent, préparer une configuration ciblant `main` et la faire relire avant fusion. Les textes généraux EN/FR/ES demeurent `proposed` : leur validation éditoriale reste une condition distincte pour que le build de production réussisse.

## Sources

- [Connexion Decap Turbo](https://decapcms.org/docs/turbo-connecting-a-site/) et [formule Free](https://decapcms.org/docs/turbo-billing/), documentation officielle consultée le 9 décembre 2026.
- Tableau de bord Decap Turbo et installation GitHub vérifiés le 9 décembre 2026.
- [PR #2](https://github.com/benchamply-cmyk/Champly.fr/pull/2), fusionnée sur `main` au commit `690fe42660d0724d2a22e979d7bb352b20de566a`.
