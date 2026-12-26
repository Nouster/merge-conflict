---
mot: DELIVERABLE
titre: "Livrable"
niveau: 1
voir_aussi: [INTEGRATION, COLLABORATION]
docs:
  - titre: "12factor.net – Livrable"
    url: https://12factor.net/build-release-run
defis:
  - affirmation: "On construit le livrable une fois puis on le promeut."
    reponse: vrai
    explication: "On le construit une fois."
    phrase: "Produit fini du build."
  - affirmation: "Il faut reconstruire le livrable pour chaque environnement."
    reponse: faux
    explication: "La configuration ne doit pas être figée dedans."
    phrase: "Reconstruire pour chaque environnement donne des livrables différents : on promeut le même."
---

## Définition

Un **livrable** est ce que le build produit pour être déployé : jar, image, archive. On le construit une fois.

## Analogie

Le meuble monté, prêt à partir.

## En pratique

```bash
mvn package        # produit target/app.jar
docker build -t app:1.4 .
```

## Pièges courants

- Reconstruire pour chaque environnement donne des livrables différents : on promeut le même.
- La configuration ne doit pas être figée dedans.

## À retenir

- Produit fini du build.
- Le même partout.
