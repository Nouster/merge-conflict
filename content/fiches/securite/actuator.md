---
mot: ACTUATOR
titre: Spring Boot Actuator
niveau: 3
voir_aussi: [DURCISSEMENT, DEBOGAGE, SURFACE]
docs:
  - titre: Spring Boot – Actuator Endpoints
    url: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html
defis:
  - affirmation: "Les adresses Actuator ne contiennent rien de sensible."
    reponse: faux
    explication: "`/heapdump` peut contenir des secrets."
    phrase: "`/heapdump` et `/env` peuvent contenir des secrets."
  - affirmation: "On n'expose en général que `/actuator/health`."
    reponse: vrai
    explication: "Le reste reste interne."
    phrase: "On n'expose en général que `health`."
---

## Définition

**Actuator** ajoute à une appli Spring Boot des adresses de **supervision** : santé, métriques, configuration, copie de la mémoire. Certaines sont **très sensibles** : `/env` montre la configuration, `/heapdump` peut contenir des **mots de passe**. On n'expose publiquement que `health`, le reste derrière une authentification ou un port interne.

## Analogie

Le tableau de bord d'une centrale : utile aux techniciens, à ne pas afficher dans la rue.

## En pratique

```yaml
# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health
  server:
    port: 9090   # port interne, non publié
```

## Pièges courants

- Mettre `include: "*"` en production.
- Exposer `/actuator` sur le même port public que l'appli.

## À retenir

- `/heapdump` et `/env` peuvent contenir des secrets.
- On n'expose en général que `health`.
