---
mot: ROTATE
titre: "Rotation de secret"
niveau: 3
voir_aussi: [PROPERTIES, DOTENV, OVERRIDE]
docs:
  - titre: "docs.aws.amazon.com – Rotation de secret"
    url: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html
defis:
  - affirmation: "Une rotation révoque l'ancien secret."
    reponse: vrai
    explication: "La **rotation** remplace régulièrement un secret et révoque l'ancien."
    phrase: "Remplacer et révoquer."
  - affirmation: "Créer un nouveau secret suffit, l'ancien peut rester."
    reponse: faux
    explication: "Sans automatisation, la rotation est repoussée."
    phrase: "Ajouter un nouveau secret sans révoquer l'ancien ne sert à rien."
---

## Définition

La **rotation** remplace régulièrement un secret et révoque l'ancien.

## Analogie

Changer les serrures.

## En pratique

```bash
openssl rand -base64 32   # nouveau secret
```

## Pièges courants

- Ajouter un nouveau secret sans révoquer l'ancien ne sert à rien.
- Sans automatisation, la rotation est repoussée.

## À retenir

- Remplacer et révoquer.
- Régulièrement.
