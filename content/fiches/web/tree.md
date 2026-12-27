---
mot: TREE
titre: Arbre DOM
niveau: 1
voir_aussi: [NODE, ELEMENT]
docs:
  - titre: MDN – DOM
    url: https://developer.mozilla.org/en-US/docs/Glossary/DOM
defis:
  - affirmation: "Le navigateur construit une structure en arbre à partir du HTML qu'il reçoit."
    reponse: vrai
    explication: "Cet arbre, le DOM, relie chaque élément à son parent et à ses enfants."
    phrase: "Croire que le DOM est le HTML brut : c'est un arbre reconstruit par le navigateur."
  - affirmation: "Le DOM est un fichier stocké sur le serveur, qui ne change jamais."
    reponse: faux
    explication: "Le DOM existe dans le navigateur et peut être modifié par le JavaScript."
    phrase: "Penser que le DOM ne change jamais : le JavaScript peut ajouter, retirer ou modifier ses nœuds."
---

## Définition

L'**arbre DOM** est la structure que le navigateur construit à partir du HTML : chaque élément est un **nœud** relié à un parent et à des enfants. Le JavaScript peut le lire et le modifier.

## Analogie

L'arborescence d'un dossier : un dossier racine contient des sous-dossiers, qui contiennent des fichiers.

## En pratique

```text
body
├── h1
└── p
```

## Pièges courants

- Croire que le DOM est le HTML brut : c'est un arbre reconstruit par le navigateur.
- Penser que le DOM ne change jamais : le JavaScript peut ajouter, retirer ou modifier ses nœuds.

## À retenir

- DOM = arbre des nœuds construit par le navigateur.
- Le JavaScript peut le modifier en direct.
