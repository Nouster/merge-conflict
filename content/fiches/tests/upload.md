---
mot: UPLOAD
titre: "Upload"
niveau: 2
voir_aussi: [FILE, FORM, SUBMIT, BROWSER]
docs:
  - titre: "Playwright – Actions"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "Le serveur doit valider les fichiers reçus."
    reponse: vrai
    explication: "Le client peut être contourné."
    phrase: "Le serveur doit toujours valider."
  - affirmation: "La validation du navigateur dispense de tout contrôle serveur."
    reponse: faux
    explication: "Elle se contourne facilement."
    phrase: "Se fier à la validation du navigateur sans contrôler côté serveur."
---

## Définition

Un upload est **l'envoi d'un fichier du client vers le serveur**. Playwright le simule avec `setInputFiles`, sans ouvrir la boîte de dialogue du système.

## Analogie

Déposer un dossier au guichet, à l'inverse d'en retirer un.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('joint un fichier', async ({ page }) => {
  await page.setContent('<input type="file">');
  const champ = page.locator('input');
  await champ.setInputFiles({ // fichier créé en mémoire
    name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('ok'),
  });
  await expect(champ).toHaveValue(/note\.txt$/);
});
```

## Pièges courants

- Ne tester qu'un petit fichier valide, sans type refusé ni taille excessive.
- Se fier à la validation du navigateur sans contrôler côté serveur.

## À retenir

- `setInputFiles` remplace la boîte de dialogue.
- Le serveur doit toujours valider.
