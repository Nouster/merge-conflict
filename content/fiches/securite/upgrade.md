---
mot: UPGRADE
titre: "Montée de version"
niveau: 1
voir_aussi: [UPDATE, PATCH, FLAW]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Un logiciel qui fonctionne reste sûr sans limite."
    reponse: faux
    explication: "Des failles sont découvertes après la fin du support."
    phrase: "Une version en fin de vie ne reçoit plus de correctifs."
  - affirmation: "Une sauvegarde permet de revenir en arrière après une migration ratée."
    reponse: vrai
    explication: "C'est le filet de sécurité."
    phrase: "On sauvegarde avant une montée de version."
---

## Définition

**Upgrade** désigne le **passage à une version supérieure** d'un logiciel. C'est souvent nécessaire quand l'ancienne ne reçoit plus de correctifs.

## Analogie

Changer une vieille serrure dont on ne fabrique plus les pièces.

## En pratique

```bash
# Vérifier la version installée avant de la faire évoluer
openssl version
```

## Pièges courants

- Garder un système en fin de vie parce qu'il « marche encore ».
- Migrer sans sauvegarde.

## À retenir

- Une version en fin de vie ne reçoit plus de correctifs.
- On sauvegarde avant une montée de version.
