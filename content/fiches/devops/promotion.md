---
mot: PROMOTION
titre: Promotion d'une version
niveau: 1
voir_aussi: [ARTEFACT, PREPROD, PRODUCTION]
docs:
  - titre: Jez Humble – Continuous Delivery (Deployment pipeline)
    url: https://continuousdelivery.com/implementing/patterns/
defis:
  - affirmation: "Pour la prod, on refait un build propre du même commit."
    reponse: faux
    explication: "On promeut le paquet déjà testé."
    phrase: "On promeut le paquet déjà testé, sans le reconstruire."
  - affirmation: "La promotion garantit que la prod tourne ce qui a été testé."
    reponse: vrai
    explication: "Même fichier, même empreinte."
    phrase: "La promotion garantit que la prod tourne ce qui a été testé."
---

## Définition

La **promotion** fait passer **le même paquet** d'un environnement au suivant (recette, préprod, prod) **sans le reconstruire**. Seule la configuration change d'un étage à l'autre.

## Analogie

Un élève qui passe en classe supérieure : c'est le même élève, dans une autre salle.

## En pratique

```bash
docker tag api:1.4.0 registre.example/api:1.4.0-preprod
docker tag api:1.4.0 registre.example/api:1.4.0-prod   # même image, aucune reconstruction
```

## Pièges courants

- Reconstruire pour chaque environnement : on livre alors autre chose que ce qui a été testé.
- Changer le code entre deux étages.

## À retenir

- On promeut le paquet déjà testé, sans le reconstruire.
- La promotion garantit que la prod tourne ce qui a été testé.
