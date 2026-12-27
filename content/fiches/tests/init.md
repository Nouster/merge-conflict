---
mot: INIT
titre: "Initialisation"
niveau: 1
voir_aussi: [SETUP, START, CREATE, RUN]
docs:
  - titre: "Playwright – Installation"
    url: https://playwright.dev/docs/intro
defis:
  - affirmation: "Initialiser prépare l'état de départ."
    reponse: vrai
    explication: "C'est le sens du mot."
    phrase: "Initialiser, c'est préparer l'état de départ."
  - affirmation: "Des tests peuvent se partager sans risque un objet initialisé puis modifié."
    reponse: faux
    explication: "L'ordre des tests changerait le résultat."
    phrase: "Partager entre tests un objet initialisé une seule fois puis modifié."
---

## Définition

`init` est l'abréviation d'**initialiser** : mettre en place ce qu'il faut avant de commencer. On la trouve dans des commandes qui créent un projet et dans des méthodes qui préparent des objets.

## Analogie

Dresser la table avant que les invités arrivent.

## En pratique

```bash
# créer la configuration Playwright et un exemple de test
npm init playwright@latest
```

## Pièges courants

- Refaire une initialisation coûteuse avant chaque test sans besoin.
- Partager entre tests un objet initialisé une seule fois puis modifié.

## À retenir

- Initialiser, c'est préparer l'état de départ.
- Chaque test doit partir d'un état propre.
