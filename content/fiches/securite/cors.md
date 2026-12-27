---
mot: CORS
titre: CORS
niveau: 2
voir_aussi: [ORIGIN, CSRF, CSP]
docs:
  - titre: MDN – CORS
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
defis:
  - affirmation: "CORS empêche curl d'appeler une API."
    reponse: faux
    explication: "Seuls les navigateurs appliquent CORS."
    phrase: "CORS ne remplace pas l'authentification."
  - affirmation: "CORS autorise certaines origines à lire les réponses."
    reponse: vrai
    explication: "Le serveur le déclare par en-têtes."
    phrase: "CORS assouplit la règle de même origine."
---

## Définition

**CORS** permet à un serveur de **déclarer quelles autres origines peuvent lire ses réponses** dans un navigateur. C'est un assouplissement contrôlé, pas une barrière supplémentaire.

## Analogie

Une liste d'invités remise au videur du navigateur ; qui passe par une autre porte n'est pas concerné.

## En pratique

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Credentials: true
```

## Pièges courants

- Recopier l'origine reçue tout en autorisant les cookies.
- Voir CORS comme une protection contre le CSRF.

## À retenir

- CORS ne remplace pas l'authentification.
- CORS assouplit la règle de même origine.
- CORS ouvre, il ne ferme pas.
- Liste précise d'origines.
