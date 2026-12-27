---
mot: ADWARE
titre: "Logiciel publicitaire"
niveau: 1
voir_aussi: [SPYWARE, MALWARE, DOWNLOAD]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un adware est toujours inoffensif."
    reponse: faux
    explication: "Il peut suivre la navigation et ouvrir la voie à d'autres menaces."
    phrase: "Un adware impose de la publicité."
  - affirmation: "Les installateurs gratuits peuvent ajouter des logiciels publicitaires."
    reponse: vrai
    explication: "D'où l'intérêt de décocher les options."
    phrase: "On télécharge depuis la source officielle et on lit les options."
---

## Définition

Un **adware** est un logiciel qui **affiche de la publicité non désirée**, parfois en suivant votre navigation. Il arrive souvent avec un programme gratuit.

## Analogie

Un colporteur entré avec le livreur et qui ne veut plus partir.

## En pratique

```bash
# Examiner les paquets installés récemment (Debian)
grep " install " /var/log/dpkg.log
```

## Pièges courants

- Cliquer « suivant » sans lire les cases cochées à l'installation.
- Installer des extensions inconnues qui promettent des bons plans.

## À retenir

- Un adware impose de la publicité.
- On télécharge depuis la source officielle et on lit les options.
