---
mot: DELETE
titre: "DELETE (HTTP)"
niveau: 2
voir_aussi: ["CIRCULAR", "HAMCREST"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Un DELETE répété laisse la ressource supprimée."
    reponse: vrai
    explication: "La ressource reste absente : l'effet est idempotent."
    phrase: "DELETE supprime, PUT remplace, PATCH modifie en partie"
  - affirmation: "DELETE sert à modifier une ressource existante."
    reponse: faux
    explication: "Ce sont PATCH ou PUT qui modifient une ressource."
    phrase: "S'en servir pour retirer un seul champ : `DELETE` supprime la ressource, `PATCH` la modifie."
---

## Définition

Verbe HTTP qui demande la **suppression** d'une ressource identifiée par son URL. Répété, il doit laisser le même état final.

## Analogie

Demander au guichet de retirer un dossier du classeur.

## En Java

```java
@DeleteMapping("/clients/{id}") // supprime le client
public void supprimer(@PathVariable long id) {
}
```

## Pièges courants

- Attendre un corps dans la réponse : elle est souvent vide, avec un code 204.
- S'en servir pour retirer un seul champ : `DELETE` supprime la ressource, `PATCH` la modifie.

## À retenir

- DELETE supprime, PUT remplace, PATCH modifie en partie
- Une suppression répétée ne change pas le résultat
