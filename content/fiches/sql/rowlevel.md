---
mot: ROWLEVEL
titre: Row-Level Security
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Row-Level Security
  url: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
defis:
- affirmation: Une politique RLS limite les lignes visibles par un rôle.
  reponse: vrai
  explication: Les politiques filtrent chaque requête.
  phrase: Les politiques filtrent chaque requête.
- affirmation: Le propriétaire d'une table subit toujours ses politiques RLS, sans réglage.
  reponse: faux
  explication: Il contourne les règles sans FORCE.
  phrase: 'Tester avec le propriétaire de la table : il contourne les règles sans FORCE.'
---

## Définition

Mécanisme qui **filtre les lignes visibles ou modifiables selon l'utilisateur**. La règle vit dans la base et vaut pour toutes les requêtes.

## Analogie

Un immeuble où chaque badge n'ouvre que la boîte aux lettres de son porteur.

## En pratique

```text
-- PostgreSQL
ALTER TABLE note ENABLE ROW LEVEL SECURITY;
CREATE POLICY mes_notes ON note
  USING (auteur = current_user);  -- filtre par ligne
```

## Pièges courants

- Tester avec le propriétaire de la table : il contourne les règles sans FORCE.
- Activer sans créer de politique : aucune ligne n'est alors visible aux autres rôles.

## À retenir

- Les politiques filtrent chaque requête.
- Sans politique, tout est refusé par défaut.
