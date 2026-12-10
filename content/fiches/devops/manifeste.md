---
mot: MANIFESTE
titre: Manifeste Kubernetes
niveau: 3
voir_aussi: [YAML, KUBECTL, KUBERNETES]
docs:
  - titre: Kubernetes – Objects In Kubernetes
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/
defis:
  - affirmation: "Un manifeste liste les commandes à lancer, dans l'ordre."
    reponse: faux
    explication: "Il décrit l'état voulu."
    phrase: "Un manifeste décrit l'état voulu, pas des commandes."
  - affirmation: "On versionne les manifestes dans Git."
    reponse: vrai
    explication: "On voit qui a changé quoi."
    phrase: "On versionne les manifestes dans Git."
---

## Définition

Un **manifeste** est un fichier (souvent YAML) qui **décrit l'état voulu** d'un objet : `apiVersion`, `kind`, `metadata`, `spec`. Kubernetes compare en continu cet état à la réalité et corrige l'écart.

## Analogie

Un plan d'architecte : il dit à quoi la maison doit ressembler, pas l'ordre des coups de marteau.

## En pratique

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: boutique
spec:
  replicas: 3
  selector:
    matchLabels:
      app: boutique
  template:
    metadata:
      labels:
        app: boutique
    spec:
      containers:
        - name: boutique
          image: ghcr.io/acme/boutique:1.4.0
```

## Pièges courants

- Modifier le cluster à la main : le manifeste ne dit plus la vérité.
- Oublier `selector` ou des étiquettes qui ne correspondent pas.

## À retenir

- Un manifeste décrit l'état voulu, pas des commandes.
- On versionne les manifestes dans Git.
