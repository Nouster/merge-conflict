---
mot: TRACE
titre: Trace de pile
niveau: 1
voir_aussi: [ERROR, CONSOLE]
docs:
  - titre: MDN – console.trace()
    url: https://developer.mozilla.org/en-US/docs/Web/API/console/trace_static
defis:
  - affirmation: "Une trace de pile se lit de haut en bas, de l'appel le plus récent vers le plus ancien."
    reponse: vrai
    explication: "La première ligne désigne le point où le programme se trouve au moment de l'erreur."
    phrase: "Une trace liste les appels qui ont mené au point courant."
  - affirmation: "Une trace indique toujours la ligne exacte qui a introduit le bug."
    reponse: faux
    explication: "Elle montre le chemin d'appel ; la cause peut se trouver plus loin."
    phrase: "Croire que la trace montre le code qui a causé l'erreur : elle montre surtout le chemin d'appel."
---

## Définition

Une **trace** est la liste des fonctions appelées jusqu'au point où un programme affiche un message ou plante, de la plus récente à la plus ancienne. Une trace liste les appels qui ont mené au point courant, ce qui permet de remonter à l'origine d'un problème.

## Analogie

Les miettes de pain du Petit Poucet : elles montrent le chemin suivi.

## En pratique

```javascript
function charger() {
  console.trace("Passage par charger");
}
charger();
```

## Pièges courants

- Lire une trace de bas en haut : la ligne la plus récente est en haut.
- Croire que la trace montre le code qui a causé l'erreur : elle montre surtout le chemin d'appel.

## À retenir

- Une trace liste les appels qui ont mené au point courant.
- Elle se lit de haut en bas, du plus récent au plus ancien.
