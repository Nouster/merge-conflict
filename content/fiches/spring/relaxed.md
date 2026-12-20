---
mot: RELAXED
titre: Relaxed binding
niveau: 3
voir_aussi: [BINDING, ENVIRONNEMENT, PROPERTIES]
docs:
  - titre: Spring Boot – Relaxed Binding
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html#features.external-config.typesafe-configuration-properties.relaxed-binding
defis:
  - affirmation: "`MAIL_HOST` et `mail.host` sont deux clés distinctes pour Spring."
    reponse: faux
    explication: "Les règles souples les reconnaissent comme la même propriété."
    phrase: "Mélanger plusieurs écritures dans le même fichier : on ne sait plus laquelle est lue."
  - affirmation: "Une variable `SERVER_PORT` remplace `server.port`."
    reponse: vrai
    explication: "Grâce aux règles de liaison souples."
    phrase: "Plusieurs écritures, une seule propriété."
---

## Définition

Les **règles de liaison souples** (relaxed binding) **reconnaissent une même propriété sous plusieurs écritures** : `mail.host`, `mail-host`, `MAIL_HOST`. Dans un fichier, la forme `mail-host` est recommandée.

## Analogie

Un surnom : « Alexandre », « Alex » et « Al » désignent la même personne.

## En pratique

```bash
export SERVER_PORT=9090            # équivaut à server.port=9090
java -jar app.jar
```

## Pièges courants

- Mélanger plusieurs écritures dans le même fichier : on ne sait plus laquelle est lue.
- Croire que les règles valent partout : `@Value` est plus strict.

## À retenir

- Plusieurs écritures, une seule propriété.
- `mail-host` dans les fichiers.
