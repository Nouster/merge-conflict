---
mot: TRAILER
titre: Trailer de commit
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Trailer de commit
  url: https://git-scm.com/docs/git-interpret-trailers
defis:
- affirmation: Les trailers forment le dernier bloc d'un message de commit.
  reponse: vrai
  explication: Les trailers terminent le message.
  phrase: Les trailers terminent le message
- affirmation: Un trailer peut se placer n'importe où dans le corps du message.
  reponse: faux
  explication: Il doit former le dernier bloc du message.
  phrase: 'Insérer le trailer au milieu du corps : il doit former le dernier bloc du message.'
---

## Définition

Un trailer est **une ligne clé et valeur à la fin d'un message de commit**. Il porte des métadonnées que des outils peuvent lire sans deviner.

## Analogie

L'étiquette collée au bas d'un colis, lue par les machines de tri.

## En pratique

```bash
git commit -m "Corrige le total" --trailer "Refs: #42"   # ligne ajoutée en pied
git log -1 --format="%(trailers)"
git log --grep="Refs: #42" --oneline
```

## Pièges courants

- Insérer le trailer au milieu du corps : il doit former le dernier bloc du message.
- Oublier la ligne vide avant le bloc : Git peut le prendre pour du texte ordinaire.

## À retenir

- Les trailers terminent le message
- Format clé puis valeur
