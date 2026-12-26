---
mot: CSRF
titre: "Falsification de requête"
niveau: 3
voir_aussi: [AFFINITY, PREFLIGHT]
docs:
  - titre: "MDN – Sécurité : CSRF"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF
defis:
  - affirmation: "HTTPS suffit à empêcher cette attaque."
    reponse: faux
    explication: "La requête part bien du navigateur de la victime, avec son cookie."
    phrase: "Croire que HTTPS suffit : la requête part bien du navigateur de la victime, avec son cookie."
  - affirmation: "Un jeton anti-CSRF rend la requête forgée inutilisable."
    reponse: vrai
    explication: "Le site refuse toute requête qui ne porte pas le jeton attendu."
    phrase: "Un jeton anti-CSRF rend la requête forgée inutilisable."
---

## Définition

Une attaque **CSRF** pousse le navigateur d'une victime connectée à envoyer une requête à un site de confiance, à son insu. Le navigateur joint alors automatiquement le cookie de session, car la requête paraît légitime.

## Analogie

Un faux courrier qui utilise la signature d'une personne connue pour faire signer un document à sa place.

## En pratique

```html
<form action="https://banque.example/virement" method="POST">
  <input type="hidden" name="montant" value="1000">
  <input type="hidden" name="vers" value="attaquant">
</form>
```

## Pièges courants

- Croire que HTTPS suffit : la requête part bien du navigateur de la victime, avec son cookie.
- Oublier un jeton anti-CSRF sur une action qui modifie des données.

## À retenir

- `SameSite=Lax` bloque la plupart de ces envois inter-sites.
- Un jeton anti-CSRF rend la requête forgée inutilisable.
