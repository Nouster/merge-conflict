---
mot: GRADLE
titre: "Gradle"
niveau: 2
voir_aussi: [CONFIG, LOGGER]
docs:
  - titre: "Gradle – Guide de l'utilisateur"
    url: https://docs.gradle.org/current/userguide/userguide.html
defis:
  - affirmation: "Gradle exécute toujours toutes les tâches, même sans aucun changement."
    reponse: faux
    explication: "Les tâches déjà à jour sont sautées grâce au cache."
    phrase: "Relancer un build sans changement reprend le cache : les tâches à jour sont sautées."
  - affirmation: "Utiliser un Gradle installé localement au lieu du wrapper peut donner une autre version."
    reponse: vrai
    explication: "Le wrapper fixe la version utilisée par le projet ; une installation locale peut différer."
    phrase: "Utiliser un Gradle installé localement au lieu du wrapper peut donner une autre version."
---

## Définition

**Gradle** construit un projet à partir de tâches décrites dans un script ; les dépendances sont téléchargées puis mises en cache.

## Analogie

Une recette avec des étapes numérotées : chaque étape n'est refaite que si ses ingrédients ont changé.

## En pratique

```bash
./gradlew build
./gradlew test --info
```

## Pièges courants

- Utiliser un Gradle installé localement au lieu du wrapper peut donner une autre version.
- Relancer un build sans changement reprend le cache : les tâches à jour sont sautées.

## À retenir

- Gradle = outil de build piloté par des tâches.
- Toujours passer par le wrapper du projet.
