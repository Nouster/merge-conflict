---
mot: PLUGIN
titre: Plugin
niveau: 2
voir_aussi: [MAVEN, GRADLE, BUILD, COVERAGE]
docs:
  - titre: pytest – Plugins
    url: https://docs.pytest.org/en/stable/how-to/plugins.html
defis:
  - affirmation: "Une extension ajoute des capacités sans modifier le code de l'outil."
    reponse: vrai
    explication: "Elle passe par des points d'extension."
    phrase: "Une extension ajoute des capacités sans modifier le code de l'outil."
  - affirmation: "Installer un outil de couverture impose à lui seul un seuil."
    reponse: faux
    explication: "Le seuil doit être configuré."
    phrase: "Croire qu'installer l'extension suffit à imposer un seuil."
---

## Définition

Un plugin **ajoute une capacité à un outil sans modifier son code**, en se branchant sur des points d'extension prévus. Couverture, rapports ou parallélisme arrivent ainsi dans un build.

## Analogie

Un accessoire qu'on visse sur une perceuse.

## En pratique

```bash
pip install pytest-cov          # installe le greffon
pytest --cov=mon_paquet         # option ajoutée par le greffon
```

## Pièges courants

- Empiler des extensions sans figer leurs versions.
- Croire qu'installer l'extension suffit à imposer un seuil.

## À retenir

- Une extension ajoute des capacités sans modifier le code de l'outil.
- Figer les versions.
