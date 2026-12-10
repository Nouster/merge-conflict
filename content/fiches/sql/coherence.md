---
mot: COHERENCE
titre: Cohérence
niveau: 3
voir_aussi: [ACID, CONTRAINTE, INTEGRITE]
docs:
  - titre: Wikipédia – Propriétés ACID
    url: https://fr.wikipedia.org/wiki/Propri%C3%A9t%C3%A9s_ACID
defis:
  - affirmation: "La base garantit toute seule qu'un solde ne sera jamais négatif."
    reponse: faux
    explication: "Seulement si on a déclaré la règle (`CHECK`)."
    phrase: "La base ne garantit que les règles qu'on lui a déclarées."
  - affirmation: "Une transaction qui violerait une contrainte est refusée."
    reponse: vrai
    explication: "La base reste dans un état valide."
    phrase: "Une transaction qui violerait une contrainte est refusée."
---

## Définition

La **cohérence** est le « C » d'ACID : une transaction fait passer la base d'un **état valide** à un autre. Toutes les **contraintes** déclarées sont respectées à la fin.

## Analogie

Un livre de comptes : à la fin de chaque journée, les colonnes doivent tomber juste.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde REAL CHECK (solde >= 0));
INSERT INTO compte VALUES (1, 20);
-- UPDATE compte SET solde = solde - 50 WHERE id = 1;   -- refusé : CHECK constraint failed
SELECT solde FROM compte;   -- 20
```

## Pièges courants

- Laisser une règle seulement dans le code de l'application : un autre programme la contourne.
- Confondre cette cohérence avec celle des copies d'une base répartie.

## À retenir

- Une transaction qui violerait une contrainte est refusée.
- La base ne garantit que les règles qu'on lui a déclarées.
