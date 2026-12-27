---
mot: RETRY
titre: Relancer une transaction
niveau: 3
voir_aussi: [LOCK, ROLLBACK]
docs:
  - titre: Documentation PostgreSQL – Codes d'erreur
    url: https://www.postgresql.org/docs/current/errcodes-appendix.html
defis:
  - affirmation: "Après un deadlock, il suffit de relancer la dernière requête échouée."
    reponse: faux
    explication: "La base a annulé toute la transaction : il faut la rejouer depuis le début."
    phrase: "Relancer seulement la dernière requête : il faut rejouer toute la transaction."
  - affirmation: "Après un deadlock, l'application doit relancer la transaction entière, avec une limite de tentatives."
    reponse: vrai
    explication: "La base annule la transaction pour résoudre le conflit ; une limite évite de boucler sans fin."
    phrase: "Rejouer la transaction entière."
---

## Définition

**Relancer** une transaction consiste à la rejouer quand la base l'a annulée pour résoudre un conflit, comme un **deadlock**. L'application doit savoir reconnaître ces erreurs transitoires et refaire le travail.

## Analogie

Un ascenseur bloqué par un autre : on attend un peu, puis on réessaie. On ne réessaie pas en boucle, sans pause ni limite.

## En pratique

```text
ERROR:  deadlock detected
SQLSTATE 40P01  -> relancer la transaction entière, après une courte pause
```

## Pièges courants

- Relancer seulement la dernière requête : il faut rejouer toute la transaction.
- Boucler sans limite ni pause : on relance indéfiniment et on aggrave la contention.

## À retenir

- Certaines erreurs sont transitoires : on peut relancer.
- Rejouer la transaction entière.
- Limiter le nombre de tentatives.
