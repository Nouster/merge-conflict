---
mot: MIDDLEWARE
titre: "Middleware"
niveau: 2
voir_aussi: [ROUTING, OPTIONS]
docs:
  - titre: "MDN – Glossaire : Middleware"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Middleware
defis:
  - affirmation: "Un middleware qui n'appelle jamais next() bloque la requête suivante."
    reponse: vrai
    explication: "Sans next(), la chaîne s'arrête et la requête ne parvient pas au traitement final."
    phrase: "Oublier d'appeler next() : la requête reste bloquée sans réponse."
  - affirmation: "Un middleware placé après la route protège cette route."
    reponse: faux
    explication: "Il n'est exécuté qu'après la route, il ne peut donc pas la protéger."
    phrase: "Placer l'authentification après la route : elle ne protège rien."
---

## Définition

Un **middleware** est une fonction intercalée entre la réception d'une requête et son traitement final. Il peut journaliser, vérifier l'authentification ou ajouter des en-têtes, puis passer la main au suivant avec `next()`.

## Analogie

Les contrôles successifs d'un aéroport : chacun vérifie quelque chose avant de laisser passer.

## En pratique

```javascript
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
```

## Pièges courants

- Oublier d'appeler next() : la requête reste bloquée sans réponse.
- Placer l'authentification après la route : elle ne protège rien.

## À retenir

- Un middleware s'exécute avant le traitement final.
- Il passe la main au suivant avec next().
