---
mot: METADATA
titre: "Métadonnées"
niveau: 3
voir_aussi: [CONTRACT, TRACE, TTL]
docs:
  - titre: "MLflow – Tracking"
    url: https://mlflow.org/docs/latest/ml/tracking/tracking-api/
  - titre: "Kubernetes – Objects"
    url: https://kubernetes.io/docs/concepts/overview/working-with-objects/
defis:
  - affirmation: "Les métadonnées décrivent un objet sans faire partie de son contenu principal."
    reponse: vrai
    explication: "Nom, version, origine, date."
    phrase: "Les métadonnées sont **des informations qui décrivent un objet : son nom, sa version, son origine**."
  - affirmation: "Noter « dernières données » suffit à décrire l'origine d'un modèle."
    reponse: faux
    explication: "Ce repère bouge avec le temps."
    phrase: "Noter « dernières données » comme origine : enregistrer une version ou une empreinte."
---

## Définition

Les métadonnées sont **des informations qui décrivent un objet : son nom, sa version, son origine**. Pour un modèle, elles permettent de le reproduire et de l'auditer.

## Analogie

L'étiquette d'un bocal : le contenu est dedans, l'histoire est dessus.

## En pratique

```python
import hashlib
import json

donnees = b"id,age\n1,31\n"
meta = {
    "modele": "churn",
    "git_sha": "a1b2c3d",
    "data_sha": hashlib.sha256(donnees).hexdigest()[:12],
}
print(json.dumps(meta))  # à enregistrer avec le modèle
```

## Pièges courants

- Noter « dernières données » comme origine : enregistrer une version ou une empreinte.
- Saisir les informations à la main : les faire écrire par le pipeline.

## À retenir

- Décrire, versionner, tracer.
- Automatiser leur collecte.
