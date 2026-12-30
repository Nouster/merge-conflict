---
mot: POST
titre: "POST"
niveau: 1
voir_aussi: ["PUT", "VERB"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un POST envoyé deux fois peut créer deux ressources."
    reponse: vrai
    explication: "POST n'est pas idempotent."
    phrase: "POST crée souvent"
  - affirmation: "Un POST est toujours sans effet sur le serveur."
    reponse: faux
    explication: "POST sert justement à envoyer des données et créer."
    phrase: "Croire qu'il ne fait que lire : `POST` crée en général une ressource."
---

## Définition

Verbe HTTP qui **envoie** des données au serveur, souvent pour créer une ressource.

## Analogie

Comme déposer un formulaire complété au guichet pour qu'il soit enregistré.

## En pratique

```bash
curl -X POST http://localhost:8080/chats -d '{"nom":"Tom"}' # crée une ressource
```

## Pièges courants

- Croire qu'il ne fait que lire : `POST` crée en général une ressource.
- Le renvoyer après un échec : il n'est pas idempotent, la création peut se faire deux fois.

## À retenir

- POST crée souvent
- Il n'est pas idempotent
