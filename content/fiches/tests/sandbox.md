---
mot: SANDBOX
titre: "Sandbox"
niveau: 3
voir_aussi: [ISOLATE, BROWSER, FAKE, CONTAINERS]
docs:
  - titre: "MDN – iframe"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe
defis:
  - affirmation: "Une sandbox de paiement permet de tester sans débiter réellement."
    reponse: vrai
    explication: "Elle limite les effets."
    phrase: "Limiter les droits au strict nécessaire."
  - affirmation: "Un service d'essai se comporte exactement comme la production."
    reponse: faux
    explication: "Des écarts existent."
    phrase: "Croire qu'un service d'essai se comporte exactement comme la production."
---

## Définition

Une sandbox est **un environnement isolé où un programme agit avec des droits limités**. En test, c'est aussi un service d'essai qui imite le vrai sans effet réel.

## Analogie

Un bac à sable : on creuse librement sans abîmer le jardin.

## En pratique

```html
<!-- scripts autorisés, origine toujours isolée -->
<iframe
  src="widget.html"
  sandbox="allow-scripts">
</iframe>
```

## Pièges courants

- Combiner `allow-scripts` et `allow-same-origin` sur une page de même origine : elle peut retirer sa sandbox.
- Croire qu'un service d'essai se comporte exactement comme la production.

## À retenir

- Limiter les droits au strict nécessaire.
- Garder aussi quelques vérifications sur le vrai service.
