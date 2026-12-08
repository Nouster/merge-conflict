---
mot: OAUTH
titre: OAuth 2.0
niveau: 3
voir_aussi: [SCOPE, PKCE, REFRESH, JWT]
docs:
  - titre: RFC 6749 – OAuth 2.0
    url: https://www.rfc-editor.org/rfc/rfc6749
  - titre: oauth.net – OAuth 2.0
    url: https://oauth.net/2/
defis:
  - affirmation: "OAuth sert à savoir qui est l'utilisateur."
    reponse: faux
    explication: "OAuth autorise un accès ; l'identité passe par OpenID Connect, construit dessus."
    phrase: "S'en servir pour identifier l'utilisateur : OAuth autorise, l'identité passe par OpenID Connect."
  - affirmation: "Avec OAuth, l'application ne voit jamais le mot de passe de l'utilisateur."
    reponse: vrai
    explication: "Elle reçoit un jeton d'accès limité."
    phrase: "Déléguer un accès sans donner son mot de passe."
---

## Définition

**OAuth 2.0** permet à une application d'**agir pour un utilisateur** chez un autre service (lire son agenda, publier une photo) **sans connaître son mot de passe**. L'utilisateur se connecte chez le service, accepte les droits demandés, et l'application reçoit un **jeton d'accès** limité à ces droits.

## Analogie

La clé voiturier : elle démarre la voiture mais n'ouvre ni le coffre ni la boîte à gants, et tu ne donnes pas ton trousseau.

## En pratique

```http
GET /authorize?response_type=code&client_id=agenda-app&scope=lecture:agenda&redirect_uri=https://app.exemple.fr/retour HTTP/1.1
Host: identite.exemple.fr

HTTP/1.1 302 Found
Location: https://app.exemple.fr/retour?code=SplxlOBeZQQYbYS6WxSbIA
```

## Pièges courants

- S'en servir pour identifier l'utilisateur : OAuth autorise, l'identité passe par OpenID Connect.
- Accepter n'importe quelle `redirect_uri` : le code d'autorisation part chez l'attaquant.

## À retenir

- Déléguer un accès sans donner son mot de passe.
- Un jeton limité aux droits acceptés.
- `redirect_uri` vérifiée à l'identique.
