---
mot: INDEX
titre: "Index"
niveau: 2
voir_aussi: ["SORTING", "DELETE"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un index accélère les recherches sur la colonne indexée."
    reponse: vrai
    explication: "La base peut trouver les lignes sans tout parcourir."
    phrase: "Un index accélère les recherches ciblées"
  - affirmation: "Un index ne coûte rien à l'écriture."
    reponse: faux
    explication: "Chaque insertion doit aussi mettre à jour l'index."
    phrase: "En créer partout : chaque écriture doit aussi les mettre à jour."
---

## Définition

Structure qui accélère les recherches sur une ou plusieurs colonnes d'une table. Elle prend de la place et **ralentit les écritures**.

## Analogie

L'index à la fin d'un livre qui renvoie directement à la bonne page.

## En Java

```java
@Entity
@Table(indexes = @Index(columnList = "email")) // recherche rapide par email
public class Client {
}
```

## Pièges courants

- En créer partout : chaque écriture doit aussi les mettre à jour.
- Le confondre avec la clé primaire : un index ordinaire accepte les doublons.

## À retenir

- Un index accélère les recherches ciblées
- Une clé primaire est généralement déjà indexée
