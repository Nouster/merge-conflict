---
mot: NODE
titre: "Node (Kubernetes)"
niveau: 3
voir_aussi: ["HOST"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un node peut héberger plusieurs pods."
    reponse: vrai
    explication: "Le planificateur répartit les pods entre les nodes."
    phrase: "Machine du cluster"
  - affirmation: "Un node est un conteneur Docker."
    reponse: faux
    explication: "C'est une machine du cluster."
    phrase: "Un node est un conteneur"
---

## Définition

Machine, physique ou virtuelle, qui **héberge des pods** dans un cluster.

## Analogie

Comme un étage d'immeuble où s'installent plusieurs locataires.

## En pratique

```text
NAME      STATUS   ROLES
worker-1  Ready    <none>
```

## Pièges courants

- Un node est un conteneur
- Il y a un node par pod

## À retenir

- Machine du cluster
- Héberge plusieurs pods
