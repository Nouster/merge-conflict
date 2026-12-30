---
mot: DECODE
titre: DECODE
niveau: 1
voir_aussi: [ENCODE, ESCAPE]
docs:
  - titre: MDN – decodeURIComponent()
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent
defis:
  - affirmation: "decodeURIComponent lève une URIError sur un % mal formé."
    reponse: vrai
    explication: "Un « % » qui n'est pas suivi de deux chiffres hexadécimaux est refusé."
    phrase: "decodeURIComponent lève une URIError sur un % mal formé."
  - affirmation: "Décoder avec la mauvaise table ne change rien au texte affiché."
    reponse: faux
    explication: "Les accents deviennent du charabia ; le texte n'est plus celui d'origine."
    phrase: "Décoder avec la mauvaise table : les accents deviennent du charabia."
---

## Définition

**Décoder**, c'est faire l'opération inverse de l'encodage : `decodeURIComponent` retrouve `é` à partir de `%C3%A9`. Un décodage n'est fiable que si l'on connaît l'encodage d'origine.

## Analogie

Relire une lettre écrite en code : sans la table de code, c'est du charabia.

## En pratique

```javascript
const texte = decodeURIComponent("caf%C3%A9%20cr%C3%A8me");
console.log(texte); // "café crème"
```

## Pièges courants

- Décoder deux fois une chaîne : un « % » restant provoque une erreur URIError.
- Décoder avec la mauvaise table : les accents deviennent du charabia.

## À retenir

- Décoder est l'inverse exact d'encoder, avec le même encodage.
- decodeURIComponent lève une URIError sur un % mal formé.
