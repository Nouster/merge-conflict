---
mot: RYUK
titre: "Ryuk"
niveau: 3
voir_aussi: [CONTAINERS, DOCKER, TEARDOWN, DAEMON]
docs:
  - titre: "Testcontainers – Configuration"
    url: https://java.testcontainers.org/features/configuration/
defis:
  - affirmation: "Ryuk nettoie même après un arrêt brutal de la JVM."
    reponse: vrai
    explication: "Il tourne à part, dans son propre conteneur."
    phrase: "Il supprime conteneurs, réseaux et volumes créés par les tests, même si la JVM s'arrête brutalement."
  - affirmation: "On peut le désactiver sans prévoir aucun autre nettoyage."
    reponse: faux
    explication: "Des ressources resteraient alors sur la machine."
    phrase: "Le désactiver en CI sans prévoir un autre nettoyage."
---

## Définition

**Ryuk** est le **conteneur nettoyeur de Testcontainers**. Il supprime conteneurs, réseaux et volumes créés par les tests, même si la JVM s'arrête brutalement.

## Analogie

Le service de ménage qui passe après la fête, même si les invités sont partis en courant.

## En pratique

```properties
# fichier ~/.testcontainers.properties
# certains environnements exigent le mode privilégié
ryuk.container.privileged=true
```

## Pièges courants

- Le désactiver en CI sans prévoir un autre nettoyage.
- Le prendre pour un conteneur parasite et le tuer pendant les tests.

## À retenir

- Ryuk nettoie les ressources orphelines.
- Il se désactive avec `TESTCONTAINERS_RYUK_DISABLED=true`.
