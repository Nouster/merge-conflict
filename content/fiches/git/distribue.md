---
mot: DISTRIBUE
titre: Gestion de versions distribuée
niveau: 2
voir_aussi: [CLONE, REMOTE, PUSH, FETCH]
docs:
  - titre: Pro Git – À propos de la gestion de version
    url: https://git-scm.com/book/fr/v2/D%C3%A9marrage-rapide-%C3%80-propos-de-la-gestion-de-version
defis:
  - affirmation: "Un commit local n'existe que sur la machine tant qu'il n'est pas poussé."
    reponse: vrai
    explication: "Le serveur ne le voit pas encore."
    phrase: "Croire qu'un commit local est sauvegardé sur le serveur : tant qu'il n'est pas poussé, il n'existe que sur la machine."
  - affirmation: "Sans GitHub, Git ne peut pas fonctionner."
    reponse: faux
    explication: "GitHub n'est qu'un dépôt distant parmi d'autres."
    phrase: "Croire que GitHub est indispensable : c'est un dépôt distant parmi d'autres."
---

## Définition

Git est un gestionnaire de versions **distribué** : chaque `clone` contient **tout l'historique**, pas seulement les derniers fichiers. On commite, on crée des branches et on lit l'historique sans réseau ; seuls `push`, `pull` et `fetch` parlent au serveur.

## Analogie

Chaque membre d'une chorale a la partition complète : si le chef d'orchestre est absent, on peut quand même répéter.

## En pratique

```bash
git clone https://github.com/acme/boutique.git
# dans le train, sans réseau :
git log --oneline         # tout l'historique est là
git switch -c feat/panier && git commit -am "feat: panier"
git push                  # seulement de retour en ligne
```

## Pièges courants

- Croire que GitHub est indispensable : c'est un dépôt distant parmi d'autres.
- Croire qu'un commit local est sauvegardé sur le serveur : tant qu'il n'est pas poussé, il n'existe que sur la machine.

## À retenir

- Chaque clone a tout l'historique.
- Travail hors ligne, puis push.
- Le serveur est une copie comme les autres.
