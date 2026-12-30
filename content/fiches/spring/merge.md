---
mot: MERGE
titre: "merge (JPA)"
niveau: 2
voir_aussi: ["ORPHAN", "LOB"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "merge renvoie une entité gérée."
    reponse: vrai
    explication: "C'est la copie qui est suivie par le contexte."
    phrase: "Renvoie la copie gérée"
  - affirmation: "merge ne fait jamais de requête SQL."
    reponse: faux
    explication: "Il peut déclencher un SELECT pour charger l'entité."
    phrase: "Continuer avec l'objet passé en paramètre : c'est l'objet renvoyé qui est géré."
---

## Définition

**merge** recopie l'état d'un objet détaché dans une entité gérée, et renvoie cette copie.

## Analogie

Comme reporter les corrections d'un brouillon sur la version officielle du document.

## En Java

```java
public class ClientService {
    public Client sauver(EntityManager em, Client detache) {
        return em.merge(detache); // renvoie la copie gérée
    }
}
```

## Pièges courants

- Continuer avec l'objet passé en paramètre : c'est l'objet renvoyé qui est géré.
- Croire qu'il insère toujours : il met à jour la ligne si elle existe.

## À retenir

- Renvoie la copie gérée
- Pour un objet détaché
