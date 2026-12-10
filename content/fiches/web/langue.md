---
mot: LANGUE
titre: Langue préférée
niveau: 2
voir_aussi: [NEGOCIATION, ENTETE, VARY]
docs:
  - titre: MDN – Accept-Language
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Accept-Language
defis:
  - affirmation: "Le navigateur devine la langue selon le pays de l'adresse IP."
    reponse: faux
    explication: "Il envoie celles réglées par l'utilisateur."
    phrase: "Le navigateur envoie les langues réglées par l'utilisateur."
  - affirmation: "Le serveur indique la langue choisie avec `Content-Language`."
    reponse: vrai
    explication: "En réponse."
    phrase: "Le serveur dit sa langue choisie avec `Content-Language`."
---

## Définition

Le client annonce ses **langues** préférées avec `Accept-Language`, par ordre de priorité : `fr-FR, fr;q=0.9, en;q=0.8`. Le navigateur prend celles réglées par l'utilisateur. Le serveur répond avec `Content-Language`.

## Analogie

Dire au guide du musée : « français d'abord, anglais à défaut ».

## En pratique

```http
GET /accueil HTTP/1.1
Accept-Language: fr-FR, fr;q=0.9, en;q=0.8
```

## Pièges courants

- Imposer une langue selon l'adresse IP sans laisser l'utilisateur changer.
- Oublier `Vary: Accept-Language` sur une réponse mise en cache.

## À retenir

- Le navigateur envoie les langues réglées par l'utilisateur.
- Le serveur dit sa langue choisie avec `Content-Language`.
