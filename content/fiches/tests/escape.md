---
mot: ESCAPE
titre: "Escape"
niveau: 3
voir_aussi: [PRESS, SELECTOR, BUTTON, STRING]
docs:
  - titre: "MDN – CSS.escape()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/CSS/escape_static
defis:
  - affirmation: "`CSS.escape` rend un identifiant utilisable dans un sélecteur."
    reponse: vrai
    explication: "Les caractères spéciaux sont neutralisés."
    phrase: "`CSS.escape` protège un identifiant placé dans un sélecteur."
  - affirmation: "Échapper deux fois une chaîne ne change rien."
    reponse: faux
    explication: "Des barres obliques inverses apparaissent."
    phrase: "Échapper deux fois la même chaîne et afficher des barres obliques inverses."
---

## Définition

**escape** désigne l'**échappement** : neutraliser des caractères spéciaux pour qu'ils soient lus comme du texte. C'est aussi le nom de la touche qui annule ou ferme.

## Analogie

Des guillemets autour d'un mot : on parle du mot, on n'exécute pas ce qu'il dit.

## En pratique

```javascript
test('ferme la modale au clavier', async ({ page }) => {
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});
```

## Pièges courants

- Concaténer une saisie brute dans un sélecteur ou une expression régulière.
- Échapper deux fois la même chaîne et afficher des barres obliques inverses.

## À retenir

- `CSS.escape` protège un identifiant placé dans un sélecteur.
- Tester la fermeture au clavier vérifie aussi l'accessibilité.
