# Mon portfolio

Un portfolio réalisé en **HTML, CSS et JavaScript**, avec un fond sombre et des touches de violet. Ce projet permet de présenter mon parcours et mes réalisations, tout en pratiquant le développement web en équipe.

## Les pages du site

| Page | Rôle |
| --- | --- |
| `index.html` | Accueil et liens vers la présentation et les projets |
| `a-propos.html` | Présentation et apprentissage |
| `projets.html` | Présentation des réalisations |
| `contact.html` | Coordonnées à compléter |

## Les fichiers communs

- `style.css` : couleurs, mise en page et adaptation aux écrans.
- `main.js` : ouverture et fermeture du menu hamburger.
- `SuperHero.png` : image de fond et illustration du projet.
- `favicon.svg` : icône violette dans les onglets du navigateur.

Le site ne nécessite ni installation de dépendances ni compilation. Les commentaires du code sont en français.

## Ouvrir le site

Ouvrir `index.html` dans un navigateur. Avec VS Code et l’extension Live Server déjà installée, on peut aussi faire un clic droit sur ce fichier, puis choisir **Open with Live Server**.

Après une modification, enregistrer le fichier et recharger la page. Utiliser **Ctrl + F5** si le navigateur conserve une ancienne version.

## Responsive et menu hamburger

- Au-dessus de **1 024 px** : menu classique.
- Jusqu’à **1 024 px** : menu hamburger pour tablette et téléphone.
- Jusqu’à **768 px** : cartes sur une colonne.
- Jusqu’à **480 px** : boutons principaux sur toute la largeur et espacements réduits.

Le JavaScript agit sur le DOM : il sélectionne les éléments HTML et ajoute ou retire la classe `menu-open`. Le CSS affiche alors les liens ou les masque. Le menu se ferme aussi avec **Échap**, après le choix d’un lien ou lors d’un clic extérieur. Sans JavaScript, les liens restent visibles.

## Travailler à plusieurs

Avant de commencer, annoncer la tâche et les fichiers concernés. Par exemple :

| Personne | Tâche possible | Fichiers concernés |
| --- | --- | --- |
| A | Améliorer la présentation | `a-propos.html` |
| B | Ajouter une réalisation | `projets.html` |
| C | Compléter les coordonnées | `contact.html` |
| D | Améliorer le menu mobile | `main.js`, `style.css` et les quatre pages HTML |

`style.css` et `main.js` sont partagés par toutes les pages : se coordonner avant de les modifier. Le menu est répété dans les quatre fichiers HTML ; toute modification de ses liens doit être appliquée aux quatre pages.

### Règles simples

- Une branche par tâche, avec un nom clair.
- Garder du HTML, du CSS et du JavaScript simples.
- Écrire les commentaires et les textes en français.
- Préserver les couleurs et la cohérence du site.
- Faire des commits courts, avec un message qui explique le changement.
- Faire relire les changements par un autre membre avant de les fusionner.
- Ne pas ajouter de mots de passe, de clés privées ou de coordonnées sans accord.

## Commandes Git Bash

Les commandes suivantes s’exécutent dans **Git Bash**. Remplacer les exemples d’adresse de dépôt et de branche par ceux de votre équipe. Les exemples utilisent `main` comme branche commune ; si votre dépôt utilise un autre nom, le remplacer.

### 1. Se placer dans le projet existant

```bash
cd /c/Users/soufi/Desktop/html-css-preexam
git status
git branch --show-current
git remote -v
```

`git status` affiche les fichiers modifiés. `git branch --show-current` affiche la branche actuelle. `git remote -v` affiche l’adresse du dépôt distant s’il est configuré.

### 2. Récupérer le projet sur un autre ordinateur

Se placer dans le dossier qui doit accueillir le projet, puis utiliser l’adresse fournie par l’équipe :

```bash
git clone URL_DU_DEPOT
cd NOM_DU_DOSSIER_CREE
```

Ne pas cloner le dépôt à l’intérieur de la copie existante du projet.

### 3. Commencer une tâche

Avant de changer de branche, vérifier que les modifications en cours ont été enregistrées dans un commit ou mises de côté volontairement.

```bash
git status
git switch main
git pull --ff-only origin main
git switch -c codex/ameliorer-a-propos
```

