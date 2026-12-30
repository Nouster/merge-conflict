---
mot: FATAL
titre: "Erreur fatale"
niveau: 1
voir_aussi: [ERROR, CRASH, WARN, LOG]
docs:
  - titre: "Javadoc – Log4j API"
    url: https://javadoc.io/doc/org.apache.logging.log4j/log4j-api/latest/index.html
defis:
  - affirmation: "Dans Log4j, FATAL est plus grave que ERROR."
    reponse: vrai
    explication: "C'est le niveau le plus sévère."
    phrase: "Dans Log4j, FATAL est au-dessus de ERROR."
  - affirmation: "Tous les outils de journalisation ont un niveau FATAL."
    reponse: faux
    explication: "SLF4J n'en a pas."
    phrase: "Croire que tous les outils ont ce niveau : SLF4J n'en a pas."
---

## Définition

Une erreur **fatale** est si grave que **le programme ne peut pas continuer**. Certains outils de journalisation, comme Log4j, en font leur niveau le plus sévère.

## Analogie

Une panne de moteur, et non un simple voyant allumé.

## En pratique

```text
WARN   disque presque plein
ERROR  une commande a échoué
FATAL  base inaccessible, arrêt du service
```

## Pièges courants

- Classer en fatal une erreur dont le programme se remet.
- Croire que tous les outils ont ce niveau : SLF4J n'en a pas.

## À retenir

- Fatal : le programme ne peut plus continuer.
- Dans Log4j, FATAL est au-dessus de ERROR.
