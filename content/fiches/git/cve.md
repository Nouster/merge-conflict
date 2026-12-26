---
mot: "CVE"
titre: "Identifiant de faille"
niveau: 2
voir_aussi: [SBOM, SECURITY]
docs:
  - titre: "Documentation GitHub – Identifiant de faille"
    url: https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/about-repository-security-advisories
defis:
  - affirmation: "Un numéro CVE corrige la faille."
    reponse: faux
    explication: "Il ne fait que la nommer."
    phrase: "Ignorer une alerte parce que la faille semble lointaine."
  - affirmation: "Une dépendance peut porter un CVE."
    reponse: vrai
    explication: "Il identifie une faille précise."
    phrase: "Il identifie une faille précise."
---

## Définition

Un **CVE** est l'**identifiant public** d'une faille connue.

## Analogie

Le numéro de rappel d'un produit défectueux.

## En pratique

```bash
gh api repos/ada/projet/dependabot/alerts
```

## Pièges courants

- Ignorer une alerte parce que la faille semble lointaine.
- Divulguer une faille avant le correctif.

## À retenir

- Il identifie une faille précise.
- Les alertes le citent.
