# Mon portfolio 🚀

Un petit coin du web pour me présenter, montrer mes projets et progresser en HTML, CSS et JavaScript !

## Au programme ✨

- 🏠 **Accueil** : bienvenue sur mon portfolio.
- 👋 **À propos** : ma présentation et ce que j’apprends.
- 💻 **Projets** : mes réalisations.
- 📬 **Contact** : mes coordonnées, à compléter.

Le site s’adapte aux ordinateurs, tablettes et téléphones, avec un menu hamburger sur les petits écrans 🍔

## Les fichiers 🧩

| Fichier | À quoi ça sert ? |
| --- | --- |
| `index.html` | La page d’accueil |
| `a-propos.html` | Ma présentation |
| `projets.html` | Mes projets |
| `contact.html` | Me contacter |
| `style.css` | Le look du site et la version mobile |
| `main.js` | Ouvrir et fermer le menu |
| `SuperHero.png` | L’image de fond |
| `favicon.svg` | La petite icône de l’onglet |

## Lancer le site ▶️

Ouvre **index.html** dans ton navigateur. Aucune installation nécessaire !

Tu peux aussi utiliser **Live Server** dans VS Code si tu l’as installé.

## On code ensemble 🤝

1. On se répartit les tâches avant de commencer.
2. Chacun travaille sur sa branche Git.
3. On se prévient avant de toucher à `style.css` ou `main.js` : ils servent à toutes les pages.
4. On teste, puis on demande une relecture avant de fusionner.

Les commentaires restent en français. Si tu modifies les liens du menu, pense aux **quatre pages** !

## Git Bash : les commandes utiles 🛠️

### Récupérer le projet — première fois seulement

Remplace `URL_DU_DEPOT` et `NOM_DU_DOSSIER` par les bonnes valeurs. Si tu as déjà le projet sur ton ordinateur, passe à la suite.

```bash
# Télécharger le projet
git clone URL_DU_DEPOT
cd NOM_DU_DOSSIER
```

### Commencer une tâche

Ouvre Git Bash dans le dossier du projet. Avant de changer de branche, termine et enregistre ton travail en cours.

```bash
# Vérifier les changements en cours
git status

# Récupérer la dernière version de la branche commune
git switch main
git pull --ff-only origin main

# Créer sa branche : choisis un nom qui décrit ta tâche
git switch -c codex/ma-modification
```

Ces exemples utilisent `main`. Adapte ce nom si votre branche commune s’appelle autrement.

### Enregistrer et partager son travail

Exemple pour une modification de la page À propos : adapte le fichier et le message à ta tâche.

```bash
# Regarder ce qui a changé
git diff

# Choisir le fichier à enregistrer
git add a-propos.html
git diff --staged

# Enregistrer et envoyer les changements
git commit -m "Améliore la page À propos"
git push -u origin codex/ma-modification
```

Ensuite, ouvre une **pull request** (ou **merge request**) sur la plateforme du dépôt et demande une relecture à ton équipe. Après la fusion, reviens sur `main` et récupère la nouvelle version avec `git pull --ff-only origin main`.

Un conflit ? Pas de panique : regarde les fichiers signalés avec la personne concernée. Évite de forcer l’envoi avec `git push --force`.

## Avant de partager ✅

- [ ] Les quatre pages et leurs liens fonctionnent.
- [ ] Le menu hamburger s’ouvre et se ferme.
- [ ] Le site reste lisible sur téléphone et tablette.
- [ ] Les images s’affichent et la console ne montre pas d’erreur.

💡 Le dossier `.history` contient des sauvegardes locales. Ajoute `.history/` dans `.gitignore` pour éviter de les partager.

## La suite 🌱

Ajouter mes coordonnées, enrichir ma présentation et publier de nouveaux projets. Une amélioration à la fois !