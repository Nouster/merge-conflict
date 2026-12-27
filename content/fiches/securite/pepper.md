---
mot: PEPPER
titre: "Pepper (poivre)"
niveau: 3
voir_aussi: [SALT, BCRYPT, HASH, SECRET]
docs:
  - titre: "OWASP – Password Storage"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
defis:
  - affirmation: "Le pepper est stocké à côté de chaque empreinte."
    reponse: faux
    explication: "Il est gardé hors de la base."
    phrase: "Le pepper est secret et séparé de la base."
  - affirmation: "Le pepper s'ajoute au sel, il ne le remplace pas."
    reponse: vrai
    explication: "Le sel est propre à chaque compte, le pepper est commun."
    phrase: "Sel et pepper se complètent."
---

## Définition

Le **pepper** est une **valeur secrète commune** ajoutée au hachage des mots de passe et **conservée hors de la base** (coffre à secrets, HSM). Une base volée seule devient alors bien plus difficile à casser.

## Analogie

Un ingrédient secret de la maison : même avec la liste des plats, on ne peut pas reproduire la recette.

## En pratique

```bash
# pré-hachage avec le poivre, avant la fonction lente (bcrypt, Argon2)
printf '%s' "$MDP" | openssl dgst -sha256 -hmac "$PEPPER" -binary | base64
```

## Pièges courants

- Mettre le pepper dans la même base que les empreintes.
- Oublier qu'en changer demande un plan de migration.

## À retenir

- Le pepper est secret et séparé de la base.
- Sel et pepper se complètent.
- Commun à tous, secret, hors base.
