---
mot: REM
titre: Unité rem
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Unité rem
  url: https://developer.mozilla.org/fr/docs/Web/CSS/length
defis:
- affirmation: rem se calcule à partir de la police de l'élément racine.
  reponse: vrai
  explication: Une taille en rem ne se cumule pas quand les éléments sont imbriqués.
  phrase: Une taille en rem ne se cumule pas quand les éléments sont imbriqués.
- affirmation: rem se calcule à partir de la police de l'élément parent.
  reponse: faux
  explication: Em dépend de l'élément courant ou de son parent, rem de la racine.
  phrase: 'Confondre rem et em : em dépend de l''élément courant ou de son parent, rem de la racine.'
---

## Définition

rem est **une unité CSS relative à la taille de police de l'élément racine**. Elle permet à la mise en page de suivre le réglage de l'utilisateur.

## Analogie

Mesurer tous les meubles avec la même règle posée à l'entrée, au lieu d'une règle différente par pièce.

## En pratique

```text
html { font-size: 100%; }
h1 { font-size: 2rem; } /* deux fois la taille de la racine */
.carte { padding: 1rem; }
.carte p { font-size: 0.875rem; }
```

## Pièges courants

- Confondre rem et em : em dépend de l'élément courant ou de son parent, rem de la racine.
- Fixer la racine en pixels : garder un pourcentage pour respecter le réglage du navigateur.

## À retenir

- Une taille en rem ne se cumule pas quand les éléments sont imbriqués.
- Le réglage de police de l'utilisateur est respecté.
