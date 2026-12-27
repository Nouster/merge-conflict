---
mot: THROTTLING
titre: "Limitation de débit"
niveau: 3
voir_aussi: [FAILFAST]
docs:
  - titre: "MDN – Statut HTTP 429"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
defis:
  - affirmation: "Le throttling limite le nombre de requêtes d'un client sur une période donnée."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Le throttling limite le nombre de requêtes d'un client sur une période donnée."
    phrase: "Le throttling limite le nombre de requêtes d'un client sur une période donnée."
  - affirmation: "Un `429 Too Many Requests` signale une panne du serveur."
    reponse: faux
    explication: "C'est le client qui dépasse son quota ; une panne serveur donne plutôt un 5xx."
    phrase: "Croire que `429` est une erreur serveur : c'est le client qui dépasse le quota, un problème serveur donne plutôt un 5xx."
---

## Définition

Le **throttling** est la limitation du nombre de requêtes qu'un client peut envoyer sur une période donnée. Au-delà du quota, le serveur refuse avec le statut `429 Too Many Requests`.

## Analogie

Un péage à une seule voie : les voitures passent au rythme que la barrière autorise, les autres attendent.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: text/plain
```

## Pièges courants

- Croire que `429` est une erreur serveur : c'est le client qui dépasse le quota, un problème serveur donne plutôt un 5xx.
- Réessayer immédiatement après un `429` aggrave la situation : il faut suivre l'en-tête `Retry-After` quand il est présent.

## À retenir

- Le throttling limite le nombre de requêtes d'un client sur une période donnée.
- Le statut `429 Too Many Requests` signale qu'un client dépasse son quota.
