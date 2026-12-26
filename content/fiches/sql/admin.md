---
mot: ADMIN
titre: ADMIN
niveau: 1
voir_aussi: [GRANT, REVOKE, USER]
docs:
  - titre: Documentation PostgreSQL – Gestion des rôles
    url: https://www.postgresql.org/docs/current/user-manag.html
defis:
  - affirmation: "L'application doit se connecter avec le compte administrateur."
    reponse: faux
    explication: "Un compte limité suffit : une faille ne donne alors pas tous les droits."
    phrase: "Donner le minimum de droits à chaque compte."
  - affirmation: "Les droits d'une base se donnent avec l'instruction GRANT."
    reponse: vrai
    explication: "GRANT accorde des droits à un utilisateur, REVOKE les retire."
    phrase: "`GRANT` accorde, `REVOKE` retire."
---

## Définition

**L'administrateur** (ou *admin*) gère le serveur de base de données : il crée les bases et les comptes, puis décide qui peut lire ou modifier quoi. Ses pouvoirs sont les plus étendus, c'est pourquoi on ne s'en sert pas au quotidien.

## Analogie

C'est le gardien d'un immeuble qui remet les clés : il choisit qui entre dans quel local, sans entrer lui-même dans chaque appartement.

## En pratique

```text
-- PostgreSQL : l'administrateur crée un compte limité pour l'application
CREATE USER app WITH PASSWORD 'mot_de_passe_long';
GRANT SELECT, INSERT ON client TO app;
-- Retrait d'un droit
REVOKE INSERT ON client FROM app;
```

## Pièges courants

- Connecter l'application avec le compte administrateur : une faille donne alors accès à tout.
- Confondre l'administrateur du serveur et l'utilisateur qui lit des données dans une application.

## À retenir

- L'administrateur gère les comptes et les droits.
- Donner le minimum de droits à chaque compte.
- `GRANT` accorde, `REVOKE` retire.
