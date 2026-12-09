# Champly.fr V0.2 — Installation, contenu et administration

**Version :** 1.1 · **Date :** 9 décembre 2026 · **État :** branche de revue, sans fusion ni publication en production. Ce document actualise [la version 1.0](README_V0.2_v1.0.md), conservée comme historique.

## État des environnements

- `main` est la seule branche permanente de production. `champly.fr` sert encore la V0.1 au commit `ffd80bea0ea2c11249dc4ad5dff7423a8eca8e57`.
- La [PR #2](https://github.com/benchamply-cmyk/Champly.fr/pull/2) part de `feat/astro-v0.2`. Sa [Deploy Preview Netlify](https://deploy-preview-2--benleclone.netlify.app/) a été vérifiée `ready` pour le commit initial `e70e97c2ff7a168e43d0fea834bde4b17f463ede`. Vérifier de nouveau son commit et son rendu après chaque push.
- Le [tag V0.1](https://github.com/benchamply-cmyk/Champly.fr/tree/v0.1-before-astro-2026-12-09) existe et pointe vers le commit de production ci-dessus. Il ne constitue pas encore un test de restauration.

## Lancer le site localement

Node 24 est défini dans `.nvmrc` et `netlify.toml` ; Astro exige au minimum Node 22.23.4.

```sh
npm ci
npm run check:content
npm run dev
```

Ouvrir `http://localhost:4321/`. `npm run build` génère `dist/` et `npm run preview` permet de voir ce build. Netlify utilise `npm run build` et publie `dist/`.

## Pages et contenu

`/` est le portail anglophone, avec `/fr/` et `/es/` pour les autres langues. `#presentation` et `#nautic-development` ouvrent les vues correspondantes ; les anciennes ancres de V0.1 pointent vers la présentation. Le futur `/yachting-development/` n'est pas publié. Les ancres ne sont pas des pages SEO distinctes.

Les textes et métadonnées sont dans `src/content/site.en.json`, `site.fr.json` et `site.es.json`. Le portail et les vues partagent `src/components/PortalPage.astro`, le layout et les styles. `src/config/theme.json` contient les paramètres graphiques ; `src/config/spaces.json` pilote l'ordre et la visibilité des trois destinations existantes.

La V0.1 publiée sert de source pour la base de travail ajoutée aux trois langues. Les entrées d'expérience, formation et langues ont été remplies dans les données CMS, mais restent `visible: false` tant que les noms, périodes, établissement et niveaux ne sont pas confirmés. Elles ne s'affichent pas sur le site. Les formulations visibles et leurs traductions restent `editorialStatus: proposed`. En contexte `production`, le build les bloque tant qu'une revue éditoriale réelle n'a pas conduit à `validated` pour les trois langues. Une simple sauvegarde dans le CMS ne vaut pas validation.

### Ajouter une activité plus tard

Une vue courte du portail utilise `/#nom-court` et ses équivalents `/fr/#nom-court`, `/es/#nom-court`. Une activité avec plusieurs pages ou métadonnées propres utilise `/nom-court/`. Ajouter la section ou route Astro, les textes des trois langues et son lien de navigation seulement quand le contenu existe. Le layout et le thème sont réutilisés ; il n'est pas prévu de construire un moteur générique pour ce site vitrine. Le schéma, le portail et la navigation comportent actuellement des identifiants fixes : les élargir ensemble lors de l'ajout d'une destination. Ne pas publier de lien vide ou fictif.

## Administration : état réel et cible proposée

`/admin/` charge Decap CMS 3.19.0. **La connexion, la lecture et l'écriture de contenu n'ont pas été vérifiées.** Le backend actuel est GitHub et affiche « Login with GitHub » : il ne correspond plus à la préférence exprimée par l'utilisateur. Les commandes de publication restent masquées (`publish: false`). Les zones de prévisualisation des collections traductions et réglages sont maintenant activées dans la configuration, mais leur rendu après authentification n'a pas été vérifié ; elles ne doivent pas être présentées comme une prévisualisation fidèle du site avant un essai réel. La Deploy Preview Netlify reste la référence visuelle après enregistrement d'un brouillon.

La préférence validée est une connexion avec la même adresse e-mail que le compte administrateur Netlify ; il n'est pas nécessaire de partager la session du tableau de bord Netlify. [Netlify Git Gateway est déprécié](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/). **Decap Turbo est proposé** : il permet un compte distinct par e-mail et annonce une offre gratuite d'un site et d'un utilisateur. Sa mise en place impose une nouvelle connexion du dépôt GitHub et un `turbo_site_id` ; elle n'est pas autorisée ni exécutée à ce stade. Ne pas remplacer le backend par un identifiant fictif.

Le flux cible pour mettre à jour le site rapidement depuis `/admin/` est : modifier → enregistrer un brouillon → voir la Deploy Preview → publier dans `main` → laisser Netlify reconstruire automatiquement. Une fois la connexion et les permissions testées sur une branche prévue à cet effet, retirer `publish: false` et vérifier qu'une publication rejoint bien `main`. Le CMS peut écrire dans le dépôt configuré même lorsqu'il est ouvert sur une URL de preview : contrôler la branche avant tout essai de sauvegarde.

## Réglages proposés, non appliqués

- Une seule branche permanente : `main`. Les changements de code passent par des branches et PR temporaires ; chaque PR obtient une Deploy Preview.
- Publication automatique Netlify de `main` après fusion ou publication CMS ; aucun déploiement manuel supplémentaire pour une modification de texte.
- Protection contre suppression et réécriture forcée de `main`. Vérifier la compatibilité des règles de revue avec les commits du CMS avant de les activer.
- `noindex` sur les previews, contrôle des droits d'accès à la preview si nécessaire ; tag V0.1 conservé et procédure de retour arrière testée avant la première fusion V0.2.

## Limites et prochaine étape

Le dépôt est rattaché au projet CHP-SERVICES par confirmation de l'utilisateur du 9 décembre 2026. La nouvelle connexion du CMS, ses permissions, la sauvegarde réelle, l'aperçu éditorial, la publication, la recette du nouveau commit en ligne et les contenus professionnels finaux ne sont pas vérifiés. La V0.2 ne doit pas être fusionnée ou annoncée comme opérationnelle avant ces contrôles et la validation de production.

**Prochaine étape :** contrôler le build et la preview de la PR mise à jour ; obtenir la validation spécifique de l'option d'authentification retenue ; tester le CMS de bout en bout ; faire approuver les textes.
