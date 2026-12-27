---
mot: CLI
titre: "CLI"
niveau: 1
voir_aussi: [CONSOLE, SCRIPT, EXIT]
docs:
  - titre: "Jest – Options en ligne de commande"
    url: https://jestjs.io/docs/cli
defis:
  - affirmation: "Un code de sortie `0` signifie un succès."
    reponse: vrai
    explication: "Toute autre valeur signale un échec."
    phrase: "Un code de sortie `0` signifie un succès."
  - affirmation: "La CI ignore le code de sortie des tests."
    reponse: faux
    explication: "Elle s'en sert pour passer au rouge."
    phrase: "Ignorer le code de sortie : c'est lui qui dit à la CI si tout a réussi."
---

## Définition

Une CLI (Command Line Interface) est une **interface pilotée par des commandes tapées**. Les outils de test en ont une, ce qui permet à la CI de les lancer sans personne devant l'écran.

## Analogie

Commander au comptoir avec une phrase précise plutôt qu'en pointant des images.

## En pratique

```bash
npx jest                  # lance tous les tests
npx jest panier           # seulement les fichiers dont le chemin contient « panier »
npx jest --watch          # relance à chaque modification
npx playwright test --ui  # ouvre le mode interactif
```

## Pièges courants

- Croire que la ligne de commande est réservée aux experts.
- Ignorer le code de sortie : c'est lui qui dit à la CI si tout a réussi.

## À retenir

- Une commande, des options.
- Un code de sortie `0` signifie un succès.
