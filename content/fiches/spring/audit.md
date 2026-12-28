---
mot: AUDIT
titre: "Auditing"
niveau: 3
voir_aussi: ["PAGEABLE", "DERIVED"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Avec l'auditing activé, @CreatedDate est rempli à la création."
    reponse: vrai
    explication: "Spring Data renseigne le champ automatiquement."
    phrase: "Champs remplis automatiquement"
  - affirmation: "Les champs d'audit doivent être remplis à la main."
    reponse: faux
    explication: "Spring Data les remplit automatiquement."
    phrase: "Écrire la date à la main à chaque sauvegarde : Spring Data la remplit."
---

## Définition

**Enregistrement automatique** de qui a créé ou modifié une entité, et quand.

## Analogie

Comme le registre d'un immeuble qui note chaque entrée et sa date.

## En Java

```java
@CreatedDate
private Instant creeLe;
@CreatedBy
private String creePar;
```

## Pièges courants

- Écrire la date à la main à chaque sauvegarde : Spring Data la remplit.
- Oublier `@EnableJpaAuditing` : les champs restent vides.

## À retenir

- Champs remplis automatiquement
- Activer l'auditing sur la configuration
