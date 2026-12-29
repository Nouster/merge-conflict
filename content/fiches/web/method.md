---
mot: METHOD
titre: Méthode HTTP (method)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Méthode HTTP (method)
  url: https://developer.mozilla.org/fr/docs/Web/HTTP/Methods
defis:
- affirmation: La méthode annonce ce que la requête veut faire de la ressource.
  reponse: vrai
  explication: GET sert à lire et ne doit rien modifier côté serveur.
  phrase: GET sert à lire et ne doit rien modifier côté serveur.
- affirmation: Une requête GET convient pour supprimer des données.
  reponse: faux
  explication: Un robot ou un préchargement peut l'appeler, il faut DELETE ou POST.
  phrase: 'Supprimer des données avec GET : un robot ou un préchargement peut l''appeler, il faut DELETE ou POST.'
---

## Définition

La méthode est **le verbe qui annonce l'intention d'une requête** (GET, POST, PUT, DELETE). Serveurs, caches et navigateurs s'en servent pour savoir si l'appel peut être rejoué ou mis en cache.

## Analogie

Au guichet, la même adresse de dossier sert à le consulter, le déposer ou le faire détruire, selon ce qu'on demande.

## En pratique

```javascript
const res = await fetch('/api/users/42', {
  method: 'DELETE', // le verbe, GET par défaut
});
console.log(res.status);
```

## Pièges courants

- Supprimer des données avec GET : un robot ou un préchargement peut l'appeler, il faut DELETE ou POST.
- Croire que POST chiffre les données : seul HTTPS les protège sur le réseau.

## À retenir

- GET sert à lire et ne doit rien modifier côté serveur.
- DELETE et PUT peuvent être rejoués avec le même effet, pas POST.
