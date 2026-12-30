---
mot: HANDOFF
titre: Handoff (passage de relais)
niveau: 3
voir_aussi: [AGENT, TOOL, REACT]
docs:
  - titre: OpenAI Agents SDK – Handoffs
    url: https://openai.github.io/openai-agents-python/handoffs/
defis:
  - affirmation: "Un handoff transfère la conversation à un autre agent spécialisé."
    reponse: vrai
    explication: "L'autre agent prend la main."
    phrase: "Le nouvel agent prend la main sur la suite."
  - affirmation: "Un handoff revient automatiquement à l'agent appelant comme une fonction."
    reponse: faux
    explication: "La main reste au nouvel agent."
    phrase: "Attendre un retour automatique : le nouvel agent garde la main, l'exposer comme outil si l'on veut une réponse en retour."
---

## Définition

Un handoff est **la délégation d'une conversation d'un agent à un autre**, mieux adapté à la demande. Un agent de tri peut ainsi confier un cas à la facturation.

## Analogie

Le standard téléphonique qui vous transfère au bon service et raccroche.

## En pratique

```python
def facturation(msg):
    return "facturation : " + msg

def tri(msg):
    cible = facturation if "facture" in msg else None
    if cible:
        return cible(msg)      # passage de relais
    return "tri : précisez votre demande"

print(tri("ma facture est fausse"))
```

## Pièges courants

- Attendre un retour automatique : le nouvel agent garde la main, l'exposer comme outil si l'on veut une réponse en retour.
- Autoriser des transferts croisés sans limite : les agents se renvoient la demande, borner le nombre de tours.

## À retenir

- Le nouvel agent prend la main sur la suite.
- Décrire clairement quand transférer.
