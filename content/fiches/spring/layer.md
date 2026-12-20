---
mot: LAYER
titre: Couche (layer)
niveau: 3
voir_aussi: [DOCKERFILE, BUILDPACK, FATJAR]
docs:
  - titre: Spring Boot – Efficient Container Images
    url: https://docs.spring.io/spring-boot/reference/packaging/container-images/efficient-images.html
defis:
  - affirmation: "Toute modification de l'application oblige à reconstruire toute l'image."
    reponse: faux
    explication: "Seule la couche modifiée est reconstruite."
    phrase: "Tout copier en une seule ligne : chaque modification invalide l'image entière."
  - affirmation: "Séparer dépendances et code en couches accélère les reconstructions."
    reponse: vrai
    explication: "Les dépendances changent rarement."
    phrase: "Dépendances stables, code changeant : couches séparées."
---

## Définition

Une **couche** (layer) est un **étage d'une image de conteneur** : seul celui dont le contenu change est reconstruit et renvoyé. Boot peut découper le jar en couches : dépendances (stables) d'un côté, code (changeant) de l'autre.

## Analogie

Les étages d'un gâteau : on refait le glaçage sans refaire les génoises.

## En pratique

```bash
# extrait les couches du jar pour les copier séparément dans l'image
java -Djarmode=tools -jar app.jar extract --layers --destination extrait
```

## Pièges courants

- Tout copier en une seule ligne : chaque modification invalide l'image entière.
- Mettre le code avant les dépendances : le code change souvent, les dépendances sont retéléchargées.

## À retenir

- Dépendances stables, code changeant : couches séparées.
- Seule la couche modifiée est renvoyée.
