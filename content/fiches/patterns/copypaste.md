---
mot: COPYPASTE
titre: Copy-paste programming
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Copy-paste programming
  url: https://en.wikipedia.org/wiki/Copy-and-paste_programming
defis:
- affirmation: Extraire le code dupliqué permet de corriger un bug en un seul endroit.
  reponse: vrai
  explication: Chaque copie est une dette.
  phrase: Chaque copie est une dette.
- affirmation: Corriger une copie corrige aussi toutes les autres.
  reponse: faux
  explication: Le lire et l'adapter avant de l'intégrer.
  phrase: 'Coller un bloc sans le comprendre : le lire et l''adapter avant de l''intégrer.'
---

## Définition

La programmation par copier-coller consiste à **dupliquer du code puis à le retoucher au lieu de le factoriser**. Les bugs se multiplient avec les copies et les corrections en oublient.

## Analogie

Recopier une lettre avec sa faute pour dix destinataires.

## En Java

```java
class Report {
    static String sales(int n) { return "Total : " + n; }
    static String stock(int n) { return "Total : " + n; } // copie à factoriser
}
```

## Pièges courants

- Coller un bloc sans le comprendre : le lire et l'adapter avant de l'intégrer.
- Corriger une seule copie d'un bug : extraire le code commun et corriger une fois.

## À retenir

- Chaque copie est une dette.
- Extraire une méthode supprime le doublon.
