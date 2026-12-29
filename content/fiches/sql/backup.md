---
mot: BACKUP
titre: Backup (sauvegarde)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Backup (sauvegarde)
  url: https://www.postgresql.org/docs/current/backup.html
defis:
- affirmation: Une réplique ne remplace pas une sauvegarde.
  reponse: vrai
  explication: Une copie doit être isolée de l'original.
  phrase: Une copie doit être isolée de l'original.
- affirmation: La réplication suffit à récupérer une table supprimée par erreur.
  reponse: faux
  explication: Une erreur est aussi répliquée.
  phrase: 'Croire la réplication suffisante : une erreur est aussi répliquée.'
---

## Définition

**Copie des données conservée séparément** pour les reconstruire après une perte. Sa valeur tient à la capacité de la restaurer.

## Analogie

Le double des clés confié à un voisin.

## En pratique

```bash
pg_dump -Fc -f ventes.dump ventes   # copie logique
createdb ventes_test
pg_restore -d ventes_test ventes.dump   # test de restauration
```

## Pièges courants

- Croire la réplication suffisante : une erreur est aussi répliquée.
- Ne jamais tester la copie : il faut la restaurer régulièrement.

## À retenir

- Une copie doit être isolée de l'original.
- Une restauration testée prouve qu'elle marche.
