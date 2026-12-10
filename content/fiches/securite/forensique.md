---
mot: FORENSIQUE
titre: Analyse forensique
niveau: 3
voir_aussi: [PREUVE, SCELLER, TEMOIN]
docs:
  - titre: ANSSI – Recommandations pour la réponse à incident
    url: https://cyber.gouv.fr/publications
defis:
  - affirmation: "On analyse directement le disque de la machine attaquée."
    reponse: faux
    explication: "On travaille sur une copie."
    phrase: "On travaille sur une copie, jamais sur l'original."
  - affirmation: "La mémoire vive contient des indices perdus à l'extinction."
    reponse: vrai
    explication: "On la capture d'abord."
    phrase: "La mémoire vive se capture avant d'éteindre."
---

## Définition

L'**analyse forensique** est l'**enquête technique** après une attaque : collecter et analyser les traces (disques, mémoire, journaux) pour comprendre ce qui s'est passé. On travaille sur une **copie scellée**, on capture la mémoire **avant** d'éteindre, et on note chaque manipulation.

## Analogie

La police scientifique sur une scène de crime : on photographie et on prélève avant de toucher.

## En pratique

```bash
# Copie bit à bit d'un disque, puis empreinte de la copie
dd if=/dev/sdb of=/mnt/preuves/disque.img bs=4M status=progress
sha256sum /mnt/preuves/disque.img > /mnt/preuves/disque.img.sha256
```

## Pièges courants

- Éteindre la machine tout de suite et perdre la mémoire vive.
- Analyser l'original au lieu d'une copie.

## À retenir

- On travaille sur une copie, jamais sur l'original.
- La mémoire vive se capture avant d'éteindre.
