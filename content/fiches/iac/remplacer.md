---
mot: REMPLACER
titre: Remplacer plutôt que réparer
niveau: 3
voir_aussi: [PHOENIX, BAKE, ROLLING]
docs:
  - titre: Martin Fowler – ImmutableServer
    url: https://martinfowler.com/bliki/ImmutableServer.html
defis:
  - affirmation: "Dans une infrastructure immuable, on applique les correctifs par SSH."
    reponse: faux
    explication: "On remplace le serveur."
    phrase: "Garder un accès SSH « au cas où » et corriger en place : l'image ne correspond plus à la réalité."
  - affirmation: "Remplacer les serveurs à chaque version empêche la dérive de s'installer."
    reponse: vrai
    explication: "Ils n'ont pas le temps de vieillir."
    phrase: "Revenir en arrière, c'est redéployer l'image précédente."
---

## Définition

Dans une infrastructure **immuable**, on ne modifie jamais un serveur en place : une nouvelle version, c'est une **nouvelle image** et de **nouvelles machines**, qui **remplacent** les anciennes. Revenir en arrière, c'est redéployer l'image précédente.

## Analogie

Changer d'ampoule au lieu de réparer le filament.

## En pratique

```bash
packer build -var version=2.5 web.pkr.hcl
terraform apply -var image_version=2.5
```

## Pièges courants

- Garder un accès SSH « au cas où » et corriger en place : l'image ne correspond plus à la réalité.
- Oublier les données : un serveur remplaçable ne doit rien garder d'unique sur son disque.

## À retenir

- On remplace les serveurs au lieu de les modifier.
- Revenir en arrière, c'est redéployer l'image précédente.
