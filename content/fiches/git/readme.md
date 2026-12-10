---
mot: README
titre: README
niveau: 1
voir_aussi: [LICENCE, DEPOT, HOTE, CLONE]
docs:
  - titre: GitHub – À propos des fichiers README
    url: https://docs.github.com/fr/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
defis:
  - affirmation: "Le README est obligatoire pour que Git fonctionne."
    reponse: faux
    explication: "Il sert aux humains : Git s'en moque."
    phrase: "L'oublier : un projet sans explication fait fuir les visiteurs."
  - affirmation: "Le fichier `README.md` s'affiche sur la page d'accueil du dépôt."
    reponse: vrai
    explication: "GitHub le rend en Markdown."
    phrase: "`README.md`, en Markdown."
---

## Définition

Le **README** est le **fichier d'accueil** d'un projet : il explique à quoi il sert, comment l'installer et l'utiliser. C'est la première chose qu'un visiteur lit.

## Analogie

La notice sur la boîte d'un appareil.

## En pratique

```bash
cat > README.md <<'TXT'
# Mon projet
Une petite application de liste de courses.
Installation : npm install
TXT
git add README.md && git commit -m "Ajoute le README"
```

## Pièges courants

- L'oublier : un projet sans explication fait fuir les visiteurs.
- Le laisser périmé : les consignes ne marchent plus.

## À retenir

- À écrire en premier.
- `README.md`, en Markdown.
