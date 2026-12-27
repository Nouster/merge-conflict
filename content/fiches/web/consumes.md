---
mot: CONSUMES
titre: "Consumes"
niveau: 2
voir_aussi: [JERSEY, ENTITY]
docs:
  - titre: "MDN – Content-Type"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type
defis:
  - affirmation: "Une requête dont le Content-Type ne correspond pas reçoit une erreur 415."
    reponse: vrai
    explication: "415 Unsupported Media Type signale un type de corps que la méthode ne sait pas lire."
    phrase: "Une requête dont le Content-Type ne correspond pas reçoit une erreur 415."
  - affirmation: "@Consumes décrit le type de la réponse renvoyée au client."
    reponse: faux
    explication: "C'est @Produces qui décrit la réponse ; @Consumes décrit le corps reçu."
    phrase: "Confondre @Consumes (entrée) et @Produces (sortie) : l'un lit le corps, l'autre décrit la réponse."
---

## Définition

L'annotation **@Consumes** indique les types MIME qu'une méthode de ressource JAX-RS sait lire dans le corps de la requête.

## Analogie

La liste des formats qu'un guichet accepte : on peut déposer un dossier en PDF, pas en vidéo.

## En pratique

```text
@POST
@Consumes(MediaType.APPLICATION_JSON)
Response creer(Utilisateur utilisateur);
```

## Pièges courants

- Une requête dont le Content-Type ne correspond pas reçoit une erreur 415.
- Confondre @Consumes (entrée) et @Produces (sortie) : l'un lit le corps, l'autre décrit la réponse.

## À retenir

- @Consumes = type de la requête entrante.
- Pas de correspondance : réponse 415 Unsupported Media Type.
