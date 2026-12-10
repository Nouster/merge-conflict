---
mot: DURABILITE
titre: Durabilité
niveau: 3
voir_aussi: [ACID, JOURNAL, COMMIT]
docs:
  - titre: Wikipédia – Propriétés ACID
    url: https://fr.wikipedia.org/wiki/Propri%C3%A9t%C3%A9s_ACID
defis:
  - affirmation: "Après un `COMMIT`, une coupure de courant peut faire perdre la modification."
    reponse: faux
    explication: "La durabilité garantit qu'elle survit."
    phrase: "Un commit confirmé survit à une panne."
  - affirmation: "La base écrit d'abord dans un journal sur disque avant de confirmer."
    reponse: vrai
    explication: "C'est ce qui rend le commit durable."
    phrase: "La base écrit d'abord dans un journal sur disque avant de confirmer."
---

## Définition

La **durabilité** est le « D » d'ACID : une fois le **`COMMIT`** confirmé, la modification **survit** à une panne, un plantage ou une coupure de courant.

## Analogie

Un contrat signé et rangé au coffre : même si le bureau brûle, il existe.

## En pratique

```sql
CREATE TABLE commande (id INTEGER PRIMARY KEY, statut TEXT);
BEGIN;
INSERT INTO commande (statut) VALUES ('payée');
COMMIT;   -- confirmé : la commande survit à une panne
PRAGMA synchronous;   -- réglage de SQLite qui joue sur cette garantie
```

## Pièges courants

- Désactiver la synchronisation sur disque pour gagner du temps, sans mesurer le risque.
- Confondre durabilité et sauvegarde : un disque détruit emporte tout.

## À retenir

- Un commit confirmé survit à une panne.
- La base écrit d'abord dans un journal sur disque avant de confirmer.
