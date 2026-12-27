---
mot: "ODB"
titre: "Base d'objets"
niveau: 3
voir_aussi: [LOOSE, PACKFILE]
docs:
  - titre: "Documentation Git – Base d'objets"
    url: https://git-scm.com/docs/gitrepository-layout
defis:
  - affirmation: "Un objet Git peut être modifié sur place."
    reponse: faux
    explication: "Il est immuable."
    phrase: "Supprimer des fichiers de `.git/objects` à la main."
  - affirmation: "Elle vit dans `.git/objects`."
    reponse: vrai
    explication: "Les objets sont immuables."
    phrase: "Les objets sont immuables."
---

## Définition

L'**ODB** est la **base des objets** : blobs, trees, commits et tags.

## Analogie

L'entrepôt où chaque colis porte son empreinte.

## En pratique

```bash
git count-objects -vH
```

## Pièges courants

- Supprimer des fichiers de `.git/objects` à la main.
- Confondre base d'objets et index.

## À retenir

- Les objets sont immuables.
- Ils sont adressés par leur contenu.
