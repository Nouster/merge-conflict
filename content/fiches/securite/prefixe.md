---
mot: PREFIXE
titre: Préfixe de cookie
niveau: 2
voir_aussi: [SECURE, PATH, SAMESITE]
docs:
  - titre: "MDN – Set-Cookie : préfixes"
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie#pr%C3%A9fixes_de_cookie
defis:
  - affirmation: "Le préfixe `__Host-` n'est qu'une convention de nommage."
    reponse: faux
    explication: "Le navigateur vérifie ses règles."
    phrase: "Le navigateur vérifie les règles des préfixes `__Secure-` et `__Host-`."
  - affirmation: "Un cookie `__Host-` ne peut pas être écrasé depuis un sous-domaine."
    reponse: vrai
    explication: "Il n'a pas d'attribut Domain."
    phrase: "Un cookie `__Host-` ne peut pas être écrasé depuis un sous-domaine."
---

## Définition

Un **préfixe** de cookie impose des règles que le **navigateur vérifie** : `__Secure-` exige l'attribut Secure, `__Host-` exige en plus `Path=/` et **aucun** attribut Domain. Un cookie `__Host-` ne peut donc pas être posé ni écrasé par un sous-domaine compromis.

## Analogie

Un tampon officiel sur une enveloppe : la poste refuse de la remettre si les règles ne sont pas suivies.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: __Host-SESSION=8f2a91; Secure; Path=/; HttpOnly; SameSite=Lax
```

## Pièges courants

- Ajouter `Domain=exemple.fr` à un cookie `__Host-` : le navigateur le refuse.
- Partager le cookie de session avec tous les sous-domaines sans besoin.

## À retenir

- Le navigateur vérifie les règles des préfixes `__Secure-` et `__Host-`.
- Un cookie `__Host-` ne peut pas être écrasé depuis un sous-domaine.
