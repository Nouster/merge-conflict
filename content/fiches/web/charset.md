---
mot: CHARSET
titre: Charset
niveau: 2
voir_aussi: [CONTENTTYPE, ENCODAGE, MIME]
docs:
  - titre: MDN – Content-Type
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Content-Type
defis:
  - affirmation: "Le charset change la langue de la page."
    reponse: faux
    explication: "Il dit comment lire les octets en caractères."
    phrase: "Le charset dit comment lire les octets en caractères."
  - affirmation: "Un mauvais charset transforme « é » en « Ã© »."
    reponse: vrai
    explication: "Les octets sont lus avec la mauvaise table."
    phrase: "Un mauvais charset donne « Ã© » à la place de « é »."
---

## Définition

Le **charset** (jeu de caractères) dit comment transformer les **octets** reçus en **caractères**. Il se place dans `Content-Type` : `text/html; charset=utf-8`. Aujourd'hui, **UTF-8** est le choix par défaut sur le Web.

## Analogie

Le code d'une grille de mots chiffrés : sans la bonne grille, le message devient du charabia.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<p>Café</p>
```

## Pièges courants

- Oublier le charset et laisser le navigateur deviner.
- Enregistrer un fichier en Latin-1 et l'annoncer en UTF-8.

## À retenir

- Le charset dit comment lire les octets en caractères.
- Un mauvais charset donne « Ã© » à la place de « é ».
