---
mot: "MARKDOWN"
titre: "Markdown"
niveau: 1
voir_aussi: ["README"]
docs:
  - titre: "Documentation GitLab – Markdown"
    url: https://docs.gitlab.com/user/markdown/
defis:
  - affirmation: "Markdown est un langage de programmation."
    reponse: faux
    explication: "C'est une syntaxe de mise en forme."
    phrase: "Oublier la ligne vide avant une liste."
  - affirmation: "Les tickets acceptent les cases à cocher."
    reponse: vrai
    explication: "`#` fait un titre, `**` met en gras."
    phrase: "`#` fait un titre, `**` met en gras."
---

## Définition

**Markdown** est une **syntaxe légère** de mise en forme utilisée dans les README, les tickets et les commentaires.

## Analogie

Des signes simples à la main, comme souligner ou numéroter dans un cahier.

## En pratique

```bash
echo "# Mon projet" > README.md
echo "- [ ] tests" >> README.md
```

## Pièges courants

- Oublier la ligne vide avant une liste.
- Coller du code sans le mettre entre accents graves.

## À retenir

- `#` fait un titre, `**` met en gras.
- Les fichiers portent l'extension `.md`.
