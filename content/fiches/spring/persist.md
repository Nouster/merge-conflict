---
mot: PERSIST
titre: "Persistance"
niveau: 1
voir_aussi: ["DATA", "PROD"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "La méthode save d'un JpaRepository écrit l'entité en base."
    reponse: vrai
    explication: "Elle insère ou met à jour l'entité enregistrée."
    phrase: "Persister = survivre à l'arrêt"
  - affirmation: "Une variable locale Java est persistante après l'arrêt du programme."
    reponse: faux
    explication: "Elle disparaît avec l'exécution, sans stockage externe."
    phrase: "Croire qu'une variable suffit : elle disparaît à l'arrêt du programme."
---

## Définition

Enregistrer des données de façon **durable**, pour qu'elles survivent à l'arrêt du programme.

## Analogie

Comme sauvegarder un document sur le disque plutôt que de le garder à l'écran.

## En Java

```java
chatRepository.save(chat); // écrit l'entité dans la base
```

## Pièges courants

- Croire qu'une variable suffit : elle disparaît à l'arrêt du programme.
- Oublier `save` sur un nouvel objet : rien n'arrive en base.

## À retenir

- Persister = survivre à l'arrêt
- save() écrit en base
