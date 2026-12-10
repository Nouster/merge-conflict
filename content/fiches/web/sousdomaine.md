---
mot: SOUSDOMAINE
titre: Sous-domaine
niveau: 1
voir_aussi: [DNS, URL, ADRESSE]
docs:
  - titre: MDN – Qu'est-ce qu'un nom de domaine ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name
defis:
  - affirmation: "`api.exemple.fr` et `exemple.fr` partagent forcément le même serveur."
    reponse: faux
    explication: "Chacun peut pointer vers une machine différente."
    phrase: "Chaque sous-domaine peut viser une machine différente."
  - affirmation: "Le propriétaire d'un domaine crée ses sous-domaines librement."
    reponse: vrai
    explication: "Sans rien racheter."
    phrase: "Le propriétaire d'un domaine crée ses sous-domaines librement."
---

## Définition

Un **sous-domaine** est une partie ajoutée **devant** un nom de domaine : `api` dans `api.exemple.fr`. Le propriétaire du domaine en crée autant qu'il veut, chacun pouvant viser une autre machine.

## Analogie

Les bâtiments A, B et C d'un même campus : une adresse commune, des entrées différentes.

## En pratique

```bash
dig +short exemple.fr
dig +short api.exemple.fr     # peut renvoyer une autre adresse IP
```

## Pièges courants

- Croire qu'un cookie posé sur `api.exemple.fr` est visible partout.
- Oublier de déclarer le sous-domaine dans le DNS.

## À retenir

- Le propriétaire d'un domaine crée ses sous-domaines librement.
- Chaque sous-domaine peut viser une machine différente.
