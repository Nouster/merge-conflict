---
mot: VERTICAL
titre: Scalabilité verticale
niveau: 3
voir_aussi: [HORIZONTAL, SCALABILITE, AUTOSCALING]
docs:
  - titre: Kubernetes – Vertical Pod Autoscaling
    url: https://kubernetes.io/docs/concepts/workloads/autoscaling/#scaling-workloads-vertically
defis:
  - affirmation: "La scalabilité verticale n'a pas de limite."
    reponse: faux
    explication: "Elle s'arrête au plus gros serveur."
    phrase: "Elle s'arrête au plus gros serveur."
  - affirmation: "Grandir verticalement ne demande pas de changer l'appli."
    reponse: vrai
    explication: "On lui donne juste plus de ressources."
    phrase: "Grandir verticalement ne demande pas de changer l'appli."
---

## Définition

La **scalabilité verticale** consiste à donner **plus de ressources à une même machine** : plus de CPU, plus de RAM. C'est simple, mais limité par le plus gros serveur et souvent soumis à un redémarrage.

## Analogie

Remplacer sa voiture par un camion plutôt que d'acheter une deuxième voiture.

## En pratique

```bash
# passer à une machine plus grosse (exemple AWS)
aws ec2 modify-instance-attribute --instance-id i-0abc123 --instance-type '{"Value": "m7i.2xlarge"}'
```

## Pièges courants

- Compter dessus sans fin : un jour, il n'y a plus plus gros.
- Oublier le redémarrage que demande le changement.

## À retenir

- Elle s'arrête au plus gros serveur.
- Grandir verticalement ne demande pas de changer l'appli.
