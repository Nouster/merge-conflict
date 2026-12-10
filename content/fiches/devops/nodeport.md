---
mot: NODEPORT
titre: NodePort
niveau: 3
voir_aussi: [SERVICE, WORKER, LOADBALANCER]
docs:
  - titre: Kubernetes – Service type NodePort
    url: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport
defis:
  - affirmation: "Un NodePort ouvre le port 80 sur chaque nœud."
    reponse: faux
    explication: "Un port entre 30000 et 32767 par défaut."
    phrase: "Le port est pris entre 30000 et 32767 par défaut."
  - affirmation: "Le même port est ouvert sur tous les nœuds."
    reponse: vrai
    explication: "N'importe quel nœud renvoie vers le Service."
    phrase: "Le même port est ouvert sur tous les nœuds."
---

## Définition

Un Service de type **NodePort** ouvre **le même port** (entre 30000 et 32767 par défaut) **sur chaque nœud**. C'est le moyen le plus simple de joindre une appli depuis l'extérieur du cluster.

## Analogie

Une porte de service percée au même endroit dans chaque bâtiment du campus.

## En pratique

```yaml
apiVersion: v1
kind: Service
metadata:
  name: boutique
spec:
  type: NodePort
  selector:
    app: boutique
  ports:
    - port: 80
      targetPort: 8080
      nodePort: 30080
```

## Pièges courants

- L'exposer en prod sans répartiteur devant.
- Oublier d'ouvrir ce port dans le pare-feu des nœuds.

## À retenir

- Le port est pris entre 30000 et 32767 par défaut.
- Le même port est ouvert sur tous les nœuds.
