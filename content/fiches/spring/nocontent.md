---
mot: NOCONTENT
titre: "204 No Content"
niveau: 2
voir_aussi: ["ETAG", "RETRY"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le statut 204 signifie que la requête a réussi sans corps."
    reponse: vrai
    explication: "C'est la définition même du code 204."
    phrase: "204 = succès sans contenu."
  - affirmation: "Le statut 204 indique une erreur d'authentification."
    reponse: faux
    explication: "Ce serait 401 ; 204 signale un succès."
    phrase: "204 ne doit pas avoir de corps, même vide en apparence."
---

## Définition

Statut HTTP qui indique que la requête a **réussi** mais que la réponse **n'a pas de corps**. Typique après une suppression.

## Analogie

Comme un « c'est fait » sans rien à rendre au guichet.

## En Java

```java
@DeleteMapping("/produits/{id}")
public ResponseEntity<Void> supprimer(@PathVariable long id) {
    return ResponseEntity.status(HttpStatus.NO_CONTENT).build(); // statut 204
}
```

## Pièges courants

- 204 ne doit pas avoir de corps, même vide en apparence.
- 204 n'est pas une erreur : il signifie succès.

## À retenir

- 204 = succès sans contenu.
- Idéal après un DELETE ou un PUT sans retour.
