---
mot: CLEAN
titre: "Phase clean"
niveau: 1
voir_aussi: [PATCH, SMOKE, WRAPPER]
docs:
  - titre: "Apache Maven – Phase clean"
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "`mvn clean` supprime le dossier des fichiers produits."
    reponse: vrai
    explication: "Le build repart ainsi de zéro."
    phrase: "Efface les fichiers produits."
  - affirmation: "Maven exécute `clean` avant chaque commande sans qu'on le demande."
    reponse: faux
    explication: "L'ajouter partout ralentit les builds locaux."
    phrase: "`clean` ne s'exécute pas tout seul : il faut le demander."
---

## Définition

La phase **clean** de Maven supprime le dossier `target`. Le build repart ainsi de zéro.

## Analogie

Nettoyer le plan de travail avant de cuisiner.

## En pratique

```bash
mvn clean package   # efface puis reconstruit
```

## Pièges courants

- `clean` ne s'exécute pas tout seul : il faut le demander.
- L'ajouter partout ralentit les builds locaux.

## À retenir

- Efface les fichiers produits.
- Utile après un changement de branche.
