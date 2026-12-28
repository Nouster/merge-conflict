---
mot: STATUS
titre: "Status"
niveau: 1
voir_aussi: ["LOG", "PAYLOAD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un code HTTP 5xx désigne une erreur côté serveur."
    reponse: vrai
    explication: "La classe 5xx regroupe les erreurs serveur."
    phrase: "2xx pour un succès"
  - affirmation: "Un code HTTP 4xx désigne toujours une panne du serveur."
    reponse: faux
    explication: "Les codes 4xx désignent une erreur de la requête côté client."
    phrase: "Confondre 4xx et 5xx : l'erreur vient de la requête, ou du serveur."
---

## Définition

Code de la réponse HTTP qui résume le **résultat** de la requête : 2xx réussi, 4xx erreur client, 5xx erreur serveur.

## Analogie

Comme le numéro d'un guichet qui indique si le dossier est accepté ou refusé.

## En pratique

```text
HTTP/1.1 404 Not Found
# le code 404 indique une ressource absente
```

## Pièges courants

- Lire 200 sans regarder le corps : certaines API y cachent une erreur.
- Confondre 4xx et 5xx : l'erreur vient de la requête, ou du serveur.

## À retenir

- 2xx pour un succès
- 4xx pour une erreur côté client
