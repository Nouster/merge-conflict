---
mot: "PIN"
titre: "Épingler"
niveau: 3
voir_aussi: [UNPIN, USES]
docs:
  - titre: "Documentation GitHub – Épingler"
    url: https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
defis:
  - affirmation: "Un tag d'action ne peut jamais être déplacé."
    reponse: faux
    explication: "Il peut l'être."
    phrase: "Suivre une étiquette mobile pour une action tierce."
  - affirmation: "Épingler un ticket le met en tête."
    reponse: vrai
    explication: "Un SHA complet fige la version."
    phrase: "Un SHA complet fige la version."
---

## Définition

**Pin** **fige** une version, ou **épingle** un élément pour le mettre en avant.

## Analogie

Planter une punaise pour que rien ne bouge.

## En pratique

```bash
gh issue pin 12
```

## Pièges courants

- Suivre une étiquette mobile pour une action tierce.
- Épingler et ne jamais mettre à jour.

## À retenir

- Un SHA complet fige la version.
- Dependabot peut proposer les mises à jour.
