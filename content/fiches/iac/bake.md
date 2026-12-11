---
mot: BAKE
titre: Cuire l'image
niveau: 3
voir_aussi: [PACKER, CLOUDINIT, REMPLACER]
docs:
  - titre: Documentation de Packer – Pourquoi Packer
    url: https://developer.hashicorp.com/packer/docs/intro/why
defis:
  - affirmation: "Cuire l'image rend le démarrage plus lent."
    reponse: faux
    explication: "Tout est déjà installé."
    phrase: "Cuire des secrets ou l'adresse de la base de production dans l'image."
  - affirmation: "On peut cuire l'essentiel et laisser la configuration propre à l'environnement au démarrage."
    reponse: vrai
    explication: "Une approche mixte."
    phrase: "Seule la configuration d'environnement reste pour le démarrage."
---

## Définition

**Cuire** (bake) l'image, c'est **tout installer avant** le déploiement, pendant la construction. Le serveur démarre déjà prêt, vite et identique à chaque fois. L'inverse (fry) installe tout au démarrage, ce qui est plus souple mais plus lent et plus fragile.

## Analogie

Un plat cuisiné à l'avance, qu'on n'a plus qu'à réchauffer.

## En pratique

```bash
# Cuire : tout est installé dans l'image
packer build web.pkr.hcl
# Au démarrage, il ne reste que la configuration propre à l'environnement
```

## Pièges courants

- Cuire des secrets ou l'adresse de la base de production dans l'image.
- Tout faire au démarrage : un dépôt de paquets en panne empêche les machines de démarrer.

## À retenir

- Cuire : tout installer pendant la construction de l'image.
- Seule la configuration d'environnement reste pour le démarrage.
