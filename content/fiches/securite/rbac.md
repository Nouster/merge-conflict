---
mot: RBAC
titre: Contrôle d'accès par rôles
niveau: 2
voir_aussi: [ROLE, PERMISSION, ABAC]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "En RBAC, on donne les droits à chaque personne une par une."
    reponse: faux
    explication: "On les donne à des rôles."
    phrase: "En RBAC, on donne les permissions à des rôles."
  - affirmation: "Quand quelqu'un change de poste, on change son rôle, pas ses droits un par un."
    reponse: vrai
    explication: "C'est l'intérêt du modèle."
    phrase: "Un changement de poste se fait en changeant le rôle."
---

## Définition

Le **RBAC** (Role-Based Access Control) attribue des **permissions à des rôles** (comptable, modérateur), puis des rôles aux personnes. Simple à comprendre et à auditer, il devient lourd quand les rôles se multiplient pour couvrir chaque cas particulier.

## Analogie

Les badges d'une entreprise : couleur « technicien » ou « visiteur », pas une liste de portes par personne.

## En pratique

```sql
CREATE TABLE role_permission (role TEXT, permission TEXT);
CREATE TABLE utilisateur_role (utilisateur TEXT, role TEXT);
INSERT INTO role_permission VALUES ('comptable', 'facture:lire'), ('comptable', 'facture:valider');
INSERT INTO utilisateur_role VALUES ('lea', 'comptable');
```

## Pièges courants

- Créer un rôle par personne : on retombe sur des droits individuels.
- Oublier de retirer un rôle quand quelqu'un change de poste.

## À retenir

- En RBAC, on donne les permissions à des rôles.
- Un changement de poste se fait en changeant le rôle.