`pull --ff-only` récupère les changements sans créer automatiquement un commit de fusion. Si la commande refuse de continuer, examiner la différence avec l’équipe au lieu de forcer.

### 4. Enregistrer ses changements

Exemple pour une modification de la page À propos :

```bash
git diff
git add a-propos.html
git diff --staged
git commit -m "Améliore la présentation de la page À propos"
```

`git diff` montre les changements. `git add` sélectionne les fichiers à inclure. `git diff --staged` permet de vérifier cette sélection. `git commit` enregistre une étape dans l’historique local.

Adapter la liste des fichiers à la tâche. Par exemple :

```bash
git add index.html a-propos.html projets.html contact.html style.css main.js
```

### 5. Envoyer sa branche

```bash
git push -u origin codex/ameliorer-a-propos
```

Sur la plateforme du dépôt, ouvrir une **pull request** ou **merge request** vers `main`. Décrire les changements, les vérifications faites et demander une relecture. Après le premier envoi de cette branche, `git push` suffit pour envoyer les commits suivants.

### 6. Récupérer les changements de l’équipe pendant une tâche

Avec un espace de travail propre, rester sur sa branche de travail puis lancer :

```bash
git fetch origin
git merge origin/main
```

En cas de conflit, ouvrir les fichiers signalés. Discuter avec la personne concernée, garder le contenu voulu et retirer les marqueurs `<<<<<<<`, `=======` et `>>>>>>>`. Vérifier ensuite le site, puis terminer la fusion :

```bash
git add FICHIER_CORRIGE
git commit
git push
```

Pour annuler une fusion en cours et revenir à la situation précédente :

```bash
git merge --abort
```

Éviter `git push --force` sur les branches partagées.

### 7. Après la fusion de la tâche

```bash
git switch main
git pull --ff-only origin main
```

Créer ensuite une nouvelle branche pour la prochaine tâche.

### Si le projet n’est pas encore un dépôt Git

Cette étape est à effectuer **une seule fois par la personne qui prépare le dépôt commun**, uniquement si `git status` indique que le dossier n’est pas un dépôt Git.

Créer d’abord un dépôt distant vide, sans README généré automatiquement. Puis, depuis le dossier du projet :

```bash
git init -b main
```

Créer un fichier `.gitignore` contenant :

```gitignore
.history/
.vscode/
Thumbs.db
.DS_Store
```

Enregistrer les fichiers utiles et envoyer le projet :

```bash
git add .gitignore README.md index.html a-propos.html projets.html contact.html style.css main.js SuperHero.png favicon.svg
git commit -m "Ajoute le portfolio et sa documentation"
git remote add origin URL_DU_DEPOT
git push -u origin main
```

Les autres membres peuvent ensuite utiliser `git clone`. Ces commandes supposent que Git est installé et que chaque membre dispose des accès nécessaires au dépôt.

## Vérifications avant de partager

- [ ] Les quatre pages s’ouvrent et leurs liens fonctionnent.
- [ ] « En savoir plus » mène à À propos.
- [ ] « Voir mes projets » mène à Projets.
- [ ] La page actuelle est indiquée dans le menu.
- [ ] Le menu hamburger s’ouvre et se ferme sur téléphone et tablette.
- [ ] Le clavier permet de parcourir les liens et Échap ferme le menu.
- [ ] Aucun texte ou bouton ne déborde horizontalement.
- [ ] Les images, le CSS, le JavaScript et l’icône se chargent sans erreur 404.
- [ ] Le rendu a été regardé sur ordinateur, tablette et téléphone, ou avec la simulation du navigateur.

Tailles utiles pour vérifier le rendu : **360 px**, **390 px**, **768 px**, **1 024 px** et **1 440 px** de largeur. Vérifier également le passage entre 1 024 et 1 025 px et le mode paysage.

## À compléter

- Ajouter les coordonnées souhaitées dans `contact.html` : la page ne contient pas encore de moyen de contact actif ni de formulaire d’envoi.
- Personnaliser le parcours dans `a-propos.html`.
- Ajouter de vrais projets au fur et à mesure dans `projets.html`.
- Ajouter ici les noms des membres et l’adresse du dépôt lorsque l’équipe est constituée.
# portfolio
