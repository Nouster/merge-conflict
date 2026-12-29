---
mot: FORMDATA
titre: FormData
niveau: 3
voir_aussi: []
docs:
- titre: Documentation FormData
  url: https://developer.mozilla.org/fr/docs/Web/API/FormData
defis:
- affirmation: Le navigateur choisit lui-même le Content-Type d'un corps FormData.
  reponse: vrai
  explication: Seuls les champs qui ont un nom sont repris depuis le formulaire.
  phrase: Seuls les champs qui ont un nom sont repris depuis le formulaire.
- affirmation: Il faut écrire soi-même le Content-Type d'un corps FormData.
  reponse: faux
  explication: Laisser le navigateur l'écrire, sinon la frontière multipart manque.
  phrase: 'Fixer Content-Type à la main : laisser le navigateur l''écrire, sinon la frontière multipart manque.'
---

## Définition

FormData est **un objet qui rassemble les champs d'un formulaire en paires nom et valeur**. Envoyé avec fetch, il produit un corps multipart capable de transporter des fichiers.

## Analogie

Une enveloppe à soufflets où chaque document a son étiquette, photos comprises.

## En pratique

```javascript
const form = document.querySelector('form');
const data = new FormData(form); // lit les champs nommés
data.append('source', 'web');
await fetch('/api/profil', { method: 'POST', body: data });
```

## Pièges courants

- Fixer Content-Type à la main : laisser le navigateur l'écrire, sinon la frontière multipart manque.
- Oublier l'attribut name sur un champ : sans lui, le champ n'est pas envoyé.

## À retenir

- Seuls les champs qui ont un nom sont repris depuis le formulaire.
- Il accepte des fichiers en plus du texte.
