---
mot: DIGEST
titre: Digest d'image
niveau: 2
voir_aussi: [IMAGE, REGISTRE, ARTEFACT]
docs:
  - titre: "Docker Docs – docker image pull : pull by digest"
    url: https://docs.docker.com/reference/cli/docker/image/pull/#pull-an-image-by-digest-immutable-identifier
defis:
  - affirmation: "Le tag `1.4.0` garantit que l'image ne changera jamais."
    reponse: faux
    explication: "Un tag peut être déplacé."
    phrase: "Un tag peut être déplacé ; le digest jamais."
  - affirmation: "Le digest est calculé à partir du contenu de l'image."
    reponse: vrai
    explication: "Même contenu, même empreinte."
    phrase: "Le digest est calculé à partir du contenu de l'image."
---

## Définition

Le **digest** est l'**empreinte** (`sha256:…`) d'une image, calculée à partir de son contenu. Contrairement au tag, il ne peut **jamais** désigner un autre contenu.

## Analogie

L'empreinte digitale d'une personne, là où le prénom peut être partagé.

## En pratique

```bash
docker pull ghcr.io/acme/boutique@sha256:9f2c3b1e4d5a6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f8
```

## Pièges courants

- Déployer `latest` et ne plus savoir ce qui tourne.
- Croire qu'un tag de version ne peut pas être réécrit.

## À retenir

- Un tag peut être déplacé ; le digest jamais.
- Le digest est calculé à partir du contenu de l'image.
