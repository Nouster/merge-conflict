---
mot: DOTENV
titre: Fichier .env
niveau: 2
voir_aussi: [PARAMETRAGE, VARIABLE, SECRET]
docs:
  - titre: Docker Docs – Set environment variables (.env)
    url: https://docs.docker.com/compose/how-tos/environment-variables/set-environment-variables/
defis:
  - affirmation: "On commite le `.env` pour que toute l'équipe ait les mêmes secrets."
    reponse: faux
    explication: "On commite un `.env.example` sans valeurs."
    phrase: "On commite un `.env.example` sans valeurs, jamais le `.env`."
  - affirmation: "Docker Compose lit automatiquement un `.env` placé à côté de son fichier."
    reponse: vrai
    explication: "Les variables servent dans le YAML."
    phrase: "Docker Compose lit automatiquement un `.env` placé à côté de son fichier."
---

## Définition

Un fichier **`.env`** contient des variables `CLE=valeur`, une par ligne, chargées au lancement en **local**. Il ne doit **jamais être commité** : il contient souvent des mots de passe.

## Analogie

Le post-it de ses codes, rangé dans son tiroir : jamais affiché au mur.

## En pratique

```bash
cat > .env <<'FIN'
DATABASE_URL=postgres://localhost:5432/boutique
API_KEY=change-moi
FIN
echo ".env" >> .gitignore
```

## Pièges courants

- Commiter le `.env` avec de vrais secrets.
- S'en servir en production à la place d'un vrai gestionnaire de secrets.

## À retenir

- Docker Compose lit automatiquement un `.env` placé à côté de son fichier.
- On commite un `.env.example` sans valeurs, jamais le `.env`.
