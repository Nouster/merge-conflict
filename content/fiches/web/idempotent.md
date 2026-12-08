---
mot: IDEMPOTENT
titre: Idempotent
niveau: 2
voir_aussi: [PUT, DELETE, PATCH, STATELESS]
docs:
  - titre: MDN – Idempotent (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Idempotent
defis:
  - affirmation: "Idempotent veut dire que l'appel n'a aucun effet."
    reponse: faux
    explication: "Un DELETE a un effet, mais un seul, même répété."
    phrase: "Confondre idempotent et « sans effet » : un DELETE a un effet, mais un seul."
  - affirmation: "POST n'est pas idempotent."
    reponse: vrai
    explication: "Deux POST identiques peuvent créer deux ressources."
    phrase: "GET, PUT, DELETE oui ; POST non."
---

## Définition

Un appel est **idempotent** si le répéter laisse le serveur **dans le même état** que l'exécuter une seule fois. GET, PUT et DELETE le sont ; POST ne l'est pas. C'est ce qui permet de **réessayer sans crainte** après une coupure réseau ; pour un POST, beaucoup d'API acceptent un en-tête `Idempotency-Key` qui évite le double traitement.

## Analogie

Le bouton d'appel d'un ascenseur : appuyer dix fois n'appelle pas dix ascenseurs.

## En pratique

```http
POST /paiements HTTP/1.1
Host: api.exemple.fr
Idempotency-Key: 5f0c2a9e-commande-42
Content-Type: application/json

{"commande": 42, "montant": 1990}
```

## Pièges courants

- Confondre idempotent et « sans effet » : un DELETE a un effet, mais un seul.
- Réessayer automatiquement un POST après un délai dépassé : le paiement peut partir deux fois.

## À retenir

- Répété = même état qu'une fois.
- GET, PUT, DELETE oui ; POST non.
- Une clé d'idempotence rend un POST rejouable.
