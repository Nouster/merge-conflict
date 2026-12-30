---
mot: BENTO
titre: Bento (paquet de service BentoML)
niveau: 3
voir_aussi: [SERVE, DEPLOY, PIPELINE]
docs:
  - titre: BentoML – Documentation
    url: https://docs.bentoml.com/
defis:
  - affirmation: "Un Bento regroupe le code du service et ses dépendances."
    reponse: vrai
    explication: "C'est l'unité de déploiement."
    phrase: "Code, modèles et dépendances voyagent ensemble."
  - affirmation: "Un Bento dispense de figer les versions des bibliothèques."
    reponse: faux
    explication: "La reproductibilité en dépend."
    phrase: "Laisser les dépendances flottantes : le service change d'une construction à l'autre, épingler les versions."
---

## Définition

Un Bento est **l'archive prête à déployer produite par BentoML** : code du service, références aux modèles, dépendances et configuration. On peut ensuite en faire une image de conteneur.

## Analogie

Une boîte-repas : tout est rangé ensemble, prêt à emporter.

## En pratique

```python
# Manifeste illustratif de ce qu'un paquet réunit
paquet = {
    "service": "service:IrisClassifier",
    "modeles": ["iris:latest"],
    "dependances": ["scikit-learn==1.6.1"],   # version figée
}
for cle, valeur in paquet.items():
    print(cle, valeur)
```

## Pièges courants

- Laisser les dépendances flottantes : le service change d'une construction à l'autre, épingler les versions.
- Glisser des secrets dans le paquet : ils voyagent avec l'image, les injecter à l'exécution.

## À retenir

- Code, modèles et dépendances voyagent ensemble.
- Un paquet versionné permet de revenir en arrière.
