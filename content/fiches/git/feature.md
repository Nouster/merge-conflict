---
mot: FEATURE
titre: Branche de fonctionnalité
niveau: 1
voir_aussi: [BRANCHE, MAIN, SWITCH, PARENT]
docs:
  - titre: Documentation Git – git switch
    url: https://git-scm.com/docs/git-switch
defis:
  - affirmation: "Une branche de fonctionnalité doit vivre plusieurs mois."
    reponse: faux
    explication: "Plus elle dure, plus la fusion est difficile : elle reste courte."
    phrase: "Y mélanger plusieurs sujets : la revue et la fusion deviennent pénibles."
  - affirmation: "On crée une branche de fonctionnalité à partir de `main`."
    reponse: vrai
    explication: "On la fusionne dans `main` quand le travail est terminé."
    phrase: "On la fusionne dans `main` quand elle est prête."
---

## Définition

Une **branche de fonctionnalité** (*feature branch*) est une branche créée pour **une seule nouveauté** : `feature/panier`, par exemple. On la fusionne dans `main` une fois finie.

## Analogie

Un chantier à part pour une pièce de la maison, avant de l'ouvrir aux habitants.

## En pratique

```bash
git switch -c feature/panier     # créer et s'y placer
git commit -am "Ajoute le panier"
git switch main
```

## Pièges courants

- Y mélanger plusieurs sujets : la revue et la fusion deviennent pénibles.
- La laisser dériver : elle s'éloigne de `main` et les conflits s'accumulent.

## À retenir

- Un sujet, une branche, courte.
- On la fusionne dans `main` quand elle est prête.
