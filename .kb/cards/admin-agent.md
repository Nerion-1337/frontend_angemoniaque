---
title: Admin › Agent IA : retours de l'agent du serveur
slug: admin-agent
status: done
updated: 2026-12-16
files:
  - src/admin/AgentTab.jsx
  - src/admin/index.jsx
symbols:
  - 
tests:
  - test/navOrder.test.js
---
## Purpose
Section admin des constats de l'agent de maintenance (back card server-agent-api) : bugs signalés, améliorations, incidents.

## Business rules
- Onglets Bugs signalés / Améliorations / Incidents serveur (nombre de nouveaux), filtre de statut (Nouveaux par défaut).
- Améliorations : classement des thèmes par nombre de signalements distincts (barres).
- Chaque constat : reproduit / non reproduit / non testé, thème, signalements liés, statut modifiable, solution et prompt de développement avec bouton Copier.

## Pitfalls
- Le texte des constats est affiché comme texte (jamais en HTML) : il vient d'un agent qui lit des messages de joueurs.
