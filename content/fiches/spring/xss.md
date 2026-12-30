---
mot: XSS
titre: "Faille XSS"
niveau: 2
voir_aussi: ["HTML", "COOKIE"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Une saisie affichée sans échappement peut exécuter un script."
    reponse: vrai
    explication: "Le navigateur exécute le script inséré dans la page."
    phrase: "Ne jamais afficher une saisie sans échappement."
  - affirmation: "Une faille XSS touche seulement le serveur, pas le navigateur."
    reponse: faux
    explication: "Elle s'exécute dans le navigateur des visiteurs."
    phrase: "Échapper seulement à la saisie ne suffit pas : il faut échapper à l'affichage."
---

## Définition

Faille où un **script** injecté par un utilisateur est **exécuté** dans le navigateur d'autres visiteurs, car la page l'affiche sans échappement.

## Analogie

Comme un faux message glissé dans le courrier d'un immeuble, lu par tous les voisins.

## En pratique

```text
<p th:text="${commentaire}"></p> <!-- texte échappé, pas de script exécuté -->
```

## Pièges courants

- Échapper seulement à la saisie ne suffit pas : il faut échapper à l'affichage.
- Une valeur venant d'une base de données reste à échapper.

## À retenir

- Ne jamais afficher une saisie sans échappement.
- th:text échappe par défaut.
