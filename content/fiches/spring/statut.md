---
mot: STATUT
titre: Statut HTTP
niveau: 1
voir_aussi: [REST, REQUETE, CORPS]
docs:
  - titre: MDN – Codes de réponse HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Status
defis:
  - affirmation: "Un statut 404 veut dire que le serveur est en panne."
    reponse: faux
    explication: "Il veut dire que la ressource est introuvable."
    phrase: "Confondre 404 (introuvable) et 500 (erreur du serveur)."
  - affirmation: "Un statut 201 signale une création réussie."
    reponse: vrai
    explication: "Succès, avec une nouvelle ressource."
    phrase: "2xx succès, 4xx faute du client, 5xx faute du serveur."
---

## Définition

Le **statut** est le **nombre à trois chiffres** qui résume la réponse HTTP : `200` réussi, `404` introuvable, `500` erreur serveur.

## Analogie

Un feu : vert, orange, rouge, avant même de lire le détail.

## En Java

```java
@PostMapping("/chats")
ResponseEntity<Void> cree() {
    return ResponseEntity.status(201).build();   // 201 : créé
}
```

## Pièges courants

- Confondre 404 (introuvable) et 500 (erreur du serveur).
- Renvoyer 200 pour une erreur : le client ne la voit pas.

## À retenir

- 2xx succès, 4xx faute du client, 5xx faute du serveur.
- Un bon statut aide le client.
