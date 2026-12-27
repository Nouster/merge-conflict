---
mot: SLIM
titre: "Image slim"
niveau: 2
voir_aussi: [VOLUME, IMAGE, DIGEST]
docs:
  - titre: "Docker Docs – Image slim"
    url: https://docs.docker.com/build/building/best-practices/
defis:
  - affirmation: "Une image slim garde la base de sa distribution."
    reponse: vrai
    explication: "Une variante **slim** retire les paquets inutiles d'une image tout en gardant sa base."
    phrase: "Plus petite."
  - affirmation: "Slim et Alpine utilisent la même bibliothèque C."
    reponse: faux
    explication: "Il manque parfois des outils de compilation."
    phrase: "Slim n'est pas Alpine : la bibliothèque C reste celle de Debian."
---

## Définition

Une variante **slim** retire les paquets inutiles d'une image tout en gardant sa base.

## Analogie

Une valise allégée.

## En pratique

```dockerfile
FROM python:3.12-slim
COPY . /app
```

## Pièges courants

- Slim n'est pas Alpine : la bibliothèque C reste celle de Debian.
- Il manque parfois des outils de compilation.

## À retenir

- Plus petite.
- Même base.
