---
mot: BEANS
titre: "beans (XML)"
niveau: 3
voir_aussi: ["CLOUD", "SPI"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "La configuration XML reste possible dans Spring."
    reponse: vrai
    explication: "Spring accepte aussi les annotations et la configuration Java."
    phrase: "La configuration XML est encore possible"
  - affirmation: "Spring Boot impose une configuration XML obligatoire."
    reponse: faux
    explication: "Boot fonctionne sans XML, avec annotations et propriétés."
    phrase: "Croire le XML obligatoire : Boot préfère les annotations et les classes `@Configuration`."
---

## Définition

Élément racine d'une configuration XML Spring, qui **déclare les beans** du conteneur. Chaque `<bean>` décrit un composant géré par Spring.

## Analogie

Le catalogue d'un fournisseur qui liste chaque pièce disponible.

## En pratique

```xml
<beans xmlns="http://www.springframework.org/schema/beans">
  <bean id="client" class="com.exemple.Client"/> <!-- un bean géré -->
</beans>
```

## Pièges courants

- Croire le XML obligatoire : Boot préfère les annotations et les classes `@Configuration`.
- Croire qu'un bean déclaré en XML est à part : il s'injecte comme les autres.

## À retenir

- La configuration XML est encore possible
- Les annotations sont souvent préférées
