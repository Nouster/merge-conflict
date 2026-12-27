---
mot: FORM
titre: "Formulaire web"
niveau: 2
voir_aussi: ["BODY", "JSONPATH"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Un champ sans attribut name n'est pas transmis au serveur."
    reponse: vrai
    explication: "Le navigateur n'envoie que les champs nommés."
    phrase: "POST pour créer, GET pour lire."
  - affirmation: "Un formulaire envoie toujours ses données dans l'URL."
    reponse: faux
    explication: "Un POST les place dans le corps de la requête."
    phrase: "Un champ sans attribut name n'est pas envoyé au serveur."
---

## Définition

Élément HTML qui regroupe des **champs de saisie** et les envoie au serveur, souvent en **POST**.

## Analogie

Comme un bulletin de commande papier que l'on remplit puis que l'on dépose au guichet.

## En pratique

```xml
<form action="/produits" method="post"> <!-- envoi vers le contrôleur -->
  <input name="nom" />
</form>
```

## Pièges courants

- Un champ sans attribut name n'est pas envoyé au serveur.
- Les données d'un formulaire GET apparaissent dans l'URL.

## À retenir

- POST pour créer, GET pour lire.
- Les champs se lient à un objet côté serveur.
