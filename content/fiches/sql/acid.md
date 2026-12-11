---
mot: ACID
titre: Propriétés ACID
niveau: 3
voir_aussi: [TRANSACTION, VERROU, INTEGRITE]
docs:
  - titre: Wikipédia – Propriétés ACID
    url: https://fr.wikipedia.org/wiki/Propri%C3%A9t%C3%A9s_ACID
defis:
  - affirmation: "Toutes les bases sont ACID par défaut, quelle que soit leur configuration."
    reponse: faux
    explication: "Ça dépend de la base et de sa configuration."
    phrase: "Croire que toutes les bases sont ACID par défaut, dans toutes les configurations."
  - affirmation: "Le niveau d'isolation d'une transaction se règle."
    reponse: vrai
    explication: "C'est le I d'ACID."
    phrase: "L'isolation se règle (niveaux d'isolation)."
---

## Définition

**ACID** résume les garanties d'une transaction : **Atomicité** (tout ou rien), **Cohérence** (les contraintes restent respectées), **Isolation** (les transactions simultanées ne se voient pas à moitié faites), **Durabilité** (une fois validé, c'est enregistré, même après une panne).

## Analogie

Un notaire pour une vente immobilière : tout est signé d'un coup ou rien (A), selon la loi (C), sans qu'un autre acheteur intervienne pendant la signature (I), et l'acte est archivé pour toujours (D).

## En pratique

```sql
CREATE TABLE stock (produit TEXT PRIMARY KEY, quantite INTEGER CHECK (quantite >= 0));
INSERT INTO stock VALUES ('clavier', 1);
BEGIN;
UPDATE stock SET quantite = quantite - 1 WHERE produit = 'clavier';
-- Une seconde décrémentation violerait le CHECK (Cohérence) :
-- toute la transaction serait alors annulée (Atomicité)
COMMIT;                     -- validé et conservé même après une panne (Durabilité)
SELECT * FROM stock;
```

## Pièges courants

- Croire que toutes les bases sont ACID par défaut, dans toutes les configurations.
- Confondre la cohérence ACID (contraintes) et la cohérence des systèmes distribués.
- Ignorer le niveau d'isolation choisi par défaut.

## À retenir

- Atomicité, Cohérence, Isolation, Durabilité.
- La raison d'être des transactions.
- L'isolation se règle (niveaux d'isolation).
