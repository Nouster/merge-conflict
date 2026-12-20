---
mot: AUTOWIRED
titre: "@Autowired"
niveau: 1
voir_aussi: [INJECTION, BEAN, COMPONENT]
docs:
  - titre: Spring Framework – @Autowired
    url: https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired.html
defis:
  - affirmation: "`@Autowired` crée un nouvel objet à chaque utilisation."
    reponse: faux
    explication: "Il demande un bean existant au conteneur."
    phrase: "Oublier que la classe doit elle-même être un bean : sinon rien n'est injecté."
  - affirmation: "Avec un seul constructeur, `@Autowired` est facultatif depuis Spring 4.3."
    reponse: vrai
    explication: "Le conteneur l'utilise tout seul."
    phrase: "Constructeur unique : annotation facultative."
---

## Définition

`@Autowired` demande au conteneur de **fournir l'objet dont la classe a besoin**, sans que celle-ci écrive `new`. Le conteneur cherche un bean du bon type.

## Analogie

Le serveur qui t'apporte le sel sans que tu ailles le chercher en cuisine.

## En Java

```java
@Service
class Facture {
    @Autowired
    private Horloge horloge;   // rempli par le conteneur
}
```

## Pièges courants

- Oublier que la classe doit elle-même être un bean : sinon rien n'est injecté.
- Chercher du `new Horloge()` à côté : le champ reste alors écrasé ou inutile.

## À retenir

- Elle demande un bean au conteneur.
- Constructeur unique : annotation facultative.
