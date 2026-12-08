# Champly.fr V0.2 — Installation et administration

**Version :** 1.0 · **Date :** 9 décembre 2026 · **État :** développement local exécuté ; mise en production non autorisée.

## Installation locale

Prérequis : Node.js 24 et npm. Astro 7.4.14 demande au minimum Node 22.23.4.

```sh
npm ci
npm run check:content
npm run dev
```

Le site local s'ouvre sur `http://localhost:4321/`. La version de production statique se construit avec `npm run build` et se vérifie avec `npm run preview`. Netlify utilisera `npm run build`, publiera `dist/` et utilisera Node 24 selon [`netlify.toml`](netlify.toml). Aucun serveur permanent ni base de données ne sont nécessaires au site public.

La machine de développement utilisée pendant cette mission disposait de Node 22.23.3. Le build a donc été testé avec Node 24 installé **localement dans le checkout**, sans modifier Node au niveau système. Cette installation temporaire n'est pas enregistrée dans les dépendances du projet.

## Structure

| Emplacement | Rôle |
| --- | --- |
| `src/pages/` | Routes anglaise `/`, française `/fr/`, espagnole `/es/` et entrée `/admin/` |
| `src/components/PortalPage.astro` | Portail et vues de présentation |
| `src/layouts/BaseLayout.astro` | Métadonnées, langues, thème et structure commune |
| `src/content/site.*.json` | Textes par langue ; état éditorial inclus |
| `src/config/spaces.json` | Ordre et visibilité des destinations |
| `src/config/theme.json` | Couleurs, police, espacement, arrondis et logo provisoire |
| `src/config/site.json` | Contact |
| `src/content/schema.mjs` | Validation des données éditables |
| `public/navigation.js` | Gestion légère des ancres, du retour navigateur et du thème |
| `public/admin/config.yml` | Champs et backend Decap CMS |
| `public/media/` | Médias ajoutés via CMS |

Les URL `/#presentation` et `/#nautic-development` affichent des vues sur la page d'accueil ; les mêmes ancres fonctionnent sous `/fr/` et `/es/`. Les anciennes ancres `#expertises`, `#parcours`, `#methode` et `#contact` restent dirigées vers la présentation. Le navigateur conserve son historique ; les ancres ne sont pas des pages SEO indépendantes. La route `/yachting-development/` n'est pas créée ni liée publiquement.

Le JavaScript améliore l'affichage en vues. Sans JavaScript, les sections restent lisibles les unes après les autres. Le menu mobile utilise `details` et `summary`. Le site tient compte de `prefers-reduced-motion`.

## Contenus et validation

Les textes EN, FR et ES présents dans cette branche sont des **propositions de travail**. Ils évitent les qualifications, diplômes, résultats, clients et voyages non justifiés. Les expériences, formations et niveaux linguistiques sont des listes vides et masquées jusqu'à validation de données réelles. Des images peuvent être ajoutées par langue ; le graphisme géométrique provisoire sert de repli.

Chaque fichier de langue contient `editorialStatus: proposed`. En contexte Netlify `production`, le build échoue tant que les trois langues ne sont pas marquées `validated`. Le passage à `validated` doit correspondre à une revue éditoriale réelle, pas à une simple opération technique. Les règles contrôlent aussi les champs obligatoires, les identifiants de section, les chemins médias et le contraste des textes sur les fonds clair et sombre (seuil 4,5:1).

Un changement de couleurs qui fait échouer `npm run check:content` doit être corrigé avant toute publication. La visibilité et l'ordre des sections de présentation sont éditables ; les expériences, formations et langues vides ne sont jamais affichées comme faits.

## Administration Decap CMS

La route `/admin/` charge Decap CMS 3.19.0. Son écran de connexion GitHub a été vérifié localement. **L'authentification, la sauvegarde et la publication d'un contenu n'ont pas été testées** : aucune connexion OAuth externe n'a été créée.

La configuration cible le dépôt `benchamply-cmyk/Champly.fr` et la branche `main`, avec `editorial_workflow`. Les contrôles de publication des collections sont actuellement désactivés (`publish: false`). Cela permet de préparer une revue de brouillons par pull request après connexion, sans action de publication depuis l'éditeur. La [documentation Decap](https://decapcms.org/docs/configuration-options/) avertit que le CMS écrit sur le dépôt et la branche configurés même lorsqu'on ouvre son interface sur une preview ou en local. Ne pas faire d'essai de sauvegarde sur `main` sans l'autorisation distincte d'écriture distante prévue dans le cahier.

Après validation du périmètre et des permissions, configuration externe à effectuer :

1. Créer une application OAuth GitHub dédiée au CMS, avec callback `https://api.netlify.com/auth/done`.
2. Installer le fournisseur GitHub dans **Netlify > Project configuration > Security > OAuth**, en conservant le secret seulement dans Netlify.
3. Vérifier que le compte éditeur a les droits GitHub nécessaires sur le dépôt et que les règles de protection de `main` correspondent au processus de publication voulu.
4. Tester sur une branche de travail explicitement configurée : connexion, modification d'un contenu témoin, sauvegarde, pull request, rebuild et rendu.
5. Après approbation de mise en production, décider si `publish: true` peut être activé pour permettre la publication depuis l'interface, puis tester un vrai cycle complet.

Les étapes OAuth ci-dessus suivent les documentations officielles [Netlify](https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/) et [Decap GitHub](https://decapcms.org/docs/github-backend/). [Git Gateway est déprécié](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/) et n'est pas utilisé.

## Prévisualisation et mise en production

Le dépôt ciblé est actuellement relié au déploiement public Netlify, mais les réglages détaillés de build et le déclenchement automatique d'un futur Deploy Preview n'ont pas été vérifiés. Une pull request sur le dépôt relié est le mécanisme prévu pour obtenir une [URL Netlify de prévisualisation distincte](https://docs.netlify.com/deploy/deploy-types/deploy-previews/). Les builds non produits incluent `noindex,nofollow` dans les pages HTML ; cela reste une mesure de non-indexation au mieux.

**Aucun push, pull request, changement OAuth, tag distant, fusion ni déploiement de cette V0.2 n'a été effectué.** Avant une pull request, vérifier la cible Netlify, ses accès et ses éventuels coûts. La fusion dans `main` déclencherait vraisemblablement la production puisque ce dépôt alimente le site public ; elle exige donc une validation distincte. La branche locale `feat/astro-v0.2` et le commit V0.1 connu assurent pour l'instant la séparation du développement.

Retour arrière à préparer et tester avant fusion : conserver un tag V0.1 sur le commit `ffd80bea0ea2c11249dc4ad5dff7423a8eca8e57` après autorisation ; en cas de problème après publication, revenir par une nouvelle modification Git fondée sur ce commit ou redéployer son artefact depuis Netlify. Le mécanisme exact dépendra des paramètres Netlify à contrôler.

## Limites

- L'index du projet local est absent et le dossier `sources/` est vide ; le cahier joint et le dépôt explicitement cité ont servi de références.
- Les contenus professionnels proposés n'ont pas reçu de validation éditoriale finale.
- Le CMS n'est pas annoncé comme opérationnel tant qu'une connexion et une sauvegarde réelles n'ont pas été vérifiées.
- Le futur mini-site Yachting et les contenus spécialisés restent hors périmètre.
