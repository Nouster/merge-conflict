---
mot: PTY
titre: Pseudo-terminal
niveau: 3
voir_aussi: [PYTHON, PROMPT]
docs:
  - titre: "Manuel Linux – pty"
    url: https://man7.org/linux/man-pages/man7/pty.7.html
defis:
  - affirmation: "Une commande lancée par `ssh hote commande` obtient toujours un pseudo-terminal."
    reponse: faux
    explication: "Il faut le demander avec `-t`."
    phrase: "Sans `-t`, pas de terminal pour une commande distante."
  - affirmation: "Un PTY imite un terminal pour un programme."
    reponse: vrai
    explication: "Le programme croit parler à un clavier et un écran."
    phrase: "Un PTY est un terminal simulé par logiciel."
---

## Définition

Un **PTY** (pseudo-terminal) est une paire de périphériques virtuels qui fait **croire à un programme qu'il parle à un vrai terminal**.

## Analogie

Un téléphone de théâtre branché en coulisses : l'acteur parle comme à un vrai.

## En pratique

```bash
ssh serveur tty      # not a tty
ssh -t serveur tty   # /dev/pts/0
```

## Pièges courants

- Croire qu'un script automatisé a toujours un terminal.
- Forcer `-t` partout : la sortie change de format.

## À retenir

- Sans `-t`, pas de terminal pour une commande distante.
- Un PTY est un terminal simulé par logiciel.
