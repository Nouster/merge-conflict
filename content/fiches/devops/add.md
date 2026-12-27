---
mot: ADD
titre: "Instruction ADD"
niveau: 2
voir_aussi: [EXPOSE, ALPINE, HEALTHCHECK]
docs:
  - titre: "Docker Docs – Instruction ADD"
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "`ADD` sait extraire une archive locale."
    reponse: vrai
    explication: "Pour une simple copie, on préfère `COPY`."
    phrase: "Copie et extrait."
  - affirmation: "`ADD` et `COPY` font exactement la même chose."
    reponse: faux
    explication: "Télécharger par `ADD` sans vérifier le contenu est risqué."
    phrase: "`ADD` n'est pas un synonyme de `COPY` : il fait plus, parfois à la surprise."
---

## Définition

**ADD** copie des fichiers dans une image, et sait aussi extraire une archive locale. Pour une simple copie, on préfère `COPY`.

## Analogie

Un déménageur qui, en plus, déballe les cartons.

## En pratique

```dockerfile
FROM alpine:3.20
ADD app.tar.gz /opt/   # archive extraite
```

## Pièges courants

- `ADD` n'est pas un synonyme de `COPY` : il fait plus, parfois à la surprise.
- Télécharger par `ADD` sans vérifier le contenu est risqué.

## À retenir

- Copie et extrait.
- `COPY` pour le reste.
