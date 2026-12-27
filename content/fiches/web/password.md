---
mot: PASSWORD
titre: PASSWORD
niveau: 1
voir_aussi: [USER, ESCAPE]
docs:
  - titre: MDN – Mots de passe
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passwords
defis:
  - affirmation: "Un mot de passe ne doit jamais apparaître dans une URL."
    reponse: vrai
    explication: "Une URL est copiée dans l'historique et souvent dans les journaux."
    phrase: "Un mot de passe ne doit jamais apparaître dans une URL."
  - affirmation: "HTTPS suffit : le serveur peut garder les mots de passe en clair."
    reponse: faux
    explication: "HTTPS protège le transport, pas le stockage : un mot de passe se hache côté serveur."
    phrase: "Envoyer un mot de passe sans HTTPS : il circule en clair sur le réseau."
---

## Définition

Un **mot de passe** (password) prouve une identité. Un bon serveur ne stocke jamais un mot de passe en clair, mais un **hachage** salé.

## Analogie

Le code d'un coffre : celui qui le connaît ouvre, et il ne doit jamais traîner en clair.

## En pratique

```text
https://alice:secret@exemple.fr   # à éviter
https://exemple.fr/connexion      # le formulaire, pas l'URL
```

## Pièges courants

- Mettre le mot de passe dans l'URL : il finit dans l'historique et les journaux du serveur.
- Envoyer un mot de passe sans HTTPS : il circule en clair sur le réseau.

## À retenir

- Un mot de passe se hache, il ne se stocke pas en clair.
- Un mot de passe ne doit jamais apparaître dans une URL.
