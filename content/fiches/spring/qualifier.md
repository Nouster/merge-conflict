---
mot: QUALIFIER
titre: Qualifier
niveau: 2
voir_aussi: [PRIMARY, AUTOWIRED, INJECTION]
docs:
  - titre: Spring Framework – Fine-tuning with @Qualifier
    url: https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-qualifiers.html
defis:
  - affirmation: "`@Qualifier` sert à déclarer un nouveau bean."
    reponse: faux
    explication: "Il sert à choisir un bean existant parmi plusieurs candidats."
    phrase: "Oublier le qualifier avec deux implémentations : `NoUniqueBeanDefinitionException` au démarrage."
  - affirmation: "Avec deux beans du même type, `@Qualifier(\"nom\")` désigne celui à injecter."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Il tranche entre candidats du même type."
---

## Définition

`@Qualifier` **désigne par son nom le bean voulu** quand plusieurs candidats ont le bon type. Sans lui (ni `@Primary`), Spring ne sait pas choisir et refuse de démarrer.

## Analogie

Deux Marie dans la même classe : on précise « Marie Dupont » pour que le professeur sache laquelle répond.

## En Java

```java
@Service
class Facturation {
    Facturation(@Qualifier("mailSmtp") Envoi envoi) { }   // pas l'autre implémentation
}
```

## Pièges courants

- Oublier le qualifier avec deux implémentations : `NoUniqueBeanDefinitionException` au démarrage.
- Se tromper de nom : le bean cherché n'existe pas et le démarrage échoue.

## À retenir

- Il tranche entre candidats du même type.
- Le nom du bean est celui de `@Component` ou de la méthode `@Bean`.
