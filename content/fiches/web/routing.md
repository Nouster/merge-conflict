---
mot: ROUTING
titre: "Routage"
niveau: 2
voir_aussi: [MIDDLEWARE, OPTIONS]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Une route GET ne traite pas une requête POST, même sur la même URL."
    reponse: vrai
    explication: "La route associe une méthode, un chemin et un gestionnaire."
    phrase: "Oublier la méthode : une route GET ne répond pas à un POST."
  - affirmation: "Deux routes identiques ont des réponses cumulées, toutes deux exécutées."
    reponse: faux
    explication: "La première route correspondante répond et le traitement s'arrête là."
    phrase: "Déclarer deux routes identiques : seule la première est appelée."
---

## Définition

Le **routage** associe une URL et une méthode HTTP à la fonction qui doit la traiter. Le framework lit la requête, compare son chemin et sa méthode, puis appelle le bon gestionnaire.

## Analogie

L'aiguillage d'une gare : chaque train part sur la voie qui correspond à sa destination.

## En pratique

```javascript
app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id });
});
```

## Pièges courants

- Déclarer deux routes identiques : seule la première est appelée.
- Oublier la méthode : une route GET ne répond pas à un POST.

## À retenir

- Une route = méthode + chemin + gestionnaire.
- La première route correspondante est celle qui répond.
