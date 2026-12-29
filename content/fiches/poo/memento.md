---
mot: MEMENTO
titre: Memento
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Memento
  url: https://refactoring.guru/design-patterns/memento
defis:
- affirmation: Le patron Memento permet de revenir à un état antérieur sans exposer les champs de l'objet.
  reponse: vrai
  explication: L'objet d'origine crée et relit ses instantanés.
  phrase: L'objet d'origine crée et relit ses instantanés.
- affirmation: Un instantané peut partager sans risque les listes modifiables de l'objet d'origine.
  reponse: faux
  explication: Il faut en prendre une copie.
  phrase: 'Ranger dans l''instantané une liste modifiable partagée : il faut en prendre une copie.'
---

## Définition

Patron qui **capture l'état d'un objet pour le restaurer plus tard**. L'objet crée lui-même l'instantané, ce qui évite d'exposer ses champs.

## Analogie

La partie de jeu enregistrée avant un combat difficile : on la recharge si tout tourne mal.

## En Java

```java
record Instantane(String texte) {}
class Editeur {
    private String texte = "";
    void ecrire(String s) { texte += s; }
    Instantane sauver() { return new Instantane(texte); } // capture de l'état
    void revenir(Instantane i) { texte = i.texte(); }
}
```

## Pièges courants

- Ranger dans l'instantané une liste modifiable partagée : il faut en prendre une copie.
- Laisser l'historique modifier l'instantané : il doit seulement le conserver.

## À retenir

- L'objet d'origine crée et relit ses instantanés.
- Un instantané doit rester immuable.
