---
mot: UPDATE
titre: "Mise à jour"
niveau: 1
voir_aussi: [COMPILER, MAJOR, NPM]
docs:
  - titre: "npm Docs – Mise à jour"
    url: https://docs.npmjs.com/cli/commands/npm-update
defis:
  - affirmation: "Des mises à jour petites et fréquentes sont moins risquées."
    reponse: vrai
    explication: "Petites et fréquentes, elles sont moins risquées."
    phrase: "Petit et souvent."
  - affirmation: "`apt-get update` met à jour les logiciels installés."
    reponse: faux
    explication: "Attendre des années rend le saut douloureux."
    phrase: "`apt-get update` ne met aucun logiciel à jour : il rafraîchit la liste."
---

## Définition

Une **mise à jour** amène une dépendance à une version plus récente. Petites et fréquentes, elles sont moins risquées.

## Analogie

La vidange régulière plutôt que la panne.

## En pratique

```bash
npm outdated
npm update
```

## Pièges courants

- `apt-get update` ne met aucun logiciel à jour : il rafraîchit la liste.
- Attendre des années rend le saut douloureux.

## À retenir

- Petit et souvent.
- Tests à l'appui.
