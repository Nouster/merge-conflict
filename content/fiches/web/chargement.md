---
mot: CHARGEMENT
titre: Chargement d'une page
niveau: 1
voir_aussi: [RENDU, DEVTOOLS, DNS]
docs:
  - titre: MDN – Performance web
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Extensions/Performance/why_web_performance
defis:
  - affirmation: "Une page se charge en une seule requête."
    reponse: faux
    explication: "HTML, CSS, scripts et images arrivent chacun par la leur."
    phrase: "Une page se charge en de nombreuses requêtes, une par ressource."
  - affirmation: "Sur mobile, un chargement lent fait fuir des visiteurs."
    reponse: vrai
    explication: "Chaque seconde compte."
    phrase: "Sur mobile, chaque seconde de chargement fait fuir des visiteurs."
---

## Définition

Le **chargement** est tout ce qui se passe entre le clic et la page prête : trouver le serveur (DNS), télécharger le HTML, puis chaque **ressource** qu'il cite (CSS, scripts, images), et dessiner. Une page courante lance des dizaines de requêtes.

## Analogie

Monter un meuble : il faut d'abord recevoir tous les colis avant d'avoir le meuble entier.

## En pratique

```html
<!-- Chaque ressource citée déclenche sa propre requête -->
<link rel="stylesheet" href="/style.css">
<script src="/app.js" defer></script>
<img src="/photo.jpg" alt="Photo">
```

## Pièges courants

- Ajouter des images lourdes sans regarder leur poids dans l'onglet Réseau.
- Tester le chargement seulement sur une connexion rapide de bureau.

## À retenir

- Une page se charge en de nombreuses requêtes, une par ressource.
- Sur mobile, chaque seconde de chargement fait fuir des visiteurs.
