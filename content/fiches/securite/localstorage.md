---
mot: LOCALSTORAGE
titre: localStorage
niveau: 2
voir_aussi: [XSS, HTTPONLY, JETON]
docs:
  - titre: MDN – Window.localStorage
    url: https://developer.mozilla.org/fr/docs/Web/API/Window/localStorage
defis:
  - affirmation: "Le localStorage est protégé contre les scripts injectés."
    reponse: faux
    explication: "Tout script de la page peut le lire."
    phrase: "Tout script de la page peut lire le localStorage."
  - affirmation: "Un cookie HttpOnly est hors de portée de JavaScript, contrairement au localStorage."
    reponse: vrai
    explication: "D'où le conseil pour les jetons."
    phrase: "Un jeton de session va plutôt dans un cookie HttpOnly."
---

## Définition

Le **localStorage** est un stockage clé-valeur du navigateur, propre à chaque site, qui survit à la fermeture de l'onglet. **Tout script** de la page peut le lire : une seule faille XSS suffit à vider son contenu. On évite donc d'y ranger un jeton de session, qu'on préfère dans un cookie HttpOnly.

## Analogie

Un tiroir de bureau sans serrure : pratique, mais tous ceux qui passent peuvent l'ouvrir.

## En pratique

```javascript
localStorage.setItem("theme", "sombre");     // sans risque : une préférence
// À éviter : un script injecté lirait ce jeton
// localStorage.setItem("jeton", jetonDeSession);
```

## Pièges courants

- Ranger un jeton d'accès longue durée dans le localStorage.
- Croire que le localStorage est chiffré ou protégé.

## À retenir

- Tout script de la page peut lire le localStorage.
- Un jeton de session va plutôt dans un cookie HttpOnly.
