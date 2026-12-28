---
mot: CONSUMES
titre: "consumes"
niveau: 3
voir_aussi: ["MEDIATYPE", "CONVERT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Une requête au mauvais Content-Type reçoit une réponse 415."
    reponse: vrai
    explication: "Le serveur refuse le format non accepté."
    phrase: "Filtre sur le Content-Type de la requête"
  - affirmation: "consumes filtre le format de la réponse renvoyée."
    reponse: faux
    explication: "C'est produces qui décrit la réponse."
    phrase: "Le confondre avec `produces` : `consumes` décrit le corps reçu, pas la réponse."
---

## Définition

Attribut d'un mapping qui n'accepte une requête que si son **Content-Type** correspond.

## Analogie

Comme une boîte aux lettres qui n'accepte que les enveloppes d'un certain format.

## En Java

```java
@PostMapping(path = "/commandes", consumes = MediaType.APPLICATION_JSON_VALUE)
public void creer(@RequestBody Commande c) { }
```

## Pièges courants

- Le confondre avec `produces` : `consumes` décrit le corps reçu, pas la réponse.
- Oublier `Content-Type` dans la requête : le serveur peut répondre 415.

## À retenir

- Filtre sur le Content-Type de la requête
- Sinon réponse 415
