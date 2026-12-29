---
mot: OCI
titre: OCI (Open Container Initiative)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation OCI (Open Container Initiative)
  url: https://opencontainers.org/
defis:
- affirmation: Une image conforme OCI peut être lancée par plusieurs runtimes.
  reponse: vrai
  explication: Des normes, pas un produit.
  phrase: Des normes, pas un produit
- affirmation: Une image construite avec Docker ne peut tourner qu'avec Docker.
  reponse: faux
  explication: Les runtimes OCI la lisent aussi.
  phrase: 'Croire qu''une image Docker ne tourne qu''avec Docker : les runtimes OCI la lisent aussi.'
---

## Définition

L'OCI définit des **normes ouvertes pour les conteneurs** (image, exécution, distribution). Une image construite par un outil tourne ainsi avec un autre.

## Analogie

La taille normalisée des conteneurs maritimes, que tout port sait manipuler.

## En pratique

```bash
# construire avec Docker, au format OCI
docker buildx build --output type=oci,dest=app.tar .
# lister le contenu de l'archive
tar -tf app.tar
```

## Pièges courants

- Croire qu'une image Docker ne tourne qu'avec Docker : les runtimes OCI la lisent aussi.
- Penser que l'OCI est un logiciel : c'est un ensemble de spécifications.

## À retenir

- Des normes, pas un produit
- Images interchangeables entre outils
