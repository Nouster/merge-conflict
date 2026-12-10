---
mot: DISTROLESS
titre: Image distroless
niveau: 2
voir_aussi: [ALPINE, IMAGE, MULTISTAGE]
docs:
  - titre: GitHub – GoogleContainerTools/distroless
    url: https://github.com/GoogleContainerTools/distroless
defis:
  - affirmation: "On peut ouvrir un shell dans une image distroless."
    reponse: faux
    explication: "Elle n'en contient pas."
    phrase: "Elle n'a pas de shell : on débogue autrement."
  - affirmation: "Moins d'outils dans l'image, c'est moins de failles à corriger."
    reponse: vrai
    explication: "Le scanner trouve moins de choses."
    phrase: "Moins d'outils dans l'image, c'est moins de failles à corriger."
---

## Définition

Une image **distroless** ne contient que **le runtime** (par exemple Java) et l'appli : ni shell, ni gestionnaire de paquets. Elle est petite et offre peu de prise à un attaquant.

## Analogie

Une valise avec juste les vêtements du voyage, sans la trousse à outils.

## En pratique

```dockerfile
FROM gcr.io/distroless/java21-debian12
COPY target/boutique.jar /app.jar
CMD ["/app.jar"]
```

## Pièges courants

- Écrire `CMD java -jar …` : sans shell, la forme texte ne marche pas.
- Compter sur `docker exec … sh` pour déboguer.

## À retenir

- Moins d'outils dans l'image, c'est moins de failles à corriger.
- Elle n'a pas de shell : on débogue autrement.
