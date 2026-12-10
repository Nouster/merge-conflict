---
mot: HAR
titre: Fichier HAR
niveau: 3
voir_aussi: [DEVTOOLS, DIAGNOSTIC, CAPTURE]
docs:
  - titre: Chrome – Enregistrer un fichier HAR
    url: https://developer.chrome.com/docs/devtools/network/reference?hl=fr#save-as-har
defis:
  - affirmation: "Un fichier HAR ne contient aucune donnée sensible."
    reponse: faux
    explication: "Il peut contenir cookies et jetons."
    phrase: "Un HAR peut contenir cookies et jetons : on le nettoie avant de le partager."
  - affirmation: "Un HAR permet de rejouer l'enquête sur une autre machine."
    reponse: vrai
    explication: "Toutes les requêtes y sont."
    phrase: "Il permet d'analyser toutes les requêtes sur une autre machine."
---

## Définition

Un fichier **HAR** (HTTP Archive) est un **JSON** qui enregistre toutes les requêtes d'une page : adresses, en-têtes, corps, durées. On l'exporte depuis l'onglet Réseau pour qu'un collègue analyse le problème. Il peut contenir des **cookies** et des **jetons**.

## Analogie

La boîte noire d'un avion : tout l'échange enregistré, pour l'analyser après coup.

## En pratique

```json
{ "log": { "version": "1.2", "entries": [ { "request": { "method": "GET", "url": "https://exemple.fr/" }, "time": 142 } ] } }
```

## Pièges courants

- Envoyer un HAR à un support externe sans retirer les cookies et jetons.
- Exporter le HAR avant d'avoir reproduit le bug.

## À retenir

- Un HAR peut contenir cookies et jetons : on le nettoie avant de le partager.
- Il permet d'analyser toutes les requêtes sur une autre machine.
