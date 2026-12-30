---
mot: ASCII
titre: ASCII
niveau: 1
voir_aussi: [KEY, ENCODING]
docs:
  - titre: "MDN – Glossaire : ASCII"
    url: https://developer.mozilla.org/en-US/docs/Glossary/ASCII
defis:
  - affirmation: "Les 128 premiers codes d'Unicode et d'UTF-8 reprennent ASCII à l'identique."
    reponse: vrai
    explication: "Les 128 premiers caractères d'Unicode correspondent aux mêmes codes ASCII."
    phrase: "Les 128 premiers codes d'Unicode et d'UTF-8 reprennent ASCII à l'identique."
  - affirmation: "ASCII peut représenter les lettres accentuées comme é."
    reponse: faux
    explication: "ASCII ne compte que 128 codes, donc pas de lettres accentuées."
    phrase: "Croire qu'ASCII suffit pour les accents : é, ç ou les emojis n'existent pas dans ses 128 codes."
---

## Définition

L'**ASCII** est un codage de **128 caractères** sur 7 bits : lettres latines non accentuées, chiffres, ponctuation et caractères de contrôle.

## Analogie

Un alphabet de base : peu de signes, mais tout le monde les reconnaît.

## En pratique

```javascript
console.log("A".charCodeAt(0)); // 65
console.log(String.fromCharCode(97)); // "a"
```

## Pièges courants

- Croire qu'ASCII suffit pour les accents : é, ç ou les emojis n'existent pas dans ses 128 codes.
- Confondre ASCII et Unicode : Unicode couvre tous les alphabets, ASCII seulement l'anglais de base.

## À retenir

- Les 128 premiers codes d'Unicode et d'UTF-8 reprennent ASCII à l'identique.
- Une lettre sans accent tapée au clavier s'écrit en ASCII.
