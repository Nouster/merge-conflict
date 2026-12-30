---
mot: "IMPORT"
titre: "Importer un dépôt"
niveau: 2
voir_aussi: [EXPORT, MIRROR]
docs:
  - titre: "Documentation GitLab – Importer un dépôt"
    url: https://docs.gitlab.com/user/project/import/
defis:
  - affirmation: "Importer ne garde que la dernière version des fichiers."
    reponse: faux
    explication: "L'historique est repris."
    phrase: "Recopier les fichiers et perdre l'historique."
  - affirmation: "GitLab sait importer depuis GitHub."
    reponse: vrai
    explication: "L'historique suit."
    phrase: "L'historique suit."
---

## Définition

**Importer** reprend un projet d'ailleurs **avec son historique**.

## Analogie

Déménager la bibliothèque sans perdre les annotations.

## En pratique

```bash
git clone --mirror https://exemple.com/ancien.git
git push --mirror https://exemple.com/nouveau.git
```

## Pièges courants

- Recopier les fichiers et perdre l'historique.
- Oublier les secrets à recréer.

## À retenir

- L'historique suit.
- Certains éléments dépendent de la source.
