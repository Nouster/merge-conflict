---
mot: "REDIRECT"
titre: "Redirection"
niveau: 3
voir_aussi: [CNAME, PROXY]
docs:
  - titre: "Documentation Git – Redirection"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Une redirection après renommage est éternelle."
    reponse: faux
    explication: "Elle peut être rompue."
    phrase: "Compter indéfiniment sur la redirection."
  - affirmation: "`http.followRedirects` la règle."
    reponse: vrai
    explication: "Mettre à jour les adresses reste conseillé."
    phrase: "Mettre à jour les adresses reste conseillé."
---

## Définition

Une **redirection** **renvoie une requête** vers une nouvelle adresse, après un renommage par exemple.

## Analogie

Le courrier réexpédié après un déménagement.

## En pratique

```bash
git remote set-url origin https://github.com/ada/neuf.git
```

## Pièges courants

- Compter indéfiniment sur la redirection.
- Recréer un dépôt sous l'ancien nom.

## À retenir

- Mettre à jour les adresses reste conseillé.
- Créer un dépôt à l'ancien nom la casse.
