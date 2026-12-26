---
mot: "CLE"
titre: "Clé SSH"
niveau: 1
voir_aussi: ["SSH", "TOKEN", "COMPTE"]
docs:
  - titre: "Documentation GitLab – Clé SSH"
    url: https://docs.gitlab.com/user/ssh/
defis:
  - affirmation: "On colle la clé privée dans les réglages de GitHub."
    reponse: faux
    explication: "C'est la clé publique qu'on y colle."
    phrase: "Envoyer la clé privée à quelqu'un au lieu de la clé publique."
  - affirmation: "La partie publique porte l'extension `.pub`."
    reponse: vrai
    explication: "Seule la clé publique se partage."
    phrase: "Seule la clé publique se partage."
---

## Définition

Une **clé SSH** est une paire de fichiers : la **moitié publique** s'ajoute à son compte, la **moitié privée** reste sur sa machine et sert à s'identifier sans mot de passe.

## Analogie

Un cadenas que l'on donne à l'hébergeur, dont soi seul garde la clé.

## En pratique

```bash
ssh-keygen -t ed25519 -C "ada@exemple.fr"
cat ~/.ssh/id_ed25519.pub
```

## Pièges courants

- Envoyer la clé privée à quelqu'un au lieu de la clé publique.
- Réutiliser une clé sans phrase de passe sur un ordinateur partagé.

## À retenir

- Seule la clé publique se partage.
- La clé privée ne quitte jamais la machine.
