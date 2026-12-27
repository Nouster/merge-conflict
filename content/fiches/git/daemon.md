---
mot: "DAEMON"
titre: "git daemon"
niveau: 3
voir_aussi: [SERVE, PROXY]
docs:
  - titre: "Documentation Git – git daemon"
    url: https://git-scm.com/docs/git-daemon
defis:
  - affirmation: "`git://` chiffre les échanges."
    reponse: faux
    explication: "Il ne chiffre rien."
    phrase: "L'activer en écriture sur un réseau ouvert."
  - affirmation: "Un marqueur autorise l'export."
    reponse: vrai
    explication: "Il n'authentifie pas."
    phrase: "Il n'authentifie pas."
---

## Définition

**`git daemon`** **sert des dépôts** par le protocole `git://`, sans authentification.

## Analogie

Un présentoir en libre-service.

## En pratique

```bash
git daemon --reuseaddr --base-path=/srv/git
```

## Pièges courants

- L'activer en écriture sur un réseau ouvert.
- Exporter tous les dépôts par mégarde.

## À retenir

- Il n'authentifie pas.
- Il convient à la lecture.
