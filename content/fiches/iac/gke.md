---
mot: GKE
titre: "GKE"
niveau: 3
voir_aussi: [AKS]
docs:
  - titre: "Google Cloud – Présentation de GKE"
    url: https://cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview
defis:
  - affirmation: "GKE est le Kubernetes géré d'AWS."
    reponse: faux
    explication: "C'est celui de Google Cloud ; chez AWS, c'est EKS."
    phrase: "Mélanger GKE, EKS et AKS."
  - affirmation: "En mode Autopilot, Google gère les nœuds du cluster."
    reponse: vrai
    explication: "Tu ne décris que tes charges de travail."
    phrase: "Autopilot délègue aussi les nœuds."
---

## Définition

**GKE** (Google Kubernetes Engine) est le **Kubernetes géré** de Google Cloud.

## Analogie

Un hôtel : tu apportes tes affaires, le bâtiment est déjà tenu.

## En pratique

```bash
gcloud container clusters create-auto demo --region=europe-west1
kubectl get nodes
```

## Pièges courants

- Mélanger GKE, EKS et AKS.
- Oublier que le cluster coûte tant qu'il existe.

## À retenir

- Autopilot délègue aussi les nœuds.
- Le Kubernetes géré de Google.
