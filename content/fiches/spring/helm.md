---
mot: HELM
titre: "Helm"
niveau: 3
voir_aussi: ["DEPENDENCY"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un chart Helm est un paquet de modèles Kubernetes paramétrables."
    reponse: vrai
    explication: "Les values permettent de le personnaliser."
    phrase: "Chart = paquet de modèles"
  - affirmation: "Un chart Helm est une image Docker."
    reponse: faux
    explication: "C'est un paquet de manifestes Kubernetes."
    phrase: "Confondre chart et image Docker : le chart décrit le déploiement, l'image contient l'application."
---

## Définition

Gestionnaire de **paquets Kubernetes** qui installe une application décrite par un **chart**.

## Analogie

Comme un kit de montage de meuble avec un plan et des options.

## En pratique

```bash
helm install app ./mychart --set replicas=3
```

## Pièges courants

- Croire qu'il remplace Kubernetes : il y installe des applications.
- Confondre chart et image Docker : le chart décrit le déploiement, l'image contient l'application.

## À retenir

- Chart = paquet de modèles
- Values pour paramétrer
