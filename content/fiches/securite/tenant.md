---
mot: TENANT
titre: Isolation multi-tenant
niveau: 2
voir_aussi: [CLOISONNER, IDOR, DETENTEUR]
docs:
  - titre: OWASP – Multi-Tenant Security Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
defis:
  - affirmation: "Dans une appli multi-tenant, un filtre dans l'interface suffit à séparer les clients."
    reponse: faux
    explication: "Chaque requête serveur doit filtrer."
    phrase: "Chaque requête serveur doit filtrer par client."
  - affirmation: "Oublier le filtre du client dans une seule requête suffit à mélanger les données."
    reponse: vrai
    explication: "Une fuite entre clients."
    phrase: "Un seul oubli suffit à mélanger les données de deux clients."
---

## Définition

Un **tenant** est un **client** d'une application partagée (SaaS) : une entreprise avec ses utilisateurs et ses données. L'appli doit **isoler** chaque tenant : chaque requête filtre par identifiant de client, vérifié côté serveur. Un seul oubli expose les données d'un autre client.

## Analogie

Les appartements d'un immeuble : même adresse, mais chaque porte a sa clé.

## En pratique

```sql
CREATE TABLE factures (id INTEGER, tenant_id INTEGER, montant REAL);
INSERT INTO factures VALUES (1, 7, 120.0), (2, 9, 80.0);
-- Toujours filtrer par le client de l'utilisateur connecté
SELECT * FROM factures WHERE tenant_id = 7;
```

## Pièges courants

- Prendre l'identifiant du client depuis un paramètre envoyé par le navigateur.
- Écrire une requête d'export « admin » qui oublie le filtre.

## À retenir

- Chaque requête serveur doit filtrer par client.
- Un seul oubli suffit à mélanger les données de deux clients.
