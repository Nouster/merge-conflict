---
mot: CSRF
titre: CSRF
niveau: 2
voir_aussi: [SAMESITE, XSS, CAPTCHA]
docs:
  - titre: OWASP – Cross-Site Request Forgery Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une action déclenchée par une requête GET est à l'abri du CSRF."
    reponse: faux
    explication: "Une simple image peut déclencher un GET : une action ne doit jamais passer par GET."
    phrase: "Modifier des données avec un GET : une simple balise `<img>` suffit à déclencher l'action."
  - affirmation: "Le CSRF fonctionne parce que le navigateur joint tout seul les cookies du site visé."
    reponse: vrai
    explication: "L'attaquant ne voit pas les cookies, il s'en sert."
    phrase: "Le navigateur joint tout seul les cookies : l'attaque s'en sert."
---

## Définition

Le **CSRF** (Cross-Site Request Forgery) fait envoyer par le **navigateur de la victime** une requête qu'elle n'a pas voulue, depuis un autre site : le navigateur y joint **tout seul les cookies** du site visé. L'attaquant n'a pas besoin de voler la session, il s'en sert.

## Analogie

Quelqu'un glisse un chèque déjà rempli dans ta pile de courrier à signer : tu signes sans regarder.

## En pratique

```html
<!-- Sur le site de l'attaquant : le formulaire part tout seul vers la banque -->
<form action="https://banque.exemple.fr/virement" method="post">
  <input type="hidden" name="vers" value="FR76-PIRATE">
  <input type="hidden" name="montant" value="500">
</form>
<script>document.forms[0].submit();</script>
```

## Pièges courants

- Modifier des données avec un GET : une simple balise `<img>` suffit à déclencher l'action.
- Croire que HTTPS protège du CSRF : la requête piégée part aussi en HTTPS.

## À retenir

- Le navigateur joint tout seul les cookies : l'attaque s'en sert.
- Parades : cookies `SameSite`, jeton anti-CSRF dans le formulaire.
- Jamais d'action par GET.
