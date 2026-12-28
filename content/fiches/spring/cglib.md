---
mot: CGLIB
titre: "CGLIB"
niveau: 2
voir_aussi: ["PARAM", "FILTER"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Spring Boot utilise CGLIB par défaut pour les proxies."
    reponse: vrai
    explication: "Le réglage proxyTargetClass vaut true par défaut."
    phrase: "Proxy par sous-classe"
  - affirmation: "CGLIB exige toujours une interface Java."
    reponse: faux
    explication: "C'est le proxy JDK qui en a besoin."
    phrase: "Le confondre avec le proxy JDK : CGLIB crée une sous-classe, sans avoir besoin d'interface."
---

## Définition

**CGLIB** crée des proxies en générant une sous-classe, ce qui permet de proxyfier une classe sans interface.

## Analogie

Comme un double qui imite la personne et ajoute un contrôle avant chaque action.

## En Java

```java
public class ServiceClient {
    // CGLIB génère une sous-classe qui intercepte cette méthode
    public void envoyer() {}
}
```

## Pièges courants

- Le confondre avec le proxy JDK : CGLIB crée une sous-classe, sans avoir besoin d'interface.
- Marquer la classe ou la méthode `final` : CGLIB ne peut pas la redéfinir.

## À retenir

- Proxy par sous-classe
- Par défaut dans Spring Boot
