---
mot: MVCC
titre: MVCC
niveau: 3
voir_aussi: [ISOLATION, VERROU, VACUUM]
docs:
  - titre: Documentation PostgreSQL – Contrôle de concurrence
    url: https://www.postgresql.org/docs/current/mvcc-intro.html
defis:
  - affirmation: "Avec MVCC, un lecteur doit attendre qu'un écrivain ait fini."
    reponse: faux
    explication: "Il lit une version précédente et n'attend pas."
    phrase: "Avec MVCC, les lecteurs ne bloquent pas les écrivains."
  - affirmation: "Avec MVCC, un `UPDATE` crée une nouvelle version de la ligne."
    reponse: vrai
    explication: "L'ancienne reste pour les transactions qui la lisent."
    phrase: "Avec MVCC, un `UPDATE` crée une nouvelle version de la ligne."
---

## Définition

Le **MVCC** (*contrôle de concurrence multiversion*) garde **plusieurs versions** d'une ligne. Chaque transaction lit la version valable **à son début** : les lecteurs ne bloquent pas les écrivains, ni l'inverse.

## Analogie

Une photo de groupe : chacun garde son tirage, même si le groupe change de place après.

## En pratique

```sql
-- PostgreSQL : chaque UPDATE crée une nouvelle version de la ligne ;
-- les anciennes sont nettoyées plus tard par VACUUM.
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde REAL);
INSERT INTO compte VALUES (1, 100);
UPDATE compte SET solde = 90 WHERE id = 1;
```

## Pièges courants

- Oublier le nettoyage des anciennes versions : la table grossit.
- Croire que MVCC supprime tous les conflits : deux écrivains sur la même ligne s'attendent encore.

## À retenir

- Avec MVCC, les lecteurs ne bloquent pas les écrivains.
- Avec MVCC, un `UPDATE` crée une nouvelle version de la ligne.
