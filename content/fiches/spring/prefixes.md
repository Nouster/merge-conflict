---
mot: PREFIXES
titre: "Préfixe de configuration"
niveau: 3
voir_aussi: ["CRON", "REDIS"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "@ConfigurationProperties(\"app.mail\") lie les clés app.mail.* à la classe."
    reponse: vrai
    explication: "Le préfixe regroupe les propriétés d'un même bloc."
    phrase: "app.mail regroupe toutes les clés app.mail.*"
  - affirmation: "Le préfixe est une valeur stockée dans la base."
    reponse: faux
    explication: "C'est une partie du nom des clés de configuration."
    phrase: "Les confondre avec les valeurs : ils commencent la clé, comme `spring.datasource`."
---

## Définition

Début commun des clés d'un bloc, défini par **@ConfigurationProperties**.

## Analogie

Comme l'indicatif d'un numéro de téléphone qui identifie toute une zone.

## En pratique

```yaml
app:
  mail:
    host: smtp.exemple.com # clé app.mail.host
```

## Pièges courants

- Les confondre avec les valeurs : ils commencent la clé, comme `spring.datasource`.
- Les répéter dans chaque champ : l'annotation les donne une fois pour toute la classe.

## À retenir

- app.mail regroupe toutes les clés app.mail.*
- Le préfixe se déclare une fois sur la classe
