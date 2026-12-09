# Champly.fr V0.2 — Administration et intégration éditoriale

**Version :** 1.2 · **Date :** 9 décembre 2026 (Europe/Paris) · **Source propriétaire des exigences :** missions CMS V1.0 et intégration éditoriale V1.0 fournies par Benjamin Champly le 9 décembre 2026. **État de ce document :** travail sur la branche de la PR #2, avant validation de production. Les [versions 1.0](README_V0.2_v1.0.md) et [1.1](README_V0.2_v1.1_2026-12-09.md) sont conservées.

## Audit de la PR #2 avant cette intégration — VÉRIFIÉ

La PR contenait Astro, trois langues, le portail `/`, deux espaces par ancre, un thème clair/sombre et une page `/admin/` Decap. Le CMS ne gérait que les fichiers de traduction et trois réglages ; les collections métier, médias structurés, articles et parcours maritime manquaient. La connexion affichait « Login with GitHub ». La prévisualisation était activée dans la configuration, sans essai après connexion. Le workflow éditorial avait `publish: false`, ce qui masquait la publication. Le site de production restait en V0.1.

## Architecture retenue — EXÉCUTÉ sur la branche de travail

Decap CMS reste l'interface d'administration. Dix rubriques métier sont configurées : Profile, Expertise, Industry Applications, Experience, Maritime Journey, Insights, Opportunities, Contact, Navigation et Appearance. Deux rubriques complémentaires gèrent les textes généraux par langue et la page Nautic Development. Les éléments répétables sont des listes dans des fichiers JSON uniques : ajout, suppression, ordre et visibilité se font dans le CMS, sans créer de fichier à la main. Ce choix garde une structure simple pour un site vitrine ; une très grande liste pourrait devenir moins confortable sur smartphone.

| Source de référence | Usage public actuel |
| --- | --- |
| `src/content/site.en.json`, `.fr.json`, `.es.json` | Portail et présentation généraliste, métadonnées et libellés de navigation |
| `src/content/admin/nautic-editorial.json` | Hero, Professional Profile et titres des deux sections de la page nautique |
| `src/content/admin/expertise.json` | Six expertises Nautic Development |
| `src/content/admin/industry-applications.json` | Six applications sectorielles, toujours présentées comme contributions potentielles |
| `src/content/admin/profile.json` | Nom partagé, diplôme et langues confirmés, photo et variantes facultatives |
| `src/content/admin/experience.json` | Deux anciens brouillons V0.1 invisibles ; futures expériences publiées dans la présentation |
| `src/content/admin/insights.json` | Aucun article inventé ; routes `/insights/<slug>/` et équivalents FR/ES générées uniquement pour les articles publiés, visibles et traduits |
| `src/content/admin/maritime-journey.json` | Vide ; aucun convoyage France–Tahiti publié faute de données confirmées |
| `src/content/admin/opportunities.json` | Vide/invisible ; aucune disponibilité non confirmée ajoutée |
| `src/config/site.json`, `spaces.json`, `theme.json` | Contact, navigation/ordre/visibilité, identité visuelle |

Les quatre sections Nautic Development validées par Benjamin Champly sont intégrées dans l'ordre 10/20/30/40. Le contact suit en position 50. Les textes EN/FR/ES proviennent du document éditorial V1.0 ; les identifiants, ordres et visibilités sont communs aux langues. Une traduction manquante sur une fiche publiée empêche sa publication locale via la validation, ou empêche la route d'article correspondante d'être générée. Aucun texte de contenu nautique n'est codé dans le composant. La présentation généraliste conserve ses textes visibles.

Les anciens champs nautiques et les anciens tableaux d'expérience/formation/langues ont été retirés des fichiers de traduction pour éviter deux sources d'édition. Deux expériences issues de la V0.1 sont conservées comme brouillons masqués dans la nouvelle collection. Le diplôme et les trois langues proviennent de la référence éditoriale fournie ; aucun établissement, période ni niveau de langue n'a été ajouté.

## Utiliser `/admin/` après mise en service

