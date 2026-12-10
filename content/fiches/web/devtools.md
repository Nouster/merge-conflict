---
mot: DEVTOOLS
titre: Outils de développement
niveau: 1
voir_aussi: [CONSOLE, DOM, CHARGEMENT]
docs:
  - titre: Chrome – DevTools
    url: https://developer.chrome.com/docs/devtools
defis:
  - affirmation: "Ce qu'on change dans les DevTools est enregistré sur le serveur."
    reponse: faux
    explication: "Tout disparaît au rechargement."
    phrase: "Ce qu'on modifie dans les DevTools disparaît au rechargement."
  - affirmation: "L'onglet Réseau liste chaque requête de la page."
    reponse: vrai
    explication: "Avec son code, sa taille et sa durée."
    phrase: "L'onglet Réseau liste chaque requête avec son code, sa taille et sa durée."
---

## Définition

Les **DevTools** sont les outils de développement intégrés au navigateur (touche F12). On y inspecte le DOM et les styles, on lit la **console**, on suit chaque **requête** dans l'onglet Réseau et on mesure les performances.

## Analogie

Le capot ouvert d'une voiture : on voit le moteur tourner, on peut tester, mais rien n'est réparé pour de bon.

## En pratique

```javascript
// Dans la console des DevTools :
document.querySelectorAll("img").length   // nombre d'images de la page
```

## Pièges courants

- Corriger un style dans les DevTools et oublier de reporter la correction dans le code.
- Chercher un bug réseau sans ouvrir l'onglet Réseau.

## À retenir

- Ce qu'on modifie dans les DevTools disparaît au rechargement.
- L'onglet Réseau liste chaque requête avec son code, sa taille et sa durée.
