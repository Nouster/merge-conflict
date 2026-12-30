---
mot: SAVE
titre: "Sauvegarde (save)"
niveau: 1
voir_aussi: ["CREATE", "UPDATE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "save renvoie l'entité enregistrée."
    reponse: vrai
    explication: "Spring Data renvoie l'objet persisté."
    phrase: "Insère ou met à jour"
  - affirmation: "save ne peut jamais mettre à jour une entité."
    reponse: faux
    explication: "Elle est mise à jour si son identifiant existe."
    phrase: "Croire que `save` ne fait que créer : il met aussi à jour."
---

## Définition

**save** enregistre une entité : elle est insérée si elle est nouvelle, mise à jour sinon.

## Analogie

Comme enregistrer un document : nouveau fichier ou modification d'un existant.

## En Java

```java
public class ClientService {
    public Client enregistrer(ClientRepository repo, Client c) {
        return repo.save(c); // insère ou met à jour
    }
}
```

## Pièges courants

- Croire que `save` ne fait que créer : il met aussi à jour.
- Ignorer l'objet renvoyé : c'est lui qu'il faut continuer à utiliser.

## À retenir

- Insère ou met à jour
- Renvoie l'entité enregistrée
