---
mot: COLUMN
titre: "@Column"
niveau: 2
voir_aussi: ["LOB", "CONFLICT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@Column peut fixer la longueur d'un champ."
    reponse: vrai
    explication: "L'attribut length le règle."
    phrase: "Personnalise le champ"
  - affirmation: "@Column ignore le champ en base."
    reponse: faux
    explication: "C'est plutôt @Transient qui l'ignore."
    phrase: "@Column est obligatoire sur chaque champ."
---

## Définition

**@Column** précise comment un champ est stocké : nom de colonne, taille, nullabilité et unicité.

## Analogie

Comme l'étiquette et le format d'une case dans un tableur.

## En Java

```java
@Entity
public class Client {
    @Column(name = "nom_client", length = 50) // nom et taille en base
    private String nom;
}
```

## Pièges courants

- @Column est obligatoire sur chaque champ.
- @Column empêche tout changement de nom en base.

## À retenir

- Personnalise le champ
- Sans lui, valeurs par défaut
