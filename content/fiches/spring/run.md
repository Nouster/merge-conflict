---
mot: RUN
titre: "SpringApplication.run"
niveau: 2
voir_aussi: ["COMMAND", "BODY"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "SpringApplication.run crée le contexte de l'application."
    reponse: vrai
    explication: "Il assemble les beans et démarre le serveur si besoin."
    phrase: "SpringApplication.run démarre tout le conteneur."
  - affirmation: "SpringApplication.run ne fait rien tant qu'un test ne l'appelle pas."
    reponse: faux
    explication: "Il démarre l'application dès qu'on l'appelle dans main."
    phrase: "Une classe placée hors du package principal n'est pas scannée."
---

## Définition

Méthode statique qui **démarre** l'application Spring Boot : elle crée le contexte et lance le serveur embarqué.

## Analogie

Comme l'interrupteur général qui allume toute la maison d'un coup.

## En Java

```java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args); // démarre le contexte
    }
}
```

## Pièges courants

- Une classe placée hors du package principal n'est pas scannée.
- Sans serveur web sur le classpath, l'application s'arrête après le démarrage.

## À retenir

- SpringApplication.run démarre tout le conteneur.
- Les arguments de la ligne de commande sont transmis.
