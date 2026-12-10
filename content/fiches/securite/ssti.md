---
mot: SSTI
titre: Injection de gabarit côté serveur
niveau: 2
voir_aussi: [ASSAINIR, ECHAPPER, EVAL]
docs:
  - titre: PortSwigger – Server-side template injection
    url: https://portswigger.net/web-security/server-side-template-injection
defis:
  - affirmation: "Une SSTI ne fait qu'afficher du texte en trop."
    reponse: faux
    explication: "Elle peut exécuter du code sur le serveur."
    phrase: "Si `{{7*7}}` affiche `49`, la saisie est exécutée."
  - affirmation: "Si `{{7*7}}` affiche `49`, le moteur exécute la saisie."
    reponse: vrai
    explication: "Test classique de détection."
    phrase: "Une SSTI peut aller jusqu'à exécuter du code sur le serveur."
---

## Définition

Une **SSTI** (Server-Side Template Injection) survient quand une saisie est utilisée **comme gabarit** et non comme simple valeur. Le moteur (Thymeleaf, Jinja, Freemarker) **interprète** alors les expressions de l'attaquant, jusqu'à exécuter des commandes. La parade : ne jamais construire un gabarit à partir d'une saisie.

## Analogie

Un imprimeur qui exécute les consignes écrites dans le texte du client au lieu de les imprimer.

## En pratique

```http
GET /bonjour?nom={{7*7}} HTTP/1.1
Host: exemple.fr

HTTP/1.1 200 OK
Content-Type: text/html

<p>Bonjour 49</p>
```

## Pièges courants

- Concaténer une saisie dans le texte d'un gabarit.
- Croire qu'un affichage `49` est un simple bug d'affichage.

## À retenir

- Si `{{7*7}}` affiche `49`, la saisie est exécutée.
- Une SSTI peut aller jusqu'à exécuter du code sur le serveur.
