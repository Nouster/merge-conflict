---
mot: SECURE
titre: Attribut Secure
niveau: 2
voir_aussi: [HTTPONLY, SAMESITE, HTTPS]
docs:
  - titre: MDN – Set-Cookie
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "L'attribut Secure chiffre le contenu du cookie."
    reponse: faux
    explication: "Il limite seulement son envoi au HTTPS."
    phrase: "Secure limite l'envoi du cookie au HTTPS."
  - affirmation: "Sans Secure, un cookie peut partir en clair sur HTTP."
    reponse: vrai
    explication: "Lisible sur un Wi-Fi public."
    phrase: "Sans lui, un cookie peut partir en clair."
---

## Définition

L'attribut **Secure** demande au navigateur de n'envoyer le cookie **que sur une connexion chiffrée** (HTTPS). Sans lui, une seule requête en HTTP simple suffit à l'exposer sur le réseau. Il ne chiffre pas le contenu du cookie.

## Analogie

Une lettre qu'on n'accepte de confier qu'à un transporteur blindé.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: SESSION=8f2a91; Secure; HttpOnly; SameSite=Lax; Path=/
```

## Pièges courants

- Oublier Secure sur le cookie de session.
- Croire que Secure rend le contenu du cookie illisible.

## À retenir

- Secure limite l'envoi du cookie au HTTPS.
- Sans lui, un cookie peut partir en clair.
