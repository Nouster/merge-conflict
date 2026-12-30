---
mot: PEEL
titre: Peel d'un tag
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Peel d'un tag
  url: https://git-scm.com/docs/gitrevisions
defis:
- affirmation: Le suffixe ^{} mène d'un tag annoté au commit qu'il désigne.
  reponse: vrai
  explication: Le suffixe ^{} remonte du tag au commit.
  phrase: Le suffixe ^{} remonte du tag au commit
- affirmation: Le hash d'un tag annoté est le même que celui de son commit.
  reponse: faux
  explication: C'est le hash de l'objet tag.
  phrase: 'Croire que le hash d''un tag annoté est celui du commit : c''est le hash de l''objet tag.'
---

## Définition

Faire un peel, c'est **suivre un objet Git jusqu'à celui du type voulu**, souvent d'un tag annoté à son commit. Un tag annoté est un objet à part, qui enveloppe le commit.

## Analogie

Ouvrir l'enveloppe d'une lettre pour atteindre la feuille qu'elle contient.

## En pratique

```bash
git tag -a v1.0 -m "Version 1.0"
git rev-parse v1.0
# suffixe ^{} : on épluche jusqu'au commit
git rev-parse "v1.0^{}"
git rev-parse "v1.0^{commit}"
```

## Pièges courants

- Croire que le hash d'un tag annoté est celui du commit : c'est le hash de l'objet tag.
- Oublier les guillemets autour de la syntaxe à accolades : certains shells les interprètent.

## À retenir

- Le suffixe ^{} remonte du tag au commit
- Seul un tag annoté a une enveloppe
