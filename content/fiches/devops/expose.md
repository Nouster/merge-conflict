---
mot: EXPOSE
titre: Instruction EXPOSE
niveau: 2
voir_aussi: [MAPPING, DOCKERFILE, CONTENEUR]
docs:
  - titre: "Docker Docs – Dockerfile reference : EXPOSE"
    url: https://docs.docker.com/reference/dockerfile/#expose
defis:
  - affirmation: "`EXPOSE 8080` rend l'appli joignable depuis l'hôte."
    reponse: faux
    explication: "Il faut `-p` au lancement."
    phrase: "`EXPOSE` ne publie rien : il faut `-p` au lancement."
  - affirmation: "`EXPOSE` sert de documentation."
    reponse: vrai
    explication: "Il dit quel port l'appli écoute."
    phrase: "`EXPOSE` sert de documentation."
---

## Définition

`EXPOSE` **documente** le port que l'appli écoute dans le conteneur. Il **ne publie rien** : pour joindre ce port depuis l'hôte, il faut `-p 8080:8080` au lancement.

## Analogie

L'étiquette « sonnette » sur une porte : il faut encore que quelqu'un branche le fil.

## En pratique

```bash
docker run -d -p 8080:8080 boutique:1.4.0   # c'est -p qui publie
```

## Pièges courants

- Croire qu'`EXPOSE` suffit et chercher pourquoi le port ne répond pas.
- Exposer un port que l'appli n'écoute pas.

## À retenir

- `EXPOSE` ne publie rien : il faut `-p` au lancement.
- `EXPOSE` sert de documentation.
