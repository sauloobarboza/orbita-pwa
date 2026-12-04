# Nexo
**Finanças com clareza. Controle · Recuperação · Prosperidade**

PWA de controle financeiro pessoal, local-first, sem backend, sem Supabase e sem integração bancária.

## Módulos
- Hoje: saldo registrado, margem após compromissos, entradas/saídas do mês e próximos compromissos.
- Movimentações: livro de receitas, despesas e transferências, com status previsto/pago.
- Dívidas: saldos, parcelas, vencimentos e campos para taxas/CET informados pelo usuário.
- Futuro: fluxo mensal derivado de registros (explicitamente parcial; não inventa recorrências).
- Evolução: indicadores simples e rastreáveis.
- Playbook: onboarding e guia de operação incorporado.
- Configurações: tema, backup JSON e exportação CSV.

## Dados e limites
Persistência em IndexedDB local deste navegador/dispositivo. Sem sincronização entre aparelhos e sem conexão a bancos. Exporte backups regularmente; limpar dados do navegador pode apagar registros. Os indicadores são informativos e não constituem aconselhamento financeiro.

## Publicação
GitHub Pages (branch default). O service worker cacheia o shell e recursos locais para uso offline após primeira visita online.
