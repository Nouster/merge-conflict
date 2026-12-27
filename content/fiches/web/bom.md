---
mot: BOM
titre: "Byte Order Mark (BOM)"
niveau: 2
voir_aussi: [BINARY, ALPHA]
docs:
  - titre: "MDN – API TextDecoder"
    url: https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder
defis:
  - affirmation: "En UTF-8, le BOM vaut les trois octets `EF BB BF`."
    reponse: vrai
    explication: "Le BOM n'a rien de visible : ce sont trois octets en tête."
    phrase: "En UTF-8, le BOM vaut les trois octets `EF BB BF`."
  - affirmation: "Un BOM en tête de fichier JSON est toujours ignoré par `JSON.parse`."
    reponse: faux
    explication: "Le BOM bloque le parseur : il faut le retirer avant."
    phrase: "`JSON.parse` refuse un texte qui commence par un BOM : l'erreur apparaît sur le premier caractère."
---

## Définition

Le **BOM** est le caractère U+FEFF placé au tout début d'un fichier texte : il signale l'encodage et l'ordre des octets. En UTF-8, il vaut les trois octets `EF BB BF`, et ne s'affiche pas.

## Analogie

Une étiquette invisible collée sur un colis : utile pour le transporteur, gênante si le destinataire la lit comme contenu.

## En pratique

```text
EF BB BF 7B 22 61 22 3A 31 7D
# BOM UTF-8 suivi du JSON {"a":1}
```

## Pièges courants

- `JSON.parse` refuse un texte qui commence par un BOM : l'erreur apparaît sur le premier caractère.
- Le BOM n'indique pas l'ordre des octets en UTF-8 : il ne sert qu'à signaler l'encodage.

## À retenir

- Le BOM se place au tout début du fichier, avant tout autre caractère.
- En UTF-8, le BOM vaut les trois octets `EF BB BF`.
