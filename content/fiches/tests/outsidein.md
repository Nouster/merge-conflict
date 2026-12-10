---
mot: OUTSIDEIN
titre: TDD outside-in
niveau: 2
voir_aussi: [LONDRES, MOCK, ATDD]
docs:
  - titre: Wikipédia – Outside-in software development
    url: https://en.wikipedia.org/wiki/Outside%E2%80%93in_software_development
defis:
  - affirmation: "En outside-in, on écrit d'abord les classes les plus internes."
    reponse: faux
    explication: "On part de l'extérieur : l'interface, le contrôleur."
    phrase: "En outside-in, on part de l'extérieur."
  - affirmation: "L'outside-in utilise des doublures pour les classes pas encore écrites."
    reponse: vrai
    explication: "On les écrira au tour suivant."
    phrase: "Les classes pas encore écrites sont remplacées par des doublures."
---

## Définition

Le TDD **outside-in** part de **l'extérieur** (l'interface, le contrôleur, le cas d'usage) et descend vers les détails. Les classes pas encore écrites sont remplacées par des **doublures**, qu'on implémente ensuite une à une.

## Analogie

Construire une maison en commençant par la façade et les portes, puis aménager chaque pièce.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;

class InscriptionTest {
    interface Annuaire { void ajouter(String email); }   // pas encore écrit : on le simule

    record Inscription(Annuaire annuaire) {
        void inscrire(String email) { annuaire.ajouter(email.toLowerCase()); }
    }

    @Test
    void inscrireAjouteDansLAnnuaire() {
        Annuaire annuaire = mock(Annuaire.class);
        new Inscription(annuaire).inscrire("Ada@Ex.fr");
        verify(annuaire).ajouter("ada@ex.fr");
    }
}
```

## Pièges courants

- Commencer par les classes internes sans savoir comment elles seront utilisées.
- Garder les doublures pour toujours : les vraies classes doivent finir par être écrites et testées.

## À retenir

- En outside-in, on part de l'extérieur.
- Les classes pas encore écrites sont remplacées par des doublures.
