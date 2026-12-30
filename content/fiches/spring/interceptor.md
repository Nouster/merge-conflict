---
mot: INTERCEPTOR
titre: "HandlerInterceptor"
niveau: 2
voir_aussi: ["HANDLER", "FLAG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "preHandle renvoie false pour bloquer la requête vers le contrôleur."
    reponse: vrai
    explication: "Le contrôleur n'est pas appelé si preHandle renvoie false."
    phrase: "Il s'enregistre dans addInterceptors via WebMvcConfigurer."
  - affirmation: "Un intercepteur remplace le DispatcherServlet."
    reponse: faux
    explication: "Il s'insère dans la chaîne, sans la remplacer."
    phrase: "Un intercepteur n'est pas un filtre servlet : il agit dans le cycle MVC."
---

## Définition

Composant qui s'exécute **avant** et **après** le traitement d'une requête MVC, sans modifier le contrôleur.

## Analogie

Comme un contrôleur de sécurité à l'entrée et à la sortie d'un bâtiment.

## En Java

```java
public class LogInterceptor implements HandlerInterceptor {
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        return true; // true laisse passer la requête
    }
}
```

## Pièges courants

- Un intercepteur n'est pas un filtre servlet : il agit dans le cycle MVC.
- Renvoyer false sans écrire de réponse laisse le client sans réponse.

## À retenir

- Il s'enregistre dans addInterceptors via WebMvcConfigurer.
- preHandle renvoie true pour laisser passer.
