---
mot: RAII
titre: RAII
niveau: 3
voir_aussi: []
docs:
- titre: en.cppreference.com
  url: https://en.cppreference.com/w/cpp/language/raii
defis:
- affirmation: Ressource liée à un objet.
  reponse: vrai
  explication: 'RAII lie une ressource à la durée de vie d''un objet : elle est libérée à sa destruction..'
  phrase: Ressource liée à un objet.
- affirmation: 'Bonne idée : libérer à la main.'
  reponse: faux
  explication: Une exception saute la libération.
  phrase: 'Libérer à la main : une exception saute la libération.'
---

## Définition

**RAII** lie une ressource à la durée de vie d'un objet : elle est libérée à sa destruction.

## Analogie

La lumière qui s'éteint quand on ferme la porte.

## En pratique

```text
{ std::lock_guard<std::mutex> g(m); } // verrou libéré à la sortie du bloc
```

## Pièges courants

- Libérer à la main : une exception saute la libération.
- Croire que le ramasse-miettes fait pareil : son heure n'est pas garantie.

## À retenir

- Ressource liée à un objet.
- Libération automatique.
