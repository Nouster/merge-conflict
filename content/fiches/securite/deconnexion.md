---
mot: DECONNEXION
titre: Déconnexion
niveau: 2
voir_aussi: [INVALIDER, JETON, SSO]
docs:
  - titre: OWASP – Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "Supprimer le cookie dans le navigateur suffit à déconnecter."
    reponse: faux
    explication: "Le serveur doit aussi oublier la session."
    phrase: "La déconnexion détruit la session côté serveur."
  - affirmation: "Après déconnexion, rejouer l'ancien cookie doit échouer."
    reponse: vrai
    explication: "La session est détruite côté serveur."
    phrase: "Rejouer l'ancien cookie doit échouer."
---

## Définition

Une vraie **déconnexion** détruit la session **côté serveur**, pas seulement le cookie dans le navigateur. Sinon, quelqu'un qui a copié le cookie peut continuer à l'utiliser. Avec une authentification unique, il faut aussi fermer la session centrale.

## Analogie

Rendre sa carte d'accès à l'accueil, et pas seulement la ranger dans sa poche.

## En pratique

```http
POST /deconnexion HTTP/1.1
Cookie: SESSION=8f2a91

HTTP/1.1 204 No Content
Set-Cookie: SESSION=; Max-Age=0; Path=/; Secure; HttpOnly
```

## Pièges courants

- Effacer le cookie côté client sans détruire la session côté serveur.
- Faire la déconnexion en GET : un simple lien sur un autre site la déclenche.

## À retenir

- La déconnexion détruit la session côté serveur.
- Rejouer l'ancien cookie doit échouer.
