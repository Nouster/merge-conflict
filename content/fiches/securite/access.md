---
mot: ACCESS
titre: "Accès"
niveau: 1
voir_aussi: [PERMISSION, ROLE, ADMIN]
docs:
  - titre: OWASP – Authorization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "Masquer un lien d'administration suffit à protéger la page."
    reponse: faux
    explication: "L'adresse reste accessible : le serveur doit vérifier."
    phrase: "Le contrôle d'accès se fait côté serveur, à chaque requête."
  - affirmation: "Un accès refusé par défaut limite les oublis."
    reponse: vrai
    explication: "Seuls les droits accordés ouvrent une ressource."
    phrase: "Par défaut, on refuse ce qui n'est pas explicitement autorisé."
---

## Définition

Un **access** (accès) est la **possibilité d'utiliser une ressource** : lire, modifier, entrer. Le **contrôle d'accès** vérifie à chaque demande qu'elle est autorisée.

## Analogie

Un videur qui vérifie la liste à chaque entrée, pas seulement la première fois.

## En pratique

```http
GET /admin/utilisateurs HTTP/1.1
Host: exemple.com

HTTP/1.1 403 Forbidden
```

## Pièges courants

- Cacher un bouton dans l'interface et croire la page protégée.
- Laisser ouverts les droits d'une personne partie.

## À retenir

- Le contrôle d'accès se fait côté serveur, à chaque requête.
- Par défaut, on refuse ce qui n'est pas explicitement autorisé.
