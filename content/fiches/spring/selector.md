---
mot: SELECTOR
titre: "Selector (NIO)"
niveau: 3
voir_aussi: ["ALERT", "NETTY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un Selector permet à un thread de surveiller plusieurs canaux."
    reponse: vrai
    explication: "C'est son rôle dans le modèle NIO."
    phrase: "Un thread peut surveiller beaucoup de canaux"
  - affirmation: "Un Selector crée un thread dédié pour chaque connexion."
    reponse: faux
    explication: "Il évite justement ce modèle en multiplexant les canaux."
    phrase: "Un thread peut surveiller beaucoup de canaux"
---

## Définition

Multiplexeur NIO qui surveille **plusieurs canaux** à la fois et signale ceux qui sont prêts à lire ou écrire. Un seul thread peut ainsi gérer beaucoup de connexions.

## Analogie

Un standardiste qui répond uniquement aux lignes qui sonnent.

## En Java

```java
public void boucle() throws IOException {
    Selector selector = Selector.open(); // un thread, plusieurs canaux
}
```

## Pièges courants

- Croire qu'il faut un thread par canal : un seul en surveille beaucoup.
- Oublier de retirer la clé traitée : le même événement revient.

## À retenir

- Un thread peut surveiller beaucoup de canaux
- select() bloque jusqu'à un événement prêt
