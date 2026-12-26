---
mot: "EMOJI"
titre: "Emoji"
niveau: 1
voir_aussi: ["REACTION"]
docs:
  - titre: "Documentation GitHub – Emoji"
    url: https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax
defis:
  - affirmation: "Les emojis s'exécutent comme des commandes."
    reponse: faux
    explication: "Ce ne sont que des caractères."
    phrase: "Remplacer une explication par un emoji."
  - affirmation: "Ils fonctionnent dans les tickets et les PR."
    reponse: vrai
    explication: "`:tada:` affiche un emoji."
    phrase: "`:tada:` affiche un emoji."
---

## Définition

Un **emoji** s'écrit `:nom:` en Markdown GitHub et s'affiche comme un petit dessin.

## Analogie

Un autocollant posé sur une note.

## En pratique

```bash
git commit -m "🎉 Première version"
gh issue comment 12 --body ":tada:"
```

## Pièges courants

- Remplacer une explication par un emoji.
- Abuser des emojis dans les messages de commit.

## À retenir

- `:tada:` affiche un emoji.
- Une réaction évite un commentaire.
