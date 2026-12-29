---
mot: INBOX
titre: Inbox pattern
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Inbox pattern
  url: https://microservices.io/patterns/communication-style/idempotent-consumer.html
defis:
- affirmation: Enregistrer les identifiants reçus permet d'ignorer un message livré deux fois.
  reponse: vrai
  explication: L'identifiant du message sert de garde.
  phrase: L'identifiant du message sert de garde.
- affirmation: Un courtier ne livre jamais deux fois le même message.
  reponse: faux
  explication: Écrire les deux dans la même transaction.
  phrase: 'Enregistrer l''identifiant hors de la transaction métier : écrire les deux dans la même transaction.'
---

## Définition

Le patron Inbox **enregistre l'identifiant des messages reçus pour ne les traiter qu'une fois**. Il protège contre les livraisons répétées d'un courtier.

## Analogie

Cocher un colis sur un registre pour ne pas le ranger deux fois.

## En pratique

```sql
CREATE TABLE inbox (message_id TEXT PRIMARY KEY);
INSERT OR IGNORE INTO inbox VALUES ('msg-1');
INSERT OR IGNORE INTO inbox VALUES ('msg-1'); -- doublon ignoré
SELECT COUNT(*) FROM inbox;
```

## Pièges courants

- Enregistrer l'identifiant hors de la transaction métier : écrire les deux dans la même transaction.
- Supposer une livraison unique : prévoir que le même message revienne.

## À retenir

- L'identifiant du message sert de garde.
- Inbox et traitement sont validés ensemble.
