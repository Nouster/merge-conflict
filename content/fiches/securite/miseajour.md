---
mot: MISEAJOUR
titre: Mise à jour de sécurité
niveau: 1
voir_aussi: [ZERODAY, EXPLOIT, FAILLE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Les attaques visent surtout des failles encore inconnues."
    reponse: faux
    explication: "Surtout des failles déjà corrigées mais pas installées."
    phrase: "La plupart des attaques visent des failles déjà corrigées."
  - affirmation: "Activer les mises à jour automatiques protège sans effort."
    reponse: vrai
    explication: "On ne dépend plus de sa mémoire."
    phrase: "Les mises à jour automatiques protègent sans effort."
---

## Définition

Une **mise à jour** de sécurité installe la version qui **corrige** des failles connues. La plupart des attaques réussies visent des failles **déjà corrigées** par l'éditeur, sur des machines qui n'ont pas été mises à jour. Les activer en automatique est le geste le plus rentable.

## Analogie

Faire réparer une serrure signalée défectueuse au lieu d'attendre le cambriolage.

## En pratique

```bash
sudo apt update && sudo apt upgrade -y     # installer les correctifs disponibles
sudo dpkg-reconfigure unattended-upgrades  # activer les mises à jour automatiques
```

## Pièges courants

- Repousser indéfiniment le redémarrage qui applique la mise à jour.
- Oublier les appareils discrets : box, caméra, imprimante.

## À retenir

- La plupart des attaques visent des failles déjà corrigées.
- Les mises à jour automatiques protègent sans effort.
