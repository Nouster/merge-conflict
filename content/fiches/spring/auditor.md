---
mot: AUDITOR
titre: Auditor
niveau: 1
voir_aussi: []
docs:
- titre: docs.spring.io
  url: https://docs.spring.io/spring-data/jpa/reference/auditing.html
defis:
- affirmation: Fournit l'auteur.
  reponse: vrai
  explication: AuditorAware fournit à Spring Data l'auteur d'une modification..
  phrase: Fournit l'auteur.
- affirmation: 'Bonne idée : oublier @EnableJpaAuditing.'
  reponse: faux
  explication: Les champs restent vides.
  phrase: 'Oublier @EnableJpaAuditing : les champs restent vides.'
---

## Définition

`AuditorAware` fournit à Spring Data l'auteur d'une modification.

## Analogie

Le tampon qui porte le nom de la personne au guichet.

## En Java

```java
@Bean AuditorAware<String> auditor() { return () -> Optional.of("ana"); } // qui modifie
```

## Pièges courants

- Oublier @EnableJpaAuditing : les champs restent vides.
- Renvoyer null au lieu d'un Optional vide : l'audit échoue.

## À retenir

- Fournit l'auteur.
- Avec `@CreatedBy`.
