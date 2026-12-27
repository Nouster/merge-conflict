---
mot: CHMOD
titre: chmod
niveau: 1
voir_aussi: [SSH, FICHIER, RSA]
docs:
  - titre: GNU Coreutils – chmod
    url: https://www.gnu.org/software/coreutils/manual/html_node/chmod-invocation.html
defis:
  - affirmation: "`chmod` change le propriétaire d'un fichier."
    reponse: faux
    explication: "C'est le rôle de `chown`."
    phrase: "Confondre `chmod` (les droits) et `chown` (le propriétaire)."
  - affirmation: "`chmod 600` réserve la lecture et l'écriture au propriétaire."
    reponse: vrai
    explication: "6 = lecture et écriture, 0 = rien pour les autres."
    phrase: "`600` : lecture et écriture pour le propriétaire seul."
---

## Définition

**`chmod`** change les **permissions** d'un fichier : qui peut le **lire**, l'**écrire** ou l'**exécuter** (propriétaire, groupe, autres).

## Analogie

Régler les accès d'un bureau : qui peut entrer, qui peut seulement regarder.

## En pratique

```bash
chmod 600 cle.pem     # propriétaire seul
chmod +x deploy.sh    # rend le script exécutable
```

## Pièges courants

- Confondre `chmod` (les droits) et `chown` (le propriétaire).
- Mettre `777` pour faire taire une erreur : tout le monde peut alors tout faire.

## À retenir

- `600` : lecture et écriture pour le propriétaire seul.
- `+x` rend un script exécutable.
