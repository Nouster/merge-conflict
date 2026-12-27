---
mot: BRUNO
titre: Client Bruno
niveau: 2
voir_aussi: [COLLECTION, OKHTTP]
docs:
  - titre: Documentation officielle
    url: https://www.usebruno.com/
defis:
  - reponse: vrai
    affirmation: "Bruno stocke les requêtes dans des fichiers texte versionnables."
    explication: "Ces fichiers se suivent avec Git."
    phrase: "Bruno stocke les requêtes dans des fichiers texte versionnables."
  - reponse: faux
    affirmation: "Bruno enregistre ses collections uniquement dans un service cloud."
    explication: "Les secrets ne doivent pas être committés en clair dans les fichiers Bruno."
    phrase: "Les secrets ne doivent pas être committés en clair dans les fichiers Bruno."
---

## Définition

**Bruno** est un client d'API open source qui stocke ses requêtes dans des fichiers texte, versionnables avec Git. Il fonctionne hors ligne, sans compte obligatoire.

## Analogie

C'est un carnet de notes rangé dans le dépôt, au lieu d'un cahier caché dans un outil.

## En pratique

```text
meta { name: Produits }
get {
  url: https://api.exemple.com/produits
}
```

## Pièges courants

- Les secrets ne doivent pas être committés en clair dans les fichiers Bruno.
- Un fichier Bruno se lit comme du texte, mais ses changements ne se testent pas tout seuls.

## À retenir

- Bruno stocke les requêtes dans des fichiers texte versionnables.
- Bruno fonctionne sans compte obligatoire.
