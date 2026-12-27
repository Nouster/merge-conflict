---
mot: MOUNT
titre: "volumeMounts"
niveau: 3
voir_aussi: ["HOST"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "volumeMounts indique le chemin où le volume apparaît dans le conteneur."
    reponse: vrai
    explication: "mountPath donne l'emplacement."
    phrase: "Chemin dans le conteneur"
  - affirmation: "volumeMounts crée le volume physique sur le disque."
    reponse: faux
    explication: "Le volume est déclaré à part, dans volumes."
    phrase: "Le volume est copié dans l'image"
---

## Définition

Déclare où un **volume** est rattaché dans le système de fichiers du conteneur.

## Analogie

Comme brancher un disque dur externe sur un dossier de l'ordinateur.

## En pratique

```yaml
containers:
  - name: app
    volumeMounts:
      - name: data
        mountPath: /data
```

## Pièges courants

- Le volume est copié dans l'image
- Un volume se monte sans aucune déclaration

## À retenir

- Chemin dans le conteneur
- Lié à un volume déclaré dans le pod
