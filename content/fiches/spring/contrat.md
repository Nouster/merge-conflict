---
mot: CONTRAT
titre: Contrat d'API
niveau: 2
voir_aussi: [ENDPOINT, DTO, JSON]
docs:
  - titre: OpenAPI Initiative – What is OpenAPI
    url: https://learn.openapis.org/
defis:
  - affirmation: "Le contrat d'une API est écrit après que le client est terminé."
    reponse: faux
    explication: "On le fixe avant, pour que client et serveur avancent en parallèle."
    phrase: "Changer un format sans prévenir : les clients cassent."
  - affirmation: "Un fichier OpenAPI décrit routes, formats et statuts d'une API."
    reponse: vrai
    explication: "C'est la forme usuelle du contrat."
    phrase: "Fixé avant le code, partagé par tous."
---

## Définition

Le **contrat d'API** est l'**accord écrit entre serveur et client** : routes, formats d'échange, statuts renvoyés. On le rédige souvent en OpenAPI, avant le code.

## Analogie

Un cahier des charges signé avant les travaux : chacun sait ce qu'il doit livrer.

## En pratique

```yaml
paths:
  /chats/{id}:
    get:
      responses:
        "200": { description: le chat }
        "404": { description: inconnu }
```

## Pièges courants

- Changer un format sans prévenir : les clients cassent.
- Ne le décrire nulle part : on découvre l'API en lisant le code.

## À retenir

- Fixé avant le code, partagé par tous.
- Un changement de contrat se versionne.
