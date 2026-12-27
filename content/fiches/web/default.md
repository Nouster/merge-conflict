---
mot: DEFAULT
titre: Valeur par défaut
niveau: 2
voir_aussi: [ENUM, ORDER]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Undefined
defis:
  - reponse: vrai
    affirmation: "Une valeur par défaut s'applique quand le paramètre est absent."
    explication: "Elle sert de repli sans configuration."
    phrase: "Une valeur par défaut s'applique quand le paramètre est absent."
  - reponse: faux
    affirmation: "En JavaScript, null déclenche aussi la valeur par défaut d'un paramètre."
    explication: "Un null envoyé explicitement n'active pas la valeur par défaut en JavaScript."
    phrase: "Un null envoyé explicitement n'active pas la valeur par défaut en JavaScript."
---

## Définition

Une valeur **par défaut** est utilisée lorsque le client ne fournit pas le paramètre. Dans OpenAPI, le mot-clé default la déclare ; en JavaScript, un paramètre la prend seulement si l'argument vaut undefined.

## Analogie

C'est le réglage d'usine d'un appareil : il fonctionne sans configuration, et on peut le changer.

## En pratique

```javascript
function listerProduits(tri = 'nom') {
  return tri;
}
```

## Pièges courants

- Un null envoyé explicitement n'active pas la valeur par défaut en JavaScript.
- Une valeur par défaut doit rester documentée, sinon elle change sans que le client le sache.

## À retenir

- Une valeur par défaut s'applique quand le paramètre est absent.
- En JavaScript, elle ne s'applique qu'à undefined.
