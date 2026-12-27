---
mot: POLICY
titre: POLICY (politique de lignes)
niveau: 3
voir_aussi: [GRANT, ROLE, REVOKE]
docs:
  - titre: Documentation PostgreSQL – CREATE POLICY
    url: https://www.postgresql.org/docs/current/sql-createpolicy.html
defis:
  - affirmation: "Une fois RLS activé, toutes les lignes restent visibles sans politique."
    reponse: faux
    explication: "Sans politique, un utilisateur non propriétaire ne voit aucune ligne."
    phrase: "Sans politique, un utilisateur non propriétaire ne voit aucune ligne une fois RLS activé."
  - affirmation: "Le propriétaire de la table contourne RLS, sauf avec FORCE ROW LEVEL SECURITY."
    reponse: vrai
    explication: "FORCE ROW LEVEL SECURITY lui applique aussi les règles."
    phrase: "Le propriétaire de la table contourne RLS, sauf avec `FORCE ROW LEVEL SECURITY`."
---

## Définition

Une **politique** (policy) de sécurité au niveau des lignes filtre les lignes qu'un utilisateur peut lire ou modifier. Elle ne s'applique qu'une fois la sécurité par lignes activée sur la table.

## Analogie

Un badge qui n'ouvre que les étages de son service : le même bâtiment, des accès différents selon la personne.

## En pratique

```text
-- PostgreSQL : chaque utilisateur ne voit que ses documents
ALTER TABLE doc ENABLE ROW LEVEL SECURITY;
CREATE POLICY p ON doc USING (owner = current_user);
```

## Pièges courants

- Sans politique, un utilisateur non propriétaire ne voit aucune ligne une fois RLS activé.
- Le propriétaire de la table contourne RLS, sauf avec `FORCE ROW LEVEL SECURITY`.

## À retenir

- `ENABLE ROW LEVEL SECURITY` active le filtre ; `CREATE POLICY` le définit.
- Refus par défaut : pas de politique, pas de lignes.
- Tester avec un rôle qui n'est pas propriétaire de la table.
