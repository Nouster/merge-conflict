---
mot: SELECTEUR
titre: Sélecteur robuste
niveau: 3
voir_aussi: [PLAYWRIGHT, FLAKY, ATTENTE]
docs:
  - titre: Playwright – Locators
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Un sélecteur CSS basé sur la position (`div > span:nth-child(3)`) est robuste."
    reponse: faux
    explication: "Le moindre changement de page le casse."
    phrase: "Un sélecteur basé sur la position casse au moindre changement."
  - affirmation: "Chercher un bouton par son rôle et son texte casse moins souvent."
    reponse: vrai
    explication: "C'est ce que voit l'utilisateur."
    phrase: "Rôle et texte visibles font des sélecteurs robustes."
---

## Définition

Un **sélecteur** désigne un élément de la page dans un test d'interface. Un sélecteur **robuste** s'appuie sur ce que voit l'utilisateur (rôle, texte, libellé) ou sur un attribut prévu pour les tests, pas sur la **position** dans le HTML.

## Analogie

Trouver une maison par son adresse plutôt que « la troisième après le grand arbre ».

## En pratique

```javascript
async function payer(page) {
  // Robuste : rôle et texte visibles par l'utilisateur
  await page.getByRole("button", { name: "Payer" }).click();
  // Fragile : dépend de la structure exacte du HTML
  // await page.locator("div.panier > div:nth-child(3) > button").click();
}
```

## Pièges courants

- Copier le sélecteur proposé par le navigateur : il dépend souvent de la position.
- Choisir un texte qui change selon la langue sans en tenir compte.

## À retenir

- Un sélecteur basé sur la position casse au moindre changement.
- Rôle et texte visibles font des sélecteurs robustes.
