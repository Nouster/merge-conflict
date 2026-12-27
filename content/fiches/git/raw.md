---
mot: "RAW"
titre: "Vue brute"
niveau: 2
voir_aussi: [URL, JSON]
docs:
  - titre: "Documentation GitHub – Vue brute"
    url: https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files
defis:
  - affirmation: "La vue brute applique le Markdown."
    reponse: faux
    explication: "Elle ne met rien en forme."
    phrase: "Exécuter un script téléchargé sans le lire."
  - affirmation: "On peut la télécharger avec `curl`."
    reponse: vrai
    explication: "Le contenu est brut."
    phrase: "Le contenu est brut."
---

## Définition

**Raw** affiche le fichier **tel quel**, sans mise en forme.

## Analogie

Le négatif avant la retouche.

## En pratique

```bash
curl -O https://raw.githubusercontent.com/git/git/master/README.md
```

## Pièges courants

- Exécuter un script téléchargé sans le lire.
- Croire que le lien suit une version figée alors qu'il vise une branche.

## À retenir

- Le contenu est brut.
- Un SHA dans l'adresse fige la version.
