---
mot: BODY
titre: "Corps de requête"
niveau: 2
voir_aussi: ["FORM", "RUN"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le corps d'un POST est souvent du JSON, indiqué par Content-Type."
    reponse: vrai
    explication: "L'en-tête Content-Type précise le format des données."
    phrase: "@RequestBody lit le corps en objet Java."
  - affirmation: "Les en-têtes HTTP font partie du corps de la requête."
    reponse: faux
    explication: "Le corps est séparé des en-têtes."
    phrase: "Les en-têtes ne font pas partie du corps."
---

## Définition

Partie d'un message HTTP qui porte les **données** envoyées, après les **en-têtes**.

## Analogie

Comme le contenu d'une enveloppe, après l'adresse écrite dessus.

## En Java

```java
@PostMapping("/produits")
public void creer(@RequestBody Produit corps) {
    // corps désérialisé depuis le JSON reçu
}
```

## Pièges courants

- Les en-têtes ne font pas partie du corps.
- Un GET peut techniquement porter un corps, mais ce n'est pas l'usage.

## À retenir

- @RequestBody lit le corps en objet Java.
- Le format est indiqué par Content-Type.
