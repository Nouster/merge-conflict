---
mot: LAZYINIT
titre: LazyInitializationException
niveau: 3
voir_aussi: []
docs:
- titre: Documentation LazyInitializationException
  url: https://docs.jboss.org/hibernate/orm/6.6/userguide/html_single/Hibernate_User_Guide.html
defis:
- affirmation: Un JOIN FETCH charge l'association dans la même requête.
  reponse: vrai
  explication: Une association paresseuse se lit tant que la session est ouverte.
  phrase: Une association paresseuse se lit tant que la session est ouverte.
- affirmation: Mettre toutes les associations en EAGER est la bonne correction.
  reponse: faux
  explication: Charger ce qu'il faut avec un JOIN FETCH ou un EntityGraph.
  phrase: 'Passer toutes les associations en EAGER : charger ce qu''il faut avec un JOIN FETCH ou un EntityGraph.'
---

## Définition

Cette exception survient quand **on lit une association paresseuse après la fermeture de la session** Hibernate. L'objet n'était qu'un proxy qui ne peut plus interroger la base.

## Analogie

Un bon de retrait présenté après la fermeture du magasin, l'article est resté en réserve.

## En Java

```java
@Transactional(readOnly = true)
public int nombreDeLignes(Long id) {
    Order order = repo.findById(id).orElseThrow();
    return order.getLines().size(); // chargé tant que la session est ouverte
}
```

## Pièges courants

- Passer toutes les associations en EAGER : charger ce qu'il faut avec un JOIN FETCH ou un EntityGraph.
- Compter sur open-in-view pour tout : charger les données dans le service et renvoyer un DTO.

## À retenir

- Une association paresseuse se lit tant que la session est ouverte.
- Un DTO évite d'exposer des proxys hors du service.
