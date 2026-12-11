---
mot: SAMESITE
titre: SameSite
niveau: 2
voir_aussi: [CSRF, HTTPONLY]
docs:
  - titre: MDN – Set-Cookie (SameSite)
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "SameSite=None est le réglage le plus sûr."
    reponse: faux
    explication: "C'est le moins restrictif : le cookie part avec toutes les requêtes."
    phrase: "Croire que `None` est le plus sûr : c'est le moins restrictif."
  - affirmation: "Avec SameSite=Lax, un formulaire POST venu d'un autre site part sans le cookie."
    reponse: vrai
    explication: "C'est ce qui bloque la plupart des CSRF."
    phrase: "Lax bloque les POST venus d'ailleurs."
---

## Définition

**SameSite** est un attribut de cookie qui dit si le navigateur doit le joindre aux requêtes **venues d'un autre site** : `Strict` (jamais), `Lax` (seulement en suivant un lien), `None` (toujours, en HTTPS). C'est la première parade contre le CSRF.

## Analogie

Un badge qui n'ouvre la porte que si tu viens de l'intérieur du bâtiment, pas si quelqu'un te pousse depuis la rue.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: session=a3f9c2; Secure; HttpOnly; SameSite=Lax
```

## Pièges courants

- Croire que `None` est le plus sûr : c'est le moins restrictif.
- Compter seulement sur SameSite : un sous-domaine compromis est « le même site » ; on garde un jeton anti-CSRF pour les actions sensibles.

## À retenir

- Strict, Lax ou None : envoyé ou non depuis un autre site.
- Lax bloque les POST venus d'ailleurs.
