---
mot: COUNT
titre: "Comptage (count)"
niveau: 1
voir_aussi: ["SEARCH", "METRICS"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "COUNT(*) compte toutes les lignes d'un résultat."
    reponse: vrai
    explication: "L'astérisque désigne toutes les lignes."
    phrase: "Renvoie un nombre"
  - affirmation: "COUNT renvoie les lignes elles-mêmes."
    reponse: faux
    explication: "Il renvoie seulement un nombre."
    phrase: "COUNT renvoie la liste des lignes."
---

## Définition

**COUNT** renvoie le nombre de lignes d'un résultat, sans en renvoyer le contenu.

## Analogie

Comme compter les personnes dans une salle sans noter leurs noms.

## En pratique

```text
-- nombre de clients majeurs
SELECT COUNT(*) FROM client WHERE age >= 18;
```

## Pièges courants

- COUNT renvoie la liste des lignes.
- COUNT ne fonctionne qu'avec une colonne précise.

## À retenir

- Renvoie un nombre
- COUNT(*) compte toutes les lignes
