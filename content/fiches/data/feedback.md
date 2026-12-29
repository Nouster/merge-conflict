---
mot: FEEDBACK
titre: "Feedback (retours)"
niveau: 3
voir_aussi: [MONITOR, RETRAIN, TRACE]
docs:
  - titre: "MLflow – Assessments et feedback"
    url: https://mlflow.org/docs/latest/genai/assessments/feedback/
defis:
  - affirmation: "Le feedback est un jugement sur une réponse du modèle, rattaché à la requête d'origine."
    reponse: vrai
    explication: "Sans ce lien, il est inexploitable."
    phrase: "Le feedback est **le jugement porté après coup sur une réponse, relié à la requête qui l'a produite**."
  - affirmation: "Un vote reste exploitable sans identifiant de requête."
    reponse: faux
    explication: "On ne sait plus ce qu'il juge."
    phrase: "Collecter des votes sans identifiant de requête : le renvoyer au client avec chaque réponse."
---

## Définition

Le feedback est **le jugement porté après coup sur une réponse, relié à la requête qui l'a produite**. Il alimente la surveillance et les prochains jeux d'entraînement.

## Analogie

La fiche d'avis d'un restaurant, avec le numéro de table pour savoir quel plat était visé.

## En pratique

```python
requetes = {"r-42": {"question": "Prix ?", "reponse": "10 €"}}
retours = []

def noter(request_id, pouce):
    if request_id in requetes:   # rattaché à une requête connue
        retours.append({"id": request_id, "pouce": pouce})

noter("r-42", "down")
print(retours)
```

## Pièges courants

- Collecter des votes sans identifiant de requête : le renvoyer au client avec chaque réponse.
- Réentraîner sur tous les retours bruts : les relire et les filtrer d'abord.

## À retenir

- Un jugement lié à une requête.
- Signal partiel et biaisé.
