---
mot: MAPPER
titre: "ObjectMapper (Jackson)"
niveau: 3
voir_aussi: ["CONVERT", "STRING"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "ObjectMapper.writeValueAsString transforme un objet en texte JSON."
    reponse: vrai
    explication: "C'est la sérialisation Jackson."
    phrase: "Objet <-> JSON"
  - affirmation: "ObjectMapper ne sait pas lire le JSON."
    reponse: faux
    explication: "Il sait lire et écrire du JSON."
    phrase: "Oublier le constructeur vide : la lecture du JSON peut échouer."
---

## Définition

Objet Jackson qui **convertit un objet Java en JSON**, et l'inverse.

## Analogie

Comme un traducteur qui passe d'une langue à l'autre sans changer le sens.

## En Java

```java
void demo(ObjectMapper om, User u) throws Exception {
    String json = om.writeValueAsString(u); // objet vers JSON
}
```

## Pièges courants

- En créer un nouveau à chaque appel : Spring en fournit un déjà configuré.
- Oublier le constructeur vide : la lecture du JSON peut échouer.

## À retenir

- Objet <-> JSON
- Déjà fourni par Spring Boot
