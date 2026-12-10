---
mot: FIXATION
titre: Fixation de session
niveau: 2
voir_aussi: [RENOUVELER, DETOURNER, JETON]
docs:
  - titre: OWASP – Session fixation
    url: https://owasp.org/www-community/attacks/Session_fixation
defis:
  - affirmation: "La fixation de session vole un cookie déjà connecté."
    reponse: faux
    explication: "Elle impose un identifiant avant la connexion."
    phrase: "La fixation impose un identifiant avant la connexion."
  - affirmation: "Changer l'identifiant de session à la connexion bloque la fixation."
    reponse: vrai
    explication: "L'ancien ne vaut plus rien."
    phrase: "Renouveler l'identifiant à la connexion la bloque."
---

## Définition

Dans une **fixation de session**, l'attaquant obtient un identifiant de session, puis l'**impose** à la victime (par un lien, un sous-domaine). Quand la victime se connecte, si l'identifiant **ne change pas**, l'attaquant partage sa session. La parade : **renouveler** l'identifiant à chaque connexion.

## Analogie

Donner à quelqu'un une clé de casier dont on a gardé le double, avant qu'il y range ses affaires.

## En pratique

```http
GET /connexion?JSESSIONID=ATTAQUANT123 HTTP/1.1
Host: exemple.fr
```

## Pièges courants

- Garder le même identifiant de session avant et après la connexion.
- Accepter un identifiant de session passé dans l'URL.

## À retenir

- La fixation impose un identifiant avant la connexion.
- Renouveler l'identifiant à la connexion la bloque.
