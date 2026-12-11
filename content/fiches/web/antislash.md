---
mot: ANTISLASH
titre: Antislash d'échappement
niveau: 1
voir_aussi: [GUILLEMETS, JSON, SYNTAXE]
docs:
  - titre: MDN – JSON
    url: https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON
defis:
  - affirmation: "En JSON, un retour à la ligne peut s'écrire tel quel dans un texte."
    reponse: faux
    explication: "Il faut écrire `\\n`."
    phrase: "Un retour à la ligne s'écrit `\\n` dans un texte JSON."
  - affirmation: "`\\\"` place un guillemet dans un texte JSON."
    reponse: vrai
    explication: "Sans fermer le texte."
    phrase: "`\\\"` place un guillemet dans un texte sans le fermer."
---

## Définition

L'**antislash** `\` annonce un caractère spécial dans un texte : `\"` pour un guillemet, `\n` pour un retour à la ligne, `\\` pour un antislash. On dit qu'il **échappe** le caractère qui suit.

## Analogie

Le « je cite » qu'on prononce avant de répéter les mots de quelqu'un.

## En pratique

```json
{ "message": "Il a dit \"bonjour\".\nPuis il est parti.", "chemin": "C:\\docs" }
```

## Pièges courants

- Écrire un chemin Windows `C:\docs` sans doubler l'antislash.
- Taper un vrai retour à la ligne au milieu d'un texte JSON.

## À retenir

- `\"` place un guillemet dans un texte sans le fermer.
- Un retour à la ligne s'écrit `\n` dans un texte JSON.
