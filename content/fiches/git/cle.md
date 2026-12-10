---
mot: CLE
titre: Clé
niveau: 3
voir_aussi: [SSH, GPG, DEPLOYKEY, SIGNATURE]
docs:
  - titre: GitHub – Générer une clé SSH
    url: https://docs.github.com/fr/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent
defis:
  - affirmation: "La clé privée se partage avec la plateforme."
    reponse: faux
    explication: "Seule la clé publique se partage ; la privée ne quitte pas ta machine."
    phrase: "Envoyer le mauvais fichier : sans l'extension `.pub`, c'est la clé privée."
  - affirmation: "Une phrase de passe protège la clé privée."
    reponse: vrai
    explication: "Volée, elle reste inutilisable sans elle."
    phrase: "Publique : partagée. Privée : jamais."
---

## Définition

Une **paire de clés** comprend une **clé publique** (qu'on partage) et une **clé privée** (qu'on garde secrète). Elle sert à **s'authentifier** (SSH) ou à **signer** (GPG, SSH). On la protège par une **phrase de passe**.

## Analogie

Un cadenas et sa clé : le cadenas se distribue, la clé reste dans ta poche.

## En pratique

```bash
ssh-keygen -t ed25519 -C "ada@exemple.fr"        # crée la paire
ssh-add ~/.ssh/id_ed25519                          # la charge dans l'agent
cat ~/.ssh/id_ed25519.pub                          # la partie à partager
```

## Pièges courants

- Envoyer le mauvais fichier : sans l'extension `.pub`, c'est la clé privée.
- Une clé sans phrase de passe : quiconque la copie peut l'utiliser.

## À retenir

- Publique : partagée. Privée : jamais.
- Phrase de passe obligatoire.
