---
mot: SCAN
titre: "Scan"
niveau: 1
voir_aussi: [ANTIVIRUS, PORT, PENTEST]
docs:
  - titre: Cybermalveillance – Virus informatique
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/virus-informatique
defis:
  - affirmation: "Un antivirus qui ne trouve rien prouve que la machine est saine."
    reponse: faux
    explication: "Une menace nouvelle peut passer inaperçue."
    phrase: "Un scan détecte des menaces ou des faiblesses connues."
  - affirmation: "Scanner le réseau d'autrui sans accord est interdit."
    reponse: vrai
    explication: "Il faut une autorisation explicite."
    phrase: "On ne scanne que les systèmes qu'on a le droit de tester."
---

## Définition

Un **scan** est une **analyse automatique** : un antivirus examine des fichiers, un outil réseau cherche les ports ouverts ou les failles.

## Analogie

Le portique d'aéroport qui inspecte chaque bagage.

## En pratique

```bash
# Analyser un dossier avec ClamAV
clamscan -r ~/Downloads
```

## Pièges courants

- Croire qu'un résultat sans alerte garantit l'absence de menace.
- Scanner un réseau sans autorisation : c'est illégal.

## À retenir

- Un scan détecte des menaces ou des faiblesses connues.
- On ne scanne que les systèmes qu'on a le droit de tester.
