---
mot: SECURED
titre: "@Secured"
niveau: 2
voir_aussi: ["DENY", "PREAUTH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "@Secured vérifie les rôles avant d'exécuter la méthode."
    reponse: vrai
    explication: "Un utilisateur sans le rôle requis ne peut pas l'appeler."
    phrase: "Vérifie les rôles avant l'appel de la méthode."
  - affirmation: "@Secured chiffre le corps de la méthode."
    reponse: faux
    explication: "Il contrôle l'accès, il ne chiffre rien."
    phrase: "Sans activation de la sécurité des méthodes, l'annotation est ignorée."
---

## Définition

Annotation Spring Security qui **restreint** l'appel d'une méthode aux utilisateurs ayant **un rôle** donné.

## Analogie

Comme une porte de salle réservée au personnel, avec un badge demandé.

## En Java

```java
@Secured("ROLE_ADMIN") // seuls les administrateurs peuvent appeler
public void supprimerTout() {
}
```

## Pièges courants

- Sans activation de la sécurité des méthodes, l'annotation est ignorée.
- Un rôle s'écrit souvent avec le préfixe ROLE_.

## À retenir

- Vérifie les rôles avant l'appel de la méthode.
- Un refus lève une exception d'accès.
