---
mot: PUT
titre: "PUT"
niveau: 1
voir_aussi: ["POST", "PATH"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Deux PUT identiques donnent le même résultat sur le serveur."
    reponse: vrai
    explication: "PUT est idempotent par définition."
    phrase: "PUT remplace"
  - affirmation: "PUT ne modifie qu'un champ, sans remplacer le reste."
    reponse: faux
    explication: "PUT remplace la ressource entière."
    phrase: "L'utiliser pour un seul champ : `PUT` remplace toute la ressource, `PATCH` en modifie une partie."
---

## Définition

Verbe HTTP qui **remplace** entièrement une ressource à une adresse donnée. Il est idempotent.

## Analogie

Comme remplacer un dossier entier par une nouvelle version complète.

## En pratique

```bash
curl -X PUT http://localhost:8080/chats/3 -d '{"nom":"Tom"}' # remplace la ressource
```

## Pièges courants

- L'utiliser pour un seul champ : `PUT` remplace toute la ressource, `PATCH` en modifie une partie.
- Oublier des champs dans le corps : ils peuvent être vidés.

## À retenir

- PUT remplace
- Il est idempotent
