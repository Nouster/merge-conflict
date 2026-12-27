---
mot: USER
titre: USER
niveau: 1
voir_aussi: [PASSWORD, AUTHORITY]
docs:
  - titre: "MDN – URL : username"
    url: https://developer.mozilla.org/en-US/docs/Web/API/URL/username
defis:
  - affirmation: "L'utilisateur précède le @ dans l'autorité d'une URL."
    reponse: vrai
    explication: "L'autorité est le bloc utilisateur:mot de passe@hôte:port."
    phrase: "L'utilisateur précède le @ dans l'autorité d'une URL."
  - affirmation: "Mettre un mot de passe dans une URL est une pratique sûre."
    reponse: faux
    explication: "L'URL est copiée dans l'historique et souvent dans les journaux : ne jamais y mettre de secret."
    phrase: "Penser qu'un identifiant dans l'URL prouve qui fait la requête : n'importe qui peut l'écrire."
---

## Définition

Dans une URL, le **nom d'utilisateur** (username) se place avant le `@`, dans l'autorité, avant le nom d'hôte, avec ou sans mot de passe.

## Analogie

Le nom écrit sur une enveloppe, avant l'adresse.

## En pratique

```text
https://alice@exemple.fr/profil
https://alice:secret@exemple.fr/profil
```

## Pièges courants

- Penser qu'un identifiant dans l'URL prouve qui fait la requête : n'importe qui peut l'écrire.
- Coller une URL avec identifiants dans un message : le secret est partagé avec tous ses lecteurs.

## À retenir

- L'utilisateur précède le @ dans l'autorité d'une URL.
- Un identifiant dans l'URL se retrouve dans l'historique.
