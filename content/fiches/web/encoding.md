---
mot: ENCODING
titre: ENCODING
niveau: 1
voir_aussi: [ASCII, ESCAPE]
docs:
  - titre: "MDN – Glossaire : Character encoding"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding
defis:
  - affirmation: "Un même octet n'a pas de sens sans son encodage."
    reponse: vrai
    explication: "Le même octet peut représenter des caractères différents selon l'encodage."
    phrase: "Un même octet n'a pas de sens sans son encodage."
  - affirmation: "Lire un fichier UTF-8 avec le mauvais encodage ne change rien au texte."
    reponse: faux
    explication: "Les accents deviennent du charabia : le texte n'est plus celui d'origine."
    phrase: "Lire un fichier UTF-8 avec le mauvais encodage : les accents deviennent du charabia (mojibake)."
---

## Définition

L'**encodage** (encoding) est la règle qui transforme des caractères en octets, et inversement. En UTF-8, « é » occupe **2 octets** ; l'ASCII, lui, ne le représente pas.

## Analogie

Un code secret partagé : sans la même table de lecture, le message devient du charabia.

## En pratique

```javascript
const octets = new TextEncoder().encode("é");
console.log(octets); // Uint8Array(2) [ 195, 169 ]
```

## Pièges courants

- Lire un fichier UTF-8 avec le mauvais encodage : les accents deviennent du charabia (mojibake).
- Penser que le texte est déjà encodé : sans encodage annoncé, le navigateur doit deviner.

## À retenir

- Un même octet n'a pas de sens sans son encodage.
- Le charset annoncé dans l'en-tête ou la balise meta indique l'encodage.
