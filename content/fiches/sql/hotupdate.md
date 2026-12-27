---
mot: HOTUPDATE
titre: HOTUPDATE
niveau: 3
voir_aussi: [HEAP, UPDATE, VACUUM]
docs:
  - titre: PostgreSQL – Heap-Only Tuples
    url: https://www.postgresql.org/docs/current/storage-hot.html
defis:
  - affirmation: "Modifier une colonne non indexée peut rester une mise à jour HOT."
    reponse: vrai
    explication: "Si aucune colonne indexée ne change, les index ne sont pas touchés."
    phrase: "Si aucune colonne indexée ne change, la mise à jour reste HOT."
  - affirmation: "Une mise à jour HOT met toujours à jour tous les index."
    reponse: faux
    explication: "C'est justement ce que la mise à jour HOT évite."
    phrase: "Une mise à jour HOT n'écrit pas dans les index."
---

## Définition

Une mise à jour **HOT** (Heap-Only Tuple) de PostgreSQL écrit la nouvelle version d'une ligne dans la même page, sans toucher aux index. Elle n'est possible que si aucune colonne indexée ne change.

## Analogie

Changer le prix écrit sur une étiquette sans refaire le catalogue : le classement par nom reste le même.

## En pratique

```text
UPDATE client SET ville = 'Lille' WHERE id = 7;
-- ville n'est pas indexée : mise à jour HOT
```

## Pièges courants

- Modifier une colonne indexée annule la mise à jour HOT : tous les index sont alors mis à jour.
- Une mise à jour HOT n'écrit pas dans les index ; elle laisse une version de ligne à nettoyer par `VACUUM`.

## À retenir

- Si aucune colonne indexée ne change, la mise à jour reste HOT.
- HOT évite la réécriture des index : moins de travail d'écriture.
- Propre à PostgreSQL.
- Une mise à jour HOT n'écrit pas dans les index.
