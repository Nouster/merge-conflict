---
mot: AKS
titre: "AKS"
niveau: 3
voir_aussi: [GKE, EXISTING]
docs:
  - titre: "Azure – Qu'est-ce qu'AKS ?"
    url: https://learn.microsoft.com/azure/aks/what-is-aks
defis:
  - affirmation: "Avec AKS, tu installes toi-même le plan de contrôle Kubernetes."
    reponse: faux
    explication: "Azure le fournit et le gère."
    phrase: "Vouloir administrer le plan de contrôle à la main."
  - affirmation: "`az aks get-credentials` configure `kubectl` pour un cluster."
    reponse: vrai
    explication: "La commande ajoute le contexte au fichier kubeconfig."
    phrase: "Une commande suffit pour brancher `kubectl`."
---

## Définition

**AKS** (Azure Kubernetes Service) est le **Kubernetes géré** d'Azure : le fournisseur s'occupe du plan de contrôle.

## Analogie

Louer un appartement avec syndic : tu meubles, l'immeuble est entretenu.

## En pratique

```bash
az aks get-credentials -g mon-rg -n mon-cluster
kubectl get nodes
```

## Pièges courants

- Vouloir administrer le plan de contrôle à la main.
- Oublier que les nœuds restent facturés et à mettre à jour.

## À retenir

- Une commande suffit pour brancher `kubectl`.
- Le Kubernetes géré d'Azure.
