---
mot: ADMIN
titre: Processus d'admin (facteur XII)
niveau: 2
voir_aussi: [PROCESSUS, RELEASE, CODEBASE]
docs:
  - titre: The Twelve-Factor App – XII. Processus d'administration
    url: https://12factor.net/fr/admin-processes
defis:
  - affirmation: "Une migration se lance depuis le poste d'un développeur, avec sa version du code."
    reponse: faux
    explication: "Elle tourne avec le code et la config de la release."
    phrase: "Elle tourne avec le code et la config de la release."
  - affirmation: "Une tâche d'admin est ponctuelle : elle s'arrête une fois finie."
    reponse: vrai
    explication: "Ce n'est pas un service."
    phrase: "Une tâche d'admin est ponctuelle : elle s'arrête une fois finie."
---

## Définition

Les **tâches d'admin** (migration de base, script de correction) tournent comme des **processus ponctuels**, avec **le même code et la même config** que l'appli déployée.

## Analogie

La vidange d'une voiture : faite avec les pièces prévues pour ce modèle.

## En pratique

```bash
docker run --rm --env-file prod.env boutique:1.4.0 java -jar boutique.jar --migrer
```

## Pièges courants

- Lancer un script avec une autre version du code que celle en prod.
- Garder un serveur allumé juste pour lancer des scripts à la main.

## À retenir

- Elle tourne avec le code et la config de la release.
- Une tâche d'admin est ponctuelle : elle s'arrête une fois finie.
