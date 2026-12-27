---
mot: SANITIZE
titre: Assainissement
niveau: 2
voir_aussi: [VALIDATE, ESCAPE, INNERHTML]
docs:
  - titre: OWASP – XSS Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Un texte assaini pour du HTML est sûr partout."
    reponse: faux
    explication: "Chaque contexte a ses propres dangers."
    phrase: "On assainit selon la destination."
  - affirmation: "Une bibliothèque éprouvée vaut mieux qu'une expression régulière maison pour nettoyer du HTML."
    reponse: vrai
    explication: "Le HTML est difficile à analyser."
    phrase: "On utilise un outil reconnu."
---

## Définition

**Assainir**, c'est **retirer ou neutraliser les parties dangereuses** d'une entrée pour un usage précis, par exemple du HTML saisi par un utilisateur.

## Analogie

Laver des légumes avant de cuisiner : on garde l'aliment, on enlève ce qui peut rendre malade.

## En pratique

```bash
# Côté web : DOMPurify garde le HTML inoffensif et retire les scripts
npm install dompurify
```

## Pièges courants

- Retirer `<script>` à la main et s'arrêter là.
- Modifier la chaîne après l'avoir assainie.

## À retenir

- On assainit selon la destination.
- On utilise un outil reconnu.
- Assainir transforme ; valider accepte ou refuse.
- Toujours selon le contexte.
