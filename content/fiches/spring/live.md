---
mot: LIVE
titre: "LiveReload"
niveau: 1
voir_aussi: ["BROWSER", "SERVER"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Spring Boot DevTools peut rafraîchir le navigateur après une modification."
    reponse: vrai
    explication: "Son serveur de rechargement déclenche le rafraîchissement."
    phrase: "DevTools recharge le navigateur"
  - affirmation: "LiveReload relance le serveur Java à chaque modification."
    reponse: faux
    explication: "Il rafraîchit le navigateur, sans relancer le serveur."
    phrase: "Oublier l'extension du navigateur : la page ne se rafraîchit pas toute seule."
---

## Définition

Mécanisme de **rechargement** qui rafraîchit le navigateur après un changement, grâce à DevTools.

## Analogie

Comme un miroir qui se met à jour dès qu'on bouge.

## En pratique

```properties
spring.devtools.livereload.enabled=true # rechargement du navigateur
```

## Pièges courants

- Oublier l'extension du navigateur : la page ne se rafraîchit pas toute seule.
- L'attendre en production : DevTools y est désactivé.

## À retenir

- DevTools recharge le navigateur
- Pas besoin de relancer
