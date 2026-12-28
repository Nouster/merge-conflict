---
mot: API
titre: "API"
niveau: 1
voir_aussi: ["ROUTE", "USER"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une API décrit les appels possibles sur un service."
    reponse: vrai
    explication: "Elle définit les opérations exposées."
    phrase: "Contrat d'appel"
  - affirmation: "Une API montre l'intérieur du code du service."
    reponse: faux
    explication: "Elle cache l'implémentation."
    phrase: "Exposer le code interne du service : l'API ne montre que ce qui est utile au client."
---

## Définition

Une **API** expose des opérations que d'autres programmes peuvent appeler, souvent via HTTP et JSON.

## Analogie

Comme le menu d'un restaurant : on commande sans savoir comment la cuisine travaille.

## En pratique

```http
GET /api/clients/1 HTTP/1.1
Accept: application/json
```

## Pièges courants

- Confondre l'API et la base de données : l'API est la porte d'entrée, pas le stockage.
- Exposer le code interne du service : l'API ne montre que ce qui est utile au client.

## À retenir

- Contrat d'appel
- REST en est un style
