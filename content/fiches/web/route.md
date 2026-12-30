---
mot: ROUTE
titre: ROUTE
niveau: 1
voir_aussi: [REST, RELATIVE]
docs:
  - titre: MDN – URLPattern
    url: https://developer.mozilla.org/en-US/docs/Web/API/URLPattern
defis:
  - affirmation: "Une route relie méthode, chemin et traitement."
    reponse: vrai
    explication: "Une route associe une méthode, un chemin et le code qui le traite."
    phrase: "Une route relie méthode, chemin et traitement."
  - affirmation: "La route la plus générique gagne toujours sur la plus précise."
    reponse: faux
    explication: "Dans la plupart des frameworks, la première route qui correspond répond, donc on place les précises d'abord."
    phrase: "Mettre les routes génériques avant les précises : la première qui correspond répond."
---

## Définition

Une **route** associe une méthode et un chemin d'URL à un traitement côté serveur ou à un composant : `GET /produits/:id` appelle la fiche d'un produit.

## Analogie

L'aiguillage d'une gare : chaque train part sur la voie qui correspond à sa destination.

## En pratique

```javascript
app.get("/produits/:id", (req, res) => {
  res.send(`Produit ${req.params.id}`);
});
```

## Pièges courants

- Mettre les routes génériques avant les précises : la première qui correspond répond.
- Oublier la méthode : GET et POST peuvent viser le même chemin avec des traitements différents.

## À retenir

- Une route relie méthode, chemin et traitement.
- La première route qui correspond répond, dans la plupart des frameworks.
