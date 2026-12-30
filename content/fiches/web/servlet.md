---
mot: SERVLET
titre: "Servlet"
niveau: 2
voir_aussi: [JETTY, MATRIX]
docs:
  - titre: "Jakarta Servlet"
    url: https://jakarta.ee/specifications/servlet/
defis:
  - affirmation: "Une servlet s'exécute dans le navigateur du client."
    reponse: faux
    explication: "Une servlet tourne sur le serveur, dans un conteneur comme Tomcat ou Jetty."
    phrase: "Une servlet n'est pas une page JSP : le code Java est écrit directement, pas le HTML."
  - affirmation: "Une servlet n'est pas thread-safe par défaut : ses champs d'instance sont partagés."
    reponse: vrai
    explication: "Le conteneur réutilise une même instance pour plusieurs requêtes concurrentes."
    phrase: "Une servlet n'est pas thread-safe par défaut : ses champs d'instance sont partagés entre requêtes."
---

## Définition

Une **servlet** reçoit une requête HTTP dans un conteneur (Tomcat, Jetty) et produit la réponse, souvent via doGet ou doPost.

## Analogie

Un guichet dans un bâtiment : le conteneur ouvre la porte, le guichet répond à chaque demande.

## En pratique

```text
@WebServlet("/bonjour")
class Bonjour extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        resp.getWriter().write("Bonjour");
    }
}
```

## Pièges courants

- Une servlet n'est pas thread-safe par défaut : ses champs d'instance sont partagés entre requêtes.
- Une servlet n'est pas une page JSP : le code Java est écrit directement, pas le HTML.

## À retenir

- Servlet = composant Java qui répond à une requête HTTP.
- Elle vit dans un conteneur.
