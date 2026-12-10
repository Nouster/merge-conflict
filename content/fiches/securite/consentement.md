---
mot: CONSENTEMENT
titre: Consentement
niveau: 1
voir_aussi: [RGPD, FINALITE, OPPOSITION]
docs:
  - titre: CNIL – Le consentement
    url: https://www.cnil.fr/fr/les-bases-legales/consentement
defis:
  - affirmation: "Une case précochée vaut consentement."
    reponse: faux
    explication: "Il faut un acte positif."
    phrase: "Le consentement exige un acte positif : jamais de case précochée."
  - affirmation: "Retirer son consentement doit être aussi simple que le donner."
    reponse: vrai
    explication: "Un clic dans chaque sens."
    phrase: "Le retirer doit être aussi simple que le donner."
---

## Définition

Le **consentement** est l'accord **libre, éclairé, spécifique et univoque** d'une personne. Il faut un acte **positif** (cocher, cliquer), jamais une case précochée. Refuser ou retirer son accord doit être **aussi simple** qu'accepter.

## Analogie

Signer un bon de commande soi-même, plutôt que de trouver la signature déjà posée.

## En pratique

```html
<!-- Case non cochée par défaut : l'utilisateur doit agir -->
<input type="checkbox" id="news" name="news">
<label for="news">Recevoir la lettre d'information</label>
```

## Pièges courants

- Précocher la case « J'accepte de recevoir des offres ».
- Cacher le bouton « Refuser » derrière trois écrans.

## À retenir

- Le consentement exige un acte positif : jamais de case précochée.
- Le retirer doit être aussi simple que le donner.
