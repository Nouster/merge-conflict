---
mot: HTTPONLY
titre: HttpOnly
niveau: 2
voir_aussi: [SAMESITE, XSS]
docs:
  - titre: MDN – Set-Cookie (HttpOnly)
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "Un cookie HttpOnly n'est pas envoyé au serveur."
    reponse: faux
    explication: "Il est envoyé normalement ; c'est le JavaScript de la page qui ne peut pas le lire."
    phrase: "Croire que le cookie n'est plus envoyé : il part normalement, seul le JavaScript ne le voit pas."
  - affirmation: "HttpOnly empêche un script injecté de voler le cookie de session."
    reponse: vrai
    explication: "document.cookie ne le montre pas."
    phrase: "Empêche le vol du cookie de session."
---

## Définition

**HttpOnly** est un attribut de cookie qui le rend **invisible pour le JavaScript** de la page (`document.cookie`), tout en le laissant partir normalement avec les requêtes. Un script injecté ne peut donc pas le voler.

## Analogie

Un coffre que la banque ouvre pour toi au guichet, mais dont tu n'as pas la clé dans ta poche : on ne peut pas te la voler dans la rue.

## En pratique

```javascript
// Set-Cookie: session=a3f9c2; HttpOnly; Secure
console.log(document.cookie); // le cookie de session n'apparaît pas
```

## Pièges courants

- Croire que le cookie n'est plus envoyé : il part normalement, seul le JavaScript ne le voit pas.
- Croire qu'il empêche le XSS : le script injecté peut toujours agir dans la page, il ne peut juste pas emporter le cookie.

## À retenir

- Invisible pour le JavaScript, envoyé quand même.
- Empêche le vol du cookie de session.
