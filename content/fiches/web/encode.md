---
mot: ENCODE
titre: ENCODE
niveau: 1
voir_aussi: [DECODE, ESCAPE]
docs:
  - titre: MDN – encodeURIComponent()
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent
defis:
  - affirmation: "Encoder est réversible : décoder retrouve la donnée exacte."
    reponse: vrai
    explication: "L'encodage est une convention de forme, qu'on peut inverser sans clé."
    phrase: "Encoder est réversible : décoder retrouve la donnée exacte."
  - affirmation: "Encoder une donnée la rend secrète."
    reponse: faux
    explication: "Encoder ne cache rien : c'est une convention de forme, réversible sans clé."
    phrase: "Croire qu'encoder protège une donnée : ce n'est pas du chiffrement, n'importe qui peut inverser."
---

## Définition

**Encoder**, c'est transformer une donnée dans un autre format, réversible, pour la transporter ou la stocker : `encodeURIComponent` ou base64.

## Analogie

Mettre une lettre dans une enveloppe : son contenu ne change pas, seule sa forme change.

## En pratique

```javascript
const q = encodeURIComponent("café & thé");
console.log(q); // caf%C3%A9%20%26%20th%C3%A9
```

## Pièges courants

- Croire qu'encoder protège une donnée : ce n'est pas du chiffrement, n'importe qui peut inverser.
- Encoder une URL entière avec encodeURIComponent : il casse les « / » et « : ».

## À retenir

- Encoder change la forme, jamais le sens.
- Encoder est réversible : décoder retrouve la donnée exacte.