1. Ouvrir `/admin/` et se connecter avec le compte CMS qui sera créé avec la même adresse e-mail que le compte Netlify administrateur. **Ce compte et cette connexion ne sont pas encore créés.** Le bouton actuel est encore « Se connecter avec GitHub ».
2. Ouvrir la rubrique voulue. Les contenus Nautic Development sont dans **Nautic Development content**, **Expertise** et **Industry Applications**. Les données globales sont dans **Profile**, **Contact**, **Navigation** et **Appearance**. Les textes du portail et de la présentation sont dans **Content by language**.
3. Modifier les champs EN, FR et ES. Pour une nouvelle expertise ou application, renseigner un identifiant stable en minuscules avec des tirets, les trois textes et l'ordre ; garder `draft`/`visible: false` tant que la fiche n'est pas prête. Ne mettre dans le dépôt public aucune information confidentielle, même dans un brouillon.
4. Utiliser l'aperçu intégré pour relire les contenus nautiques, puis la Deploy Preview Netlify pour vérifier le site complet. Les aperçus intégrés utilisent des gabarits proches des sections publiques ; leur fidélité après connexion reste à tester.
5. Le workflow cible est **Enregistrer le brouillon → consulter la preview → Publier**. Avec Decap et GitHub, l'enregistrement crée une branche et une PR temporaires ; publier fusionne cette PR dans `main`, ce qui déclenche un build Netlify. Ces opérations n'ont pas encore été testées avec le compte final. Une sauvegarde dans `/admin/` peut écrire sur la branche configurée même si l'interface est ouverte sur une URL de preview.

Les images s'enregistrent sous `public/media/`. Les champs d'image refusent les URL externes dans l'interface et limitent les uploads à 5 Mo ; les CV PDF sont limités à 3 Mo. Le build vérifie les chemins, les PDF et les textes alternatifs nécessaires. Les secrets ne vont ni dans le CMS ni dans le dépôt. Le formulaire de contact est désactivé ; son activation future exige aussi que la détection Netlify Forms soit activée sur le site. Aucun formulaire n'a été testé.

## Réglages graphiques et navigation

Le thème Monochrome Minimalist reste la base. Appearance expose les palettes clair/sombre, logos, favicon, typographies, tailles, espacements, boutons, cartes, animations et thème par défaut. Les paramètres utilisés alimentent les variables CSS centralisées ; les combinaisons de texte/fond et de bouton sont bloquées au build si le contraste tombe sous 4,5:1. L'interface CMS ne peut pas injecter de CSS, HTML ou JavaScript arbitraire dans le thème.

Navigation permet de réordonner ou masquer les trois espaces existants et les cinq sections Nautic Development, ainsi que de régler leur présence selon le format d'écran. Les destinations sont limitées aux ancres déjà implémentées. Convention simple : `/#nom-court` pour une vue du portail ; `/nom-court/` pour un mini-site indépendant. Le futur `/yachting-development/` est réservé, sans route ni lien. Ajouter une nouvelle route exige d'abord sa création dans le code ; ajouter une entrée de menu ne crée pas une application.

## État de publication et accès — À CONFIRMER

Les contenus Nautic Development V1.0 sont **VALIDÉS sur le plan éditorial** par le document utilisateur. Ils sont marqués `published` dans les données locales afin d'être visibles dans la preview de la branche. Les trois fichiers de site généraux restent `editorialStatus: proposed` ; le build de production est bloqué tant que leur validation n'est pas faite. Le contenu nautique n'est donc pas autorisé pour champly.fr par cette seule intégration.

Le backend CMS reste `github` dans la branche, faute de nouvelle connexion autorisée. Il ne répond pas encore au souhait d'un compte autonome avec la même adresse e-mail que Netlify. **PROPOSÉ :** Decap Turbo, après examen des conditions et permission limitée au dépôt. [La documentation Decap](https://decapcms.org/docs/turbo-getting-started/) indique qu'un compte distinct par e-mail et l'installation de l'application GitHub sont nécessaires ; [le plan Free](https://decapcms.org/docs/turbo-billing/) annonce un site, un utilisateur, 100 sauvegardes CMS par mois et 5 Go de contenu/médias. Ces limites et coûts doivent être recontrôlés avant l'ouverture du compte. [Git Gateway est déprécié](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/).

Une connexion CMS, une permission GitHub, une modification de règle de branche et un réglage Netlify sont des opérations externes distinctes. Elles n'ont pas été exécutées dans cette intégration. Le rôle du compte, la protection de `main` et la publication par le CMS doivent être testés avant toute fusion V0.2. L'activation de Decap Turbo, l'activation des formulaires et la publication en production demandent des validations séparées.

## Démarrer et vérifier localement

Utiliser Node 24, puis `npm ci`, `npm run check:content` et `npm run build`. Le build produit `dist/`; `npm run preview` permet de voir le résultat local. Les résultats détaillés sont dans [la recette v1.2](RECETTE_V0.2_v1.2_2026-12-09.md).

**Prochaine action :** pousser cette branche dans la PR #2 sur autorisation de l'utilisateur, vérifier sa Deploy Preview et les checks, puis faire valider la connexion CMS proposée et la publication de la V0.2.
