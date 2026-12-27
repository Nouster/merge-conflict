---
mot: LOB
titre: "@Lob"
niveau: 2
voir_aussi: ["COLUMN", "UPLOAD"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@Lob sert aux gros contenus comme les images."
    reponse: vrai
    explication: "Il marque les champs de grande taille."
    phrase: "Gros contenu"
  - affirmation: "@Lob ne peut pas servir pour un long texte."
    reponse: faux
    explication: "Un long texte est un cas typique de LOB."
    phrase: "@Lob limite la taille à 255 caractères."
---

## Définition

**@Lob** indique qu'un champ contient un gros objet, comme une image ou un long texte, stocké dans une colonne dédiée.

## Analogie

Comme ranger un carton volumineux dans un garde-meuble plutôt que dans un tiroir.

## En Java

```java
@Entity
public class Produit {
    @Lob // contenu trop grand pour VARCHAR
    private String description;
}
```

## Pièges courants

- @Lob limite la taille à 255 caractères.
- @Lob ne concerne que les nombres.

## À retenir

- Gros contenu
- Distinct de VARCHAR
