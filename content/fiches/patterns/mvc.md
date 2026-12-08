---
mot: MVC
titre: MVC (Modèle-Vue-Contrôleur)
niveau: 3
voir_aussi: [ARCHITECTURE, OBSERVATEUR, REPOSITORY]
docs:
  - titre: Wikipédia – Modèle-vue-contrôleur
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le-vue-contr%C3%B4leur
defis:
  - affirmation: "Dans MVC, le modèle connaît la vue qui l'affiche."
    reponse: faux
    explication: "Il ne connaît ni la vue ni le contrôleur."
    phrase: "Le modèle ne connaît ni la vue ni le contrôleur."
  - affirmation: "Mettre les règles métier dans le contrôleur donne un « contrôleur obèse »."
    reponse: vrai
    explication: "Contrôleurs minces, services riches."
    phrase: "Mettre des règles métier dans le contrôleur (« contrôleur obèse »)."
---

## Définition

Le **MVC** sépare une application en trois rôles : le **Modèle** (les données et les règles métier), la **Vue** (l'affichage) et le **Contrôleur** (reçoit les actions de l'utilisateur, appelle le modèle, choisit la vue). Spring MVC l'applique au web : `@Controller` reçoit la requête, appelle les services et renvoie une vue ou du JSON.

## Analogie

Un restaurant : la cuisine prépare (modèle), la salle présente les assiettes (vue), et le serveur prend la commande et fait le lien entre les deux (contrôleur).

## En Java

```java
import java.util.ArrayList;
import java.util.List;

// Modèle : données et règles, sans affichage
class ListeTaches {
    private final List<String> taches = new ArrayList<>();
    void ajouter(String t) {
        if (t.isBlank()) throw new IllegalArgumentException("tâche vide");
        taches.add(t);
    }
    List<String> toutes() { return List.copyOf(taches); }
}

// Vue : affichage, sans règle métier
class VueConsole {
    String afficher(List<String> taches) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < taches.size(); i++) sb.append(i + 1).append(". ").append(taches.get(i)).append('\n');
        return sb.toString();
    }
}

// Contrôleur : reçoit l'action, appelle le modèle, choisit la vue
class ControleurTaches {
    private final ListeTaches modele = new ListeTaches();
    private final VueConsole vue = new VueConsole();

    String ajouter(String saisie) {
        modele.ajouter(saisie.trim());
        return vue.afficher(modele.toutes());
    }
}
```

## Pièges courants

- Mettre des règles métier dans le contrôleur (« contrôleur obèse »).
- Faire accéder la vue directement à la base de données.
- Coupler le modèle à l'affichage (du HTML dans une entité).

## À retenir

- Modèle : données et règles ; Vue : affichage ; Contrôleur : coordination.
- Le modèle ne connaît ni la vue ni le contrôleur.
- Contrôleurs minces, services riches.
