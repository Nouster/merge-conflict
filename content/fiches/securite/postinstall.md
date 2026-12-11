---
mot: POSTINSTALL
titre: Script postinstall
niveau: 3
voir_aussi: [TYPOSQUAT, MAINTENEUR, BACKDOOR]
docs:
  - titre: npm – Scripts
    url: https://docs.npmjs.com/cli/v10/using-npm/scripts
defis:
  - affirmation: "Installer un paquet sans l'importer est sans danger."
    reponse: faux
    explication: "Son script d'installation s'exécute déjà."
    phrase: "Le script d'installation s'exécute avant même l'import."
  - affirmation: "`--ignore-scripts` empêche les scripts d'installation de s'exécuter."
    reponse: vrai
    explication: "Au prix de certains paquets natifs."
    phrase: "`--ignore-scripts` empêche les scripts d'installation."
---

## Définition

Un script **postinstall** s'exécute **automatiquement** après l'installation d'un paquet npm, avec les droits de l'utilisateur. C'est la porte d'entrée de la plupart des paquets malveillants : ils volent des jetons ou installent un accès **avant même** que le code soit importé.

## Analogie

Un meuble livré qui se monte tout seul, en ouvrant au passage la fenêtre du salon.

## En pratique

```bash
npm config set ignore-scripts true   # aucun script d'installation par défaut
npm install
npm rebuild sharp                    # lancer à la main le seul paquet qui en a besoin
```

## Pièges courants

- Croire qu'un paquet installé mais jamais importé est inoffensif.
- Lancer `npm install` sur un poste qui détient des jetons de production.

## À retenir

- Le script d'installation s'exécute avant même l'import.
- `--ignore-scripts` empêche les scripts d'installation.
