---
mot: CONFIGMAP
titre: ConfigMap
niveau: 3
voir_aussi: [PROBE, ENVIRONNEMENT, DOCKERFILE]
docs:
  - titre: Kubernetes – ConfigMaps
    url: https://kubernetes.io/docs/concepts/configuration/configmap/
defis:
  - affirmation: "Une ConfigMap contient des mots de passe en toute sécurité."
    reponse: faux
    explication: "Elle n'est pas chiffrée : on y place les secrets dans un Secret."
    phrase: "Y mettre un mot de passe : la ConfigMap n'est pas chiffrée."
  - affirmation: "Une ConfigMap peut fournir `application.yml` sans reconstruire l'image."
    reponse: vrai
    explication: "Le fichier est monté dans le pod."
    phrase: "Configuration sans reconstruire l'image."
---

## Définition

Une **ConfigMap** est un **objet Kubernetes qui porte la configuration** d'une application : variables d'environnement ou fichiers montés. On change la configuration sans reconstruire l'image. Les secrets vont dans un `Secret`.

## Analogie

Un tableau d'affichage à côté de la machine : on change les réglages sans toucher à la machine.

## En pratique

```yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: boutique }
data:
  SPRING_PROFILES_ACTIVE: prod
  SERVER_PORT: "8080"
```

## Pièges courants

- Y mettre un mot de passe : la ConfigMap n'est pas chiffrée.
- Changer la ConfigMap et croire que l'application la relit : un redémarrage est souvent nécessaire.

## À retenir

- Configuration sans reconstruire l'image.
- Les secrets vont ailleurs.
