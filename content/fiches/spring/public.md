---
mot: PUBLIC
titre: "Visibilité public"
niveau: 2
voir_aussi: ["INDEX", "ASSERT"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Une classe public doit être dans un fichier de même nom."
    reponse: vrai
    explication: "Le compilateur impose ce nom de fichier pour la classe."
    phrase: "private limite l'accès à la classe"
  - affirmation: "Un membre public n'est accessible qu'au même paquet."
    reponse: faux
    explication: "Un membre public est accessible depuis tous les paquets."
    phrase: "Mettre tout en `public` : les détails internes deviennent difficiles à changer."
---

## Définition

Mot-clé Java qui rend un membre accessible **depuis toutes les classes**, y compris dans d'autres paquets. C'est la visibilité la plus ouverte.

## Analogie

Une porte d'entrée de magasin : n'importe qui peut entrer.

## En Java

```java
public class Panier {
    public int total; // visible partout
}
```

## Pièges courants

- Mettre tout en `public` : les détails internes deviennent difficiles à changer.
- Le confondre avec une sécurité : il règle la visibilité du code, pas les accès des utilisateurs.

## À retenir

- private limite l'accès à la classe
- Une seule classe public par fichier
