# Novidades para o Central Educa Lumen (limite: 5 créditos)

Já existe hoje: Início, Catálogo, Estudar (questões), Professor IA, Lumen AI, Simulados, Ferramentas (Flashcards, Mapa mental, Resumos, Calculadora, Dicionário, Tradutor, Música, Anotações), Organização (Agenda, Tarefas, Pomodoro), Conquistas, Grupo, Desempenho, Biblioteca e Ajustes. Nada disso será refeito.

## Novidades propostas (em ordem de prioridade)

1. **Caderno de erros**: toda questão que o estudante errar em Estudar ou Simulados entra numa lista nova. Dá para filtrar por matéria, refazer a questão e removê-la da lista quando acertar. Mostra quantos erros faltam revisar.
2. **Backup do progresso**: em Ajustes, um botão "Baixar backup" salva um arquivo com todo o progresso, e "Restaurar backup" carrega esse arquivo em outro navegador ou aparelho. Hoje tudo fica preso a um único navegador.
3. **Revisão do dia no Início**: um cartão pequeno com "X erros para revisar", que leva direto ao Caderno de erros.

Tudo funciona no celular, segue o visual preto e dourado, não usa emojis e não depende de serviços pagos nem de chaves.

## Custo estimado
- Item 1: cerca de 2 créditos
- Item 2: cerca de 1,5 crédito
- Item 3: cerca de 0,5 crédito
- Teste no celular e no computador: cerca de 1 crédito

Total estimado: de 4 a 5 créditos. Se o custo chegar perto de 5 antes do fim, eu paro e aviso o que ficou faltando.

## Detalhes técnicos
- Tudo fica dentro de public/lumen.html. Os erros são salvos em db.collection('data/users/'+uid).doc('errors'), que vai para o armazenamento local por meio do shim.
- O registro de erros entra nos pontos onde as respostas de Estudar e Simulados já são corrigidas.
- O backup exporta e importa em JSON todas as chaves "lumen:" do armazenamento local, valida o arquivo e confirma antes de sobrescrever.
- Um teste novo em src/test confere que o caderno de erros e o backup existem.
