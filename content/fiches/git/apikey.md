---
mot: "APIKEY"
titre: "Clé d'API"
niveau: 2
voir_aussi: [PAT, ROTATE]
docs:
  - titre: "Documentation GitHub – Clé d'API"
    url: https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
defis:
  - affirmation: "Une clé d'API dans un dépôt privé ne risque rien."
    reponse: faux
    explication: "Elle peut fuiter."
    phrase: "La valider dans le code."
  - affirmation: "La détection de secrets la repère."
    reponse: vrai
    explication: "Elle se range dans les secrets."
    phrase: "Elle se range dans les secrets."
---

## Définition

Une **clé d'API** est un **secret** qui identifie un programme auprès d'un service.

## Analogie

La carte d'un distributeur.

## En pratique

```bash
gh secret set API_KEY
```

## Pièges courants

- La valider dans le code.
- L'envoyer par messagerie.

## À retenir

- Elle se range dans les secrets.
- Une clé publiée doit être remplacée.
