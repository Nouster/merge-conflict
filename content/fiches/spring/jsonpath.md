---
mot: JSONPATH
titre: "JSONPath"
niveau: 2
voir_aussi: ["DATE", "MAP"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Dans $.nom, le $ désigne la racine du document JSON."
    reponse: vrai
    explication: "Le point suivant descend dans le champ nom."
    phrase: "$ est la racine, les points descendent dans les champs."
  - affirmation: "Le $ désigne le champ le plus profond du JSON."
    reponse: faux
    explication: "C'est la racine du document, pas un champ."
    phrase: "Le $ désigne la racine du document, pas un champ."
---

## Définition

Langage d'expression qui **cible une valeur** dans un document JSON, à partir de la racine `$`.

## Analogie

Comme une adresse détaillée : étage, couloir, porte, pour trouver un appartement.

## En Java

```java
mockMvc.perform(get("/produits/42"))
    .andExpect(jsonPath("$.nom").value("stylo")); // cible le champ nom
```

## Pièges courants

- Le $ désigne la racine du document, pas un champ.
- Une faute de chemin ne fait pas échouer la syntaxe, seulement le test.

## À retenir

- $ est la racine, les points descendent dans les champs.
- Utilisé dans les tests MockMvc.
