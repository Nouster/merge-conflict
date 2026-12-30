---
mot: CRIO
titre: CRI-O
niveau: 2
voir_aussi: []
docs:
- titre: Documentation CRI-O
  url: https://cri-o.io/
defis:
- affirmation: CRI-O fait tourner les conteneurs d'un nœud Kubernetes.
  reponse: vrai
  explication: Un runtime pour Kubernetes seulement.
  phrase: Un runtime pour Kubernetes seulement
- affirmation: CRI-O sert à construire les images de conteneurs.
  reponse: faux
  explication: Sur le nœud, on inspecte avec crictl.
  phrase: 'Y chercher la commande docker : sur le nœud, on inspecte avec crictl.'
---

## Définition

CRI-O est un **runtime de conteneurs fait pour Kubernetes**. Il implémente l'interface CRI avec des outils conformes OCI, sans le reste de Docker.

## Analogie

Un moteur conçu pour un seul modèle de voiture, sans accessoires.

## En pratique

```bash
# sur un nœud qui utilise CRI-O
systemctl status crio
sudo crictl info
sudo crictl ps   # conteneurs vus par la CRI
```

## Pièges courants

- Y chercher la commande docker : sur le nœud, on inspecte avec crictl.
- Croire qu'il construit des images : il les exécute, la construction se fait ailleurs.

## À retenir

- Un runtime pour Kubernetes seulement
- crictl sert à l'inspecter
