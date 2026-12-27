---
mot: SOFTLY
titre: "Assertions souples (assertSoftly)"
niveau: 3
voir_aussi: [ASSERT, ASSERTION, ALL]
docs:
  - titre: "AssertJ – Documentation"
    url: https://assertj.github.io/doc/
defis:
  - affirmation: "`assertSoftly` rapporte tous les échecs du bloc à la fin."
    reponse: vrai
    explication: "Aucun n'interrompt les suivants."
    phrase: "Tous les échecs en un seul rapport."
  - affirmation: "Dans le bloc, un `assertThat` statique est collecté comme les autres."
    reponse: faux
    explication: "Il échoue immédiatement."
    phrase: "Appeler `assertThat` au lieu de `s.assertThat` dans le bloc : le premier échec arrête tout."
---

## Définition

Avec `assertSoftly`, AssertJ **exécute toutes les assertions du bloc puis rapporte tous les échecs ensemble**. On corrige en une fois au lieu d'un échec après l'autre.

## Analogie

Un contrôle technique : la liste complète des défauts, pas seulement le premier.

## En pratique

```text
import static org.assertj.core.api.SoftAssertions.assertSoftly;

@Test
void profil() {
    assertSoftly(s -> {
        s.assertThat(user.nom()).isEqualTo("Ada");
        s.assertThat(user.age()).isEqualTo(36);   // vérifié même si nom échoue
    });
}
```

## Pièges courants

- Appeler `assertThat` au lieu de `s.assertThat` dans le bloc : le premier échec arrête tout.
- Regrouper des vérifications sans rapport dans le même bloc.

## À retenir

- Tous les échecs en un seul rapport.
- Passer par l'objet `s` du bloc.
