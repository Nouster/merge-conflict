---
mot: TEXT
titre: Texte
niveau: 1
voir_aussi: [TYPE, CONTENT, CACHE]
docs:
  - titre: "MDN – Glossaire : Caractère"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Character
defis:
  - affirmation: "UTF-8 est aujourd'hui l'encodage le plus utilisé pour le texte sur le web."
    reponse: vrai
    explication: "UTF-8 couvre les accents, les symboles et les emojis, et domine largement le web."
    phrase: "Croire que texte = ASCII : aujourd'hui, on utilise surtout UTF-8, qui encode les accents et les emojis."
  - affirmation: "Ouvrir une image binaire dans un éditeur de texte la rend lisible."
    reponse: faux
    explication: "Un fichier binaire s'affiche en caractères illisibles dans un éditeur de texte."
    phrase: "Ouvrir un fichier binaire comme du texte : il s'affiche en caractères illisibles."
---

## Définition

Un contenu **texte** est une suite de **caractères** lisibles par un humain, encodée le plus souvent en UTF-8. Le HTML, le CSS, le JSON ou le YAML sont des formats texte.

## Analogie

Une lettre écrite à la main : on la lit sans machine, contrairement à une photo.

## En pratique

```text
<p>Bonjour</p>
Ce fichier est du texte brut, lisible dans n'importe quel éditeur.
```

## Pièges courants

- Croire que texte = ASCII : aujourd'hui, on utilise surtout UTF-8, qui encode les accents et les emojis.
- Ouvrir un fichier binaire comme du texte : il s'affiche en caractères illisibles.

## À retenir

- Le texte est une suite de caractères lisibles, souvent encodés en UTF-8.
- HTML, CSS et JSON sont du texte.
