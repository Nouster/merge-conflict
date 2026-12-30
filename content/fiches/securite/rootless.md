---
mot: ROOTLESS
titre: "Rootless"
niveau: 3
voir_aussi: [ROOT, PRIVILEGE, CHROOT, SECCOMP]
docs:
  - titre: "Docker – Rootless mode"
    url: https://docs.docker.com/engine/security/rootless/
defis:
  - affirmation: "Rootless signifie que le conteneur n'a aucune isolation."
    reponse: faux
    explication: "Il signifie sans droits root sur l'hôte."
    phrase: "Rootless retire les droits root."
  - affirmation: "Le mode rootless limite les dégâts d'une évasion."
    reponse: vrai
    explication: "L'attaquant n'est qu'un utilisateur ordinaire."
    phrase: "Sans root, une évasion coûte moins cher."
---

## Définition

**Rootless** désigne l'exécution d'un moteur ou d'un conteneur **sans droits administrateur sur l'hôte**. Une faille qui permet de s'échapper donne alors **bien moins de pouvoir**.

## Analogie

Un locataire qui n'a que la clé de son studio, pas le passe de l'immeuble.

## En pratique

```bash
dockerd-rootless-setuptool.sh install      # démon sans root
docker context use rootless
podman run --rm alpine id                  # lancé par un compte ordinaire
```

## Pièges courants

- Confondre « root dans le conteneur » et « root sur l'hôte ».
- Ajouter `--privileged` pour contourner un problème.

## À retenir

- Rootless retire les droits root.
- Sans root, une évasion coûte moins cher.
- Pas de root sur l'hôte.
