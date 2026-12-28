---
mot: FILTER
titre: "Filtre (Servlet)"
niveau: 2
voir_aussi: ["ASPECT", "LIFECYCLE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un filtre s'exécute avant le DispatcherServlet."
    reponse: vrai
    explication: "Il se situe en amont dans la chaîne Servlet."
    phrase: "Niveau Servlet"
  - affirmation: "Un filtre est forcément un intercepteur Spring MVC."
    reponse: faux
    explication: "Un intercepteur appartient à Spring MVC, le filtre au Servlet."
    phrase: "Le confondre avec un intercepteur Spring MVC : le filtre agit avant le `DispatcherServlet`."
---

## Définition

Un **filtre** Servlet intercepte chaque requête avant qu'elle n'atteigne Spring MVC, puis la passe à la suite de la chaîne.

## Analogie

Comme un contrôle de sécurité à l'entrée d'un bâtiment, avant l'accès aux bureaux.

## En Java

```java
public class LogFiltre implements Filter {
    // exécuté avant le contrôleur
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        chain.doFilter(req, res);
    }
}
```

## Pièges courants

- Le confondre avec un intercepteur Spring MVC : le filtre agit avant le `DispatcherServlet`.
- Oublier `chain.doFilter` : la requête n'arrive jamais au contrôleur.

## À retenir

- Niveau Servlet
- Avant le DispatcherServlet
