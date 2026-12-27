---
mot: CASE
titre: CASE
niveau: 1
voir_aussi: [DIRECTORY, SLASH]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Le domaine est insensible à la casse, le chemin souvent non."
    reponse: vrai
    explication: "Les noms d'hôte ne tiennent pas compte de la casse, alors que le chemin dépend du serveur."
    phrase: "Le domaine est insensible à la casse, le chemin souvent non."
  - affirmation: "Le chemin d'une URL n'est jamais sensible à la casse."
    reponse: faux
    explication: "Sur un système Linux, les noms de fichiers distinguent majuscules et minuscules."
    phrase: "Supposer que la casse est ignorée : sur un serveur Linux, « Accueil » et « accueil » sont deux fichiers."
---

## Définition

La **casse** (case) distingue majuscules et minuscules. Dans une URL, le chemin est souvent sensible à la casse selon le serveur : `/Accueil` et `/accueil` peuvent être deux pages différentes.

## Analogie

Deux tiroirs étiquetés « Notes » et « notes » : sur certains systèmes, ce sont deux tiroirs.

## En pratique

```text
https://exemple.fr/Accueil
https://exemple.fr/accueil
```

## Pièges courants

- Supposer que la casse est ignorée : sur un serveur Linux, « Accueil » et « accueil » sont deux fichiers.
- Croire que le nom de domaine est sensible à la casse : il ne l'est pas, les hôtes sont insensibles.

## À retenir

- Le domaine est insensible à la casse, le chemin souvent non.
- Une même lettre en majuscule et minuscule peut désigner deux ressources.
