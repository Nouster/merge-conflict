---
mot: LOGGERS
titre: "Loggers (Actuator)"
niveau: 3
voir_aussi: ["PROBES", "YML"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un niveau de log peut être changé sans redémarrer l'application."
    reponse: vrai
    explication: "L'endpoint loggers l'autorise à chaud."
    phrase: "Changement de niveau à chaud, par package"
  - affirmation: "Changer un niveau de log exige de redémarrer l'application."
    reponse: faux
    explication: "C'est justement ce que permet l'endpoint loggers."
    phrase: "Redémarrer pour changer un niveau : Actuator le modifie à chaud."
---

## Définition

Endpoint Actuator qui **liste et modifie** les niveaux de log à chaud, par package. Un `POST` sur `/actuator/loggers/<nom>` change le niveau sans redémarrer.

## Analogie

Régler le volume d'une radio pendant qu'elle joue.

## En pratique

```http
POST /actuator/loggers/com.exemple.commande HTTP/1.1
Content-Type: application/json

{"configuredLevel": "DEBUG"}
```

## Pièges courants

- Redémarrer pour changer un niveau : Actuator le modifie à chaud.
- Laisser cet endpoint ouvert à tous : n'importe qui changerait les niveaux.

## À retenir

- Changement de niveau à chaud, par package
- L'endpoint loggers doit être exposé
