---
mot: EPINGLER
titre: Épingler une version
niveau: 3
voir_aussi: [LOCKFILE, PROVENANCE, CONFUSION]
docs:
  - titre: GitHub – Security hardening for GitHub Actions
    url: https://docs.github.com/fr/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
defis:
  - affirmation: "Épingler une action à `@v4` garantit le même code à chaque fois."
    reponse: faux
    explication: "Une étiquette peut être déplacée."
    phrase: "Une étiquette peut être déplacée ; une empreinte, non."
  - affirmation: "Épingler à une empreinte de commit fige vraiment le code."
    reponse: vrai
    explication: "Elle ne peut pas changer."
    phrase: "On épingle les actions à un commit et les images à leur empreinte."
---

## Définition

**Épingler**, c'est fixer une dépendance à une version **exacte** ou, mieux, à une **empreinte** qui ne peut pas changer. Une étiquette comme `v4` ou `latest` peut être déplacée vers du code malveillant. On épingle les actions CI à un commit et les images à leur `sha256`.

## Analogie

Commander un livre par son ISBN plutôt que « le dernier roman de l'auteur ».

## En pratique

```yaml
steps:
  - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683  # v4.2.2
```

## Pièges courants

- Utiliser `@main` ou `:latest` en production.
- Épingler sans outil de mise à jour : les correctifs n'arrivent plus.

## À retenir

- Une étiquette peut être déplacée ; une empreinte, non.
- On épingle les actions à un commit et les images à leur empreinte.
