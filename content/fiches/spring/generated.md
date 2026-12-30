---
mot: GENERATED
titre: "Valeur générée"
niveau: 1
voir_aussi: ["SEED", "KEY"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "@GeneratedValue demande à JPA de produire la valeur de l'identifiant."
    reponse: vrai
    explication: "La stratégie choisie décide qui la crée."
    phrase: "La base ou JPA remplit la valeur"
  - affirmation: "Une valeur générée ne peut jamais être relue."
    reponse: faux
    explication: "Elle se lit comme les autres champs après l'insertion."
    phrase: "La base ou JPA remplit la valeur"
---

## Définition

Une valeur **générée** est remplie automatiquement, souvent un identifiant, au moment de l'insertion.

## Analogie

Comme un numéro de ticket tiré automatiquement à l'arrivée.

## En Java

```java
@Entity
public class Client {
    @Id // identifiant attribué par la base
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
}
```

## Pièges courants

- Donner soi-même l'identifiant : la base ou Hibernate s'en charge.
- Le lire avant la sauvegarde : il est encore `null`.

## À retenir

- La base ou JPA remplit la valeur
- @GeneratedValue l'indique
