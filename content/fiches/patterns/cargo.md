---
mot: CARGO
titre: Programmation cargo
niveau: 1
voir_aussi: [ANTIPATTERN, MARTEAU, IDIOME]
docs:
  - titre: Wikipédia – Programmation cargo
    url: https://fr.wikipedia.org/wiki/Programmation_cargo
defis:
  - affirmation: "Si un code copié marche, inutile de comprendre pourquoi."
    reponse: faux
    explication: "On le garde sans savoir le corriger ni l'adapter."
    phrase: "Comprendre pourquoi un code marche avant de le garder."
  - affirmation: "Recopier un patron sans savoir quel problème il résout, c'est de la programmation cargo."
    reponse: vrai
    explication: "On imite la forme sans le sens."
    phrase: "Recopier un patron sans son problème, c'est de la programmation cargo."
---

## Définition

La programmation **cargo**, c'est **copier** du code ou un rituel (une annotation, un patron, une config) **sans comprendre** pourquoi il marche. Le code fonctionne parfois, mais personne ne sait le corriger.

## Analogie

Construire une fausse piste d'aéroport en espérant que les avions atterrissent : on imite la forme, pas ce qui la fait marcher.

## En Java

```java
class Fichier {
    // Cargo : ce try/catch a été copié d'ailleurs « parce qu'il en faut un »
    static void lire() {
        try {
            System.out.println("lecture");
        } catch (Exception e) {
            // vide : l'erreur est avalée, et on ne sait pas pourquoi il est là
        }
    }
}
```

## Pièges courants

- Copier une réponse trouvée en ligne sans la lire jusqu'au bout.
- Garder une ligne « parce qu'elle était déjà là », sans savoir à quoi elle sert.

## À retenir

- Comprendre pourquoi un code marche avant de le garder.
- Recopier un patron sans son problème, c'est de la programmation cargo.
