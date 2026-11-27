# Bugs e Achados de QA

## Defeitos funcionais

Nenhum defeito funcional crítico, alto ou médio foi reproduzido nos fluxos executados.

## Achados de qualidade

### QA-001 — Lint geral reprovado por formatação

- **Severidade:** Baixa / melhoria.
- **Projeto:** Frontend.
- **Comando:** `npm run lint`.
- **Resultado atual:** ESLint encerra com falha por numerosas violações `prettier/prettier`, sobretudo finais de linha CRLF, aspas e formatação em vários arquivos.
- **Impacto:** A validação estática global não fica verde e o volume de diferenças de estilo pode ocultar novos achados.
- **Evidência adicional:** ESLint pontual nos arquivos de integração/testes, com a regra Prettier desativada, não apontou outros problemas.
- **Recomendação:** Acordar uma política de line endings/formatação e executar uma normalização separada, revisando o diff. Não foi feita correção durante o QA.

## Riscos conhecidos (não classificados como bugs novos)

- O backend mantém pedidos apenas em memória; reiniciar o processo perde os pedidos.
- Testes de concorrência contra clique repetido não foram executados nesta rodada.
- A avaliação de acessibilidade foi básica, não substitui auditoria completa.

