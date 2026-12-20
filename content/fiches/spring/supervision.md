---
mot: SUPERVISION
titre: Supervision
niveau: 3
voir_aussi: [ACTUATOR, MICROMETER, TRACE]
docs:
  - titre: Spring Boot – Actuator
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "La supervision consiste à lire les journaux après un incident."
    reponse: faux
    explication: "Elle suit la santé et les mesures en continu, pour prévenir l'incident."
    phrase: "Ne rien surveiller avant la première panne."
  - affirmation: "Mesures, santé et traces forment la supervision d'une application."
    reponse: vrai
    explication: "Les trois se complètent."
    phrase: "Santé, mesures, traces."
---

## Définition

La **supervision** **observe l'application en continu** : santé (qu'est-ce qui marche ?), métriques (combien, à quelle vitesse ?), traces (par où est passée la requête ?). Elle permet de voir un problème avant les utilisateurs.

## Analogie

Le tableau de bord d'un avion : le pilote voit les alertes avant la panne.

## En pratique

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

## Pièges courants

- Ne rien surveiller avant la première panne.
- Collecter des centaines de mesures sans alerte : personne ne les regarde.

## À retenir

- Santé, mesures, traces.
- Voir avant les utilisateurs.
