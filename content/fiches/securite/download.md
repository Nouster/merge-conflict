---
mot: DOWNLOAD
titre: "Téléchargement"
niveau: 1
voir_aussi: [UPDATE, ADWARE, VIRUS]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Tout site bien classé propose des fichiers sûrs."
    reponse: faux
    explication: "La publicité et les copies piégées existent."
    phrase: "On télécharge depuis la source officielle."
  - affirmation: "Une empreinte différente de celle publiée signale un problème."
    reponse: vrai
    explication: "Le fichier n'est pas celui attendu."
    phrase: "Comparer l'empreinte détecte un fichier altéré."
---

## Définition

Un **download** est la **copie d'un fichier depuis le réseau vers son appareil**. La source détermine la confiance ; une empreinte permet de vérifier le fichier.

## Analogie

Acheter en boutique officielle plutôt qu'à la sauvette.

## En pratique

```bash
# Comparer l'empreinte avec celle publiée par l'éditeur
sha256sum installateur.iso
```

## Pièges courants

- Cliquer sur le premier faux bouton « Télécharger ».
- Exécuter un script trouvé en ligne sans le lire.

## À retenir

- On télécharge depuis la source officielle.
- Comparer l'empreinte détecte un fichier altéré.
