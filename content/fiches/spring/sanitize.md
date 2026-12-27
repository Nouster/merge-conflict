---
mot: SANITIZE
titre: "Sanitize (nettoyage)"
niveau: 3
voir_aussi: ["IMPORTS", "MAPPER"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Nettoyer une saisie aide à limiter l'injection de balises HTML."
    reponse: vrai
    explication: "Les balises dangereuses sont retirées."
    phrase: "Nettoyer à l'entrée"
  - affirmation: "Nettoyer une saisie chiffre les données stockées."
    reponse: faux
    explication: "Le chiffrement est un autre mécanisme."
    phrase: "Nettoyer une saisie remplace le chiffrement"
---

## Définition

**Nettoyer une saisie** pour retirer ce qui peut être dangereux, comme des balises HTML.

## Analogie

Comme un filtre à café qui retient le marc avant de servir.

## En Java

```java
void demo(String html) {
    String propre = Jsoup.clean(html, Safelist.none()); // coupe le HTML
}
```

## Pièges courants

- Nettoyer une saisie remplace le chiffrement
- Le nettoyage remplace l'échappement à l'affichage

## À retenir

- Nettoyer à l'entrée
- Échapper à la sortie
