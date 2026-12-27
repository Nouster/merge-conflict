---
mot: MANIFEST
titre: "Manifeste"
niveau: 2
voir_aussi: [VOLUME, IMAGE, DIGEST]
docs:
  - titre: "Kubernetes – Manifeste"
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/
defis:
  - affirmation: "Un manifeste décrit l'état voulu."
    reponse: vrai
    explication: "Un **manifeste** décrit dans un fichier l'état voulu : images, répliques, ports."
    phrase: "État voulu."
  - affirmation: "Modifier un manifeste change aussitôt le cluster."
    reponse: faux
    explication: "Le modifier sans l'appliquer ne change rien."
    phrase: "Un manifeste décrit un résultat, pas la suite des commandes."
---

## Définition

Un **manifeste** décrit dans un fichier l'état voulu : images, répliques, ports.

## Analogie

Le plan remis à l'équipe de montage.

## En pratique

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: web
spec:
  containers:
    - name: web
      image: nginx:1.27
```

## Pièges courants

- Un manifeste décrit un résultat, pas la suite des commandes.
- Le modifier sans l'appliquer ne change rien.

## À retenir

- État voulu.
- Versionné.
