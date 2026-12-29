---
mot: OVERLAP
titre: "Recouvrement des morceaux"
niveau: 3
voir_aussi: [RAG, EMBED, RETRIEVE]
docs:
  - titre: "LangChain – Text splitters"
    url: https://docs.langchain.com/oss/python/integrations/splitters
defis:
  - affirmation: "Le recouvrement répète la fin d'un morceau au début du suivant."
    reponse: vrai
    explication: "Cela préserve le contexte à la frontière."
    phrase: "La fin d'un morceau est répétée au début du suivant."
  - affirmation: "Plus le recouvrement est grand, mieux c'est, sans coût."
    reponse: faux
    explication: "Il multiplie les morceaux, les doublons et le coût d'indexation."
    phrase: "Gonfler le recouvrement : l'index grossit et renvoie des doublons, réglez-le sur un jeu d'évaluation."
---

## Définition

Le **recouvrement** (overlap) est **la partie commune à deux morceaux consécutifs** d'un document découpé. La fin d'un morceau est répétée au début du suivant.

## Analogie

Des tuiles de toit : elles se chevauchent pour ne rien laisser passer.

## En pratique

```python
def decouper(texte, taille=500, recouvrement=50):
    pas = taille - recouvrement  # recul à chaque morceau
    return [texte[i:i + taille] for i in range(0, len(texte), pas)]

print(len(decouper("x" * 1200)))
```

## Pièges courants

- Gonfler le recouvrement : l'index grossit et renvoie des doublons, réglez-le sur un jeu d'évaluation.
- Choisir un recouvrement égal à la taille : le découpage n'avance plus, gardez-le bien inférieur.

## À retenir

- Continuité aux frontières.
- Un réglage à mesurer.
