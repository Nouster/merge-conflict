---
mot: SANDBOX
titre: "Sandbox"
niveau: 3
voir_aussi: ["REGEX", "LEAK"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une sandbox isole le code non fiable du reste du système."
    reponse: vrai
    explication: "C'est le but de l'isolation."
    phrase: "Elle isole le code non fiable"
  - affirmation: "Une sandbox rend tout code automatiquement sûr."
    reponse: faux
    explication: "L'isolation limite les dégâts, sans garantir la sûreté."
    phrase: "Croire qu'elle évite toute erreur : elle en limite seulement les effets."
---

## Définition

Environnement **isolé** qui limite ce qu'un code peut faire sur la machine, pour exécuter du code non fiable. Java a longtemps proposé un gestionnaire de sécurité pour cela.

## Analogie

Un bac à sable fermé où les enfants jouent sans sortir.

## En pratique

```bash
# lance l'application avec le gestionnaire de sécurité historique
java -Djava.security.manager=allow -jar app.jar
```

## Pièges courants

- Croire qu'elle évite toute erreur : elle en limite seulement les effets.
- Y mettre de vraies données : un essai peut les divulguer.

## À retenir

- Elle isole le code non fiable
- Le gestionnaire de sécurité Java est déprécié depuis Java 17
