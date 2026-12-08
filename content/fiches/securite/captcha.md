---
mot: CAPTCHA
titre: CAPTCHA
niveau: 2
voir_aussi: [BRUTEFORCE, DDOS, CSRF]
docs:
  - titre: OWASP – Credential Stuffing Prevention (CAPTCHA)
    url: https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Un CAPTCHA arrête tous les robots."
    reponse: faux
    explication: "Des services payants les font résoudre par des humains ou par l'IA."
    phrase: "Croire qu'il arrête tous les robots : des services payants les font résoudre par des humains ou par l'IA."
  - affirmation: "On peut n'afficher le CAPTCHA qu'après plusieurs échecs."
    reponse: vrai
    explication: "Les utilisateurs normaux ne sont pas gênés."
    phrase: "Seulement après plusieurs échecs, pour ne pas gêner tout le monde."
---

## Définition

Un **CAPTCHA** est un test censé être **facile pour un humain** et **difficile pour un robot**, placé avant une action qu'on veut protéger des automates : inscription, connexion, formulaire de contact. Il ralentit les attaques automatisées, sans les rendre impossibles.

## Analogie

Le contrôleur qui demande ton prénom à voix haute avant de te laisser passer : facile pour toi, gênant pour une machine.

## En pratique

```html
<form action="/inscription" method="post">
  <input name="email" type="email" required>
  <div class="captcha" data-sitekey="cle-publique-du-service"></div>
  <button type="submit">Créer mon compte</button>
</form>
```

## Pièges courants

- Croire qu'il arrête tous les robots : des services payants les font résoudre par des humains ou par l'IA.
- Vérifier la réponse seulement dans le navigateur : il faut la valider côté serveur.

## À retenir

- Facile pour un humain, difficile pour un robot.
- Seulement après plusieurs échecs, pour ne pas gêner tout le monde.
- Toujours vérifié côté serveur.
