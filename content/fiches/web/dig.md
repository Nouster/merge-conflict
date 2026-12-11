---
mot: DIG
titre: dig
niveau: 3
voir_aussi: [DNS, DIAGNOSTIC, SOUSDOMAINE]
docs:
  - titre: ISC – dig
    url: https://bind9.readthedocs.io/en/latest/manpages.html#dig-dns-lookup-utility
defis:
  - affirmation: "`dig` teste si un serveur web répond."
    reponse: faux
    explication: "Il interroge seulement le DNS."
    phrase: "`dig` interroge le DNS, il ne teste pas le serveur web."
  - affirmation: "`dig @1.1.1.1` interroge un serveur DNS précis."
    reponse: vrai
    explication: "Pour comparer les réponses."
    phrase: "`dig @serveur` interroge un serveur DNS précis."
---

## Définition

**dig** interroge le **DNS** en ligne de commande : il dit vers quelle adresse IP pointe un nom, avec quels enregistrements (A, AAAA, CNAME, MX) et pour combien de temps (TTL). On peut viser un serveur DNS précis avec `@`.

## Analogie

Consulter l'annuaire avant d'appeler : on vérifie le numéro, pas si la personne décroche.

## En pratique

```bash
dig +short api.exemple.fr
dig @1.1.1.1 api.exemple.fr A
```

## Pièges courants

- Conclure qu'un site est en panne alors que seul son nom ne se résout plus.
- Oublier le TTL : un changement DNS met du temps à se propager.

## À retenir

- `dig` interroge le DNS, il ne teste pas le serveur web.
- `dig @serveur` interroge un serveur DNS précis.
