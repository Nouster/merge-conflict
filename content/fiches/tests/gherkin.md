---
mot: GHERKIN
titre: Gherkin
niveau: 3
voir_aussi: [BDD, CONTRAT, INTEGRATION]
docs:
  - titre: Cucumber – Gherkin Reference
    url: https://cucumber.io/docs/gherkin/reference/
defis:
  - affirmation: "Les scénarios Gherkin s'écrivent seul, sans le métier."
    reponse: faux
    explication: "Leur valeur, c'est d'être relus avec le métier."
    phrase: "Écrire les scénarios seul dans son coin : leur valeur, c'est d'être relus avec le métier."
  - affirmation: "Les scénarios Gherkin sont exécutés par Cucumber."
    reponse: vrai
    explication: "Lisibles par tous, exécutables."
    phrase: "Des scénarios lisibles par tous, exécutés par Cucumber."
---

## Définition

**Gherkin** est la syntaxe des **scénarios** BDD : *Étant donné* (le contexte), *Quand* (l'action), *Alors* (le résultat attendu). Les fichiers `.feature` sont lisibles par tout le monde et exécutés par Cucumber.

## Analogie

Une recette de cuisine : ingrédients au départ, gestes à faire, plat attendu à la fin. Le cuisinier comme le client la comprennent.

## En pratique

```bash
# Un scénario Gherkin en français (# language: fr)
mkdir -p src/test/resources/panier
cat > src/test/resources/panier/ajout.feature <<'FIN'
# language: fr
Fonctionnalité: Panier
  Scénario: Ajouter un livre
    Étant donné un panier vide
    Quand j'ajoute un livre à 12 euros
    Alors le total est de 12 euros
FIN
```

## Pièges courants

- Décrire des clics (« je clique sur le bouton bleu ») au lieu du comportement métier.
- Écrire les scénarios seul dans son coin : leur valeur, c'est d'être relus avec le métier.

## À retenir

- Étant donné, Quand, Alors.
- Des scénarios lisibles par tous, exécutés par Cucumber.
