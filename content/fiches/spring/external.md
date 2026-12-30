---
mot: EXTERNAL
titre: "Configuration externe"
niveau: 1
voir_aussi: ["ARGS", "PLACEHOLDER"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Une variable d'environnement peut surcharger une propriété du jar."
    reponse: vrai
    explication: "Spring Boot lui donne une priorité supérieure."
    phrase: "Hors du jar"
  - affirmation: "Un réglage du jar ne peut jamais être modifié."
    reponse: faux
    explication: "Une source extérieure peut le remplacer."
    phrase: "Croire les réglages du jar figés : une valeur externe passe devant."
---

## Définition

La configuration **externe** vient de l'extérieur du jar et prime sur les fichiers internes.

## Analogie

Comme un post-it collé sur une recette déjà imprimée.

## En pratique

```bash
# variable d'environnement prioritaire sur application.properties
export SERVER_PORT=9090
```

## Pièges courants

- Croire les réglages du jar figés : une valeur externe passe devant.
- Écrire la valeur dans le code : il faut alors recompiler pour la changer.

## À retenir

- Hors du jar
- Priorité élevée
