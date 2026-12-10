---
mot: RANSOMWARE
titre: Rançongiciel
niveau: 1
voir_aussi: [MALWARE, CHIFFRER, MISEAJOUR]
docs:
  - titre: Cybermalveillance.gouv.fr – Rançongiciels
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/rancongiciels-ransomwares
defis:
  - affirmation: "Payer la rançon garantit de récupérer les fichiers."
    reponse: faux
    explication: "Aucune garantie, et on finance l'attaque."
    phrase: "Payer ne garantit rien et finance l'attaque."
  - affirmation: "Une sauvegarde hors ligne permet de repartir sans payer."
    reponse: vrai
    explication: "Le rançongiciel ne peut pas l'atteindre."
    phrase: "Une sauvegarde hors ligne permet de repartir sans payer."
---

## Définition

Un **rançongiciel** (ransomware) **chiffre** les fichiers d'une victime puis exige une **rançon** pour les rendre. Beaucoup volent aussi les données avant, et menacent de les publier. La meilleure parade est une **sauvegarde hors ligne**, testée régulièrement.

## Analogie

Un voleur qui met tes affaires dans un coffre et te vend la combinaison.

## En pratique

```bash
# Sauvegarde vers un disque qu'on débranche ensuite
rsync -a --delete ~/Documents/ /media/sauvegarde/Documents/
umount /media/sauvegarde
```

## Pièges courants

- Garder sa seule sauvegarde sur un disque toujours branché : elle est chiffrée aussi.
- Payer en pensant tout récupérer.

## À retenir

- Payer ne garantit rien et finance l'attaque.
- Une sauvegarde hors ligne permet de repartir sans payer.
