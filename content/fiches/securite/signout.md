---
mot: SIGNOUT
titre: Déconnexion
niveau: 2
voir_aussi: [INVALIDATE, EXPIRY, REVOKE]
docs:
  - titre: OWASP – Session Management
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "Effacer le cookie côté navigateur suffit à fermer la session."
    reponse: faux
    explication: "La session reste valable côté serveur."
    phrase: "La déconnexion invalide la session sur le serveur."
  - affirmation: "Un bouton de déconnexion doit invalider la session côté serveur."
    reponse: vrai
    explication: "Sinon une copie du cookie fonctionne encore."
    phrase: "Le serveur doit oublier la session."
---

## Définition

La **déconnexion** (sign out) **met fin à la session des deux côtés** : le serveur l'invalide et le navigateur supprime le cookie.

## Analogie

Rendre la clé de la chambre ne suffit pas si l'hôtel ne désactive pas la carte.

## En pratique

```http
POST /logout HTTP/1.1

HTTP/1.1 204 No Content
Set-Cookie: sid=; Max-Age=0; Path=/; Secure; HttpOnly
Clear-Site-Data: "cache", "storage"
```

## Pièges courants

- Déconnexion par simple requête GET, déclenchable par un autre site.
- Oublier les jetons de rafraîchissement.

## À retenir

- La déconnexion invalide la session sur le serveur.
- Le serveur doit oublier la session.
- Invalider côté serveur.
- Puis nettoyer côté client.
