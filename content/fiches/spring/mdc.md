---
mot: MDC
titre: "MDC"
niveau: 3
voir_aussi: ["TRACEID", "DOMAIN"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une valeur MDC est liée au thread qui l'a posée."
    reponse: vrai
    explication: "Le contexte est stocké par thread."
    phrase: "Penser à nettoyer le contexte en fin de traitement"
  - affirmation: "Une valeur MDC est visible par tous les threads de l'application."
    reponse: faux
    explication: "Elle est stockée par thread, pas globalement."
    phrase: "MDC se partage entre tous les threads"
---

## Définition

Contexte de diagnostic **lié au thread** courant : des paires clé-valeur ajoutées ici apparaissent dans les lignes de log de ce thread. Il s'appuie sur `ThreadLocal`.

## Analogie

Un post-it collé à un dossier, lu sur chaque feuille qui en sort.

## En Java

```java
public void traiter(String user) {
    MDC.put("user", user); // apparaît dans chaque log du thread
    MDC.clear(); // à faire en fin de traitement
}
```

## Pièges courants

- MDC se partage entre tous les threads
- Il suffit de le poser une fois au démarrage

## À retenir

- Penser à nettoyer le contexte en fin de traitement
- Les valeurs suivent le thread, pas la requête
