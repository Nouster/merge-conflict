---
mot: QUOTA
titre: Quota d'API
niveau: 2
voir_aussi: [STUB, HTTP, STATUS]
docs:
  - titre: "MDN – 429 Too Many Requests"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
defis:
  - affirmation: "En test, on simule le refus plutôt que de le provoquer."
    reponse: vrai
    explication: "On préserve l'enveloppe."
    phrase: "On simule le refus au lieu de le provoquer."
  - affirmation: "Après un 429, mieux vaut ignorer `Retry-After`."
    reponse: faux
    explication: "Il indique quand réessayer."
    phrase: "Respecter l'en-tête `Retry-After` quand il est présent."
---

## Définition

Un **quota** est le **volume d'usage alloué** sur une période, par exemple un nombre d'appels par jour. Une fois dépassé, une API répond souvent 429 ; en test, on simule cette réponse.

## Analogie

Un forfait mobile : au-delà de l'enveloppe, le service est refusé ou ralenti.

## En pratique

```javascript
test('affiche un avertissement si la limite est atteinte', async ({ page }) => {
  await page.route('**/api/meteo', route =>
    route.fulfill({ status: 429, json: { error: 'quota exceeded' } }) // simulé
  );
  await page.goto('/meteo');
  await expect(page.getByRole('alert')).toBeVisible();
});
```

## Pièges courants

- Faire appeler la vraie API par la suite de tests, qui consomme l'enveloppe.
- Réessayer aussitôt et en boucle après un refus.

## À retenir

- On simule le refus au lieu de le provoquer.
- Respecter l'en-tête `Retry-After` quand il est présent.
