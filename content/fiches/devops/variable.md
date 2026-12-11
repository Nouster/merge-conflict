---
mot: VARIABLE
titre: Variable d'environnement
niveau: 2
voir_aussi: [ENVIRONNEMENT, SECRET, YAML]
docs:
  - titre: The Twelve-Factor App – Configuration
    url: https://12factor.net/fr/config
defis:
  - affirmation: "Committer un `.env` avec des mots de passe est sans risque s'il est privé."
    reponse: faux
    explication: "On ne commite jamais de secrets."
    phrase: "Committer un fichier `.env` avec des mots de passe."
  - affirmation: "On vérifie au démarrage qu'une variable obligatoire est présente."
    reponse: vrai
    explication: "Plutôt qu'échouer plus tard."
    phrase: "Vérifiée au démarrage."
---

## Définition

Une **variable d'environnement** passe une valeur de configuration à un programme sans la mettre dans le code : URL de base de données, niveau de logs, port. Le même artefact se configure ainsi différemment dans chaque environnement. En Java : `System.getenv("DB_URL")` ; Spring Boot les lit automatiquement.

## Analogie

Le thermostat d'un radiateur : le radiateur est le même partout, seul le réglage change selon la pièce.

## En pratique

```bash
export DB_URL="jdbc:postgresql://localhost:5432/boutique"
export LOG_LEVEL=DEBUG
java -jar app.jar                         # l'application lit System.getenv("DB_URL")
docker run -e DB_URL="$DB_URL" boutique:1.0
```

## Pièges courants

- Écrire la configuration en dur dans le code.
- Committer un fichier `.env` avec des mots de passe.
- Ne pas valider au démarrage qu'une variable obligatoire est présente.

## À retenir

- La configuration hors du code.
- Même artefact, configuration différente.
- Vérifiée au démarrage.
