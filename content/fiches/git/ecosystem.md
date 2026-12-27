---
mot: "ECOSYSTEM"
titre: "Écosystème Dependabot"
niveau: 3
voir_aussi: [ALERT, CODEQL]
docs:
  - titre: "Documentation GitHub – Écosystème Dependabot"
    url: https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference
defis:
  - affirmation: "Une seule entrée couvre tous les gestionnaires."
    reponse: faux
    explication: "Il en faut une par écosystème."
    phrase: "Oublier les actions dans la surveillance."
  - affirmation: "La fréquence se règle."
    reponse: vrai
    explication: "Chaque entrée vise un dossier."
    phrase: "Chaque entrée vise un dossier."
---

## Définition

Un **ecosystem** désigne le **gestionnaire de paquets** que Dependabot surveille.

## Analogie

Chaque rayon a son fournisseur.

## En pratique

```bash
cat .github/dependabot.yml
```

## Pièges courants

- Oublier les actions dans la surveillance.
- Ouvrir trop de demandes d'un coup.

## À retenir

- Chaque entrée vise un dossier.
- `github-actions` en fait partie.
