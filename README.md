# Fluxo Augusta
**Hackathon FMU × Bovinu’S · Operação do almoço na Rua Augusta**

Quando a equipe acelera a churrasqueira, a fila pode apenas mudar de lugar. O Fluxo Augusta acompanha a pesagem e a disponibilidade de mesas para que o líder veja o que acontece depois da intervenção.

**[Abrir a maquete 3D no navegador](https://wellalvesb.github.io/Bovinus-FMU-Hak/) · [Vídeo da demonstração](midia/demonstracao.mp4) · [Pitch em cinco slides](midia/apresentacao.pdf)**

O link interativo depende da ativação do GitHub Pages na seção **Settings → Pages → Deploy from a branch → main → / (root) → Save**. Para testar offline, extraia o projeto inteiro e abra **index.html** no navegador. O vídeo pode ser baixado pelo botão de download do arquivo no GitHub.

## Experimente em um minuto

1. Clique em **Adicionar 4 ao grill** e em **Avançar 10 s** duas vezes. A segunda leitura acima do limite dispara o alerta. Os clientes na planta e as contagens do painel usam o mesmo estado.
2. Clique em **Confirmar apoio ao grill**. Inicie o relógio. A vazão do grill aumenta e os pratos seguem para a pesagem. Para testar o bloqueio de um novo apoio, reinicie, reproduza o alerta e clique em **Adicionar 4 à balança** antes de confirmar.
3. Na pesagem, aguarde a mensagem **Aguardando limpeza**. Clique em **Confirmar mesa limpa**. O grupo recebe uma mesa compatível. Ao sentar, o cronômetro porta–mesa congela e inicia a medição até o primeiro atendimento. O botão **Reiniciar grupo** limpa apenas o cenário.
4. Em **Operar salão**, confirme uma mesa limpa, indique o tamanho do grupo e reserve. Registre o assento, o garçom, a saída e o fim da limpeza. Este módulo usa o relógio do dispositivo e persiste os dados entre recargas no mesmo navegador e endereço.

![Vista inicial do restaurante](midia/maquete.png)
![Alerta gerado pelas contagens da maquete](midia/painel-1.png)
![Fila na balança e decisão do líder](midia/painel-2.png)
![Primeiro assento e encerramento do cronômetro](midia/painel-3.png)

![Operação do salão e medições locais](midia/coleta.png)

## Quais dores atendemos

| Dor relatada na unidade | Disponível nesta entrega | Validação no restaurante |
|---|---|---|
| Filas e tempo do cliente | Simulação reage à fila. Na coleta de campo, três marcos por estação medem espera e atendimento. No salão, mede-se assento até primeiro atendimento. | Comparar três almoços por condição e rotas direta, com grill e buffet livre. |
| Limpeza do salão | Mesa sai de ocupada para suja e só volta à oferta após confirmação de limpeza. O histórico exporta o intervalo. | Conferir mesas, capacidades e horários de liberação com o responsável. |
| Qualidade e sobra | O registro de sobras calcula (bruto − tara) / refeições no período. | Separar restos de prato, obter tara e contar refeições na mesma janela. A medida isolada não determina qualidade nem ingrediente rejeitado. |
| Mix do prato | A ficha importa peso líquido total de arquivo CSV. | Identificação de alimentos permanece em pesquisa. Uma balança sozinha não distingue carne de salada. |

## Resultado e meta de 120 segundos

A meta experimental é **90% das jornadas completas no pico até 120 segundos**, da entrada ao primeiro assento. O painel de referência reproduz três janelas sintéticas: **19/30, 15/30 e 20/30** dentro da meta e P90 **168, 159 e 136 s**. A última janela precisaria de 27/30. O simulador interativo permite outras trajetórias. Nenhum dos dois conjuntos é uma medição da Augusta.

O limite de duas leituras de pelo menos seis pessoas, a cadência de dez segundos e a capacidade das estações são parâmetros didáticos. O deslocamento, o almoço e o caixa estão condensados. A planta é esquemática. O caixa aparece apenas como etapa do percurso.

## Engenharia e operação

| Frente | Entrada e processamento | Saída |
|---|---|---|
| Simulação | Chegadas, grupo, escolha do grill, capacidade, confirmação de limpeza | Motor de filas em JavaScript atualiza a planta, alerta, orientação, relógios e histórico |
| Campo | Observador registra chegada, início e fim no buffet, grill e balança conforme a rota | Espera e atendimento por estação, tempo total, perdas e CSV. A API opcional consolida jornadas em SQLite |
| Salão | Um dispositivo compartilhado pelo operador de pesagem e equipe do piloto | Reserva, atendimento, limpeza e histórico CSV local. O melhor encaixe entre mesas limpas evita usar a de quatro lugares quando a de dois está disponível |
| Balança/PDV | Exportação manual UTF-8 conforme [exemplo](docs/exemplos/pesagens.csv), com identificador, horário com fuso e peso em gramas | Importação por lote, soma e contagem. Reenvio idêntico não duplica pesagem. ID em conflito cancela o lote |
| Descarte | Pesagem manual agregada por período | Histórico local de gramas de sobras por refeição |

A fonte do alerta 3D é sintética. Para usar CFTV real é preciso confirmar acesso e cobertura da área de espera, depois comparar contagens automáticas com observações no pico. Para orientação em tempo real por pesagem é necessário validar evento, horário, atraso e formato do sistema de comanda. O CSV demonstra a ingestão posterior. A reserva de campo é disparada pelo operador. Os dados do salão ficam em um dispositivo e não são sincronizados entre celulares. O piloto usa notebook/celular disponíveis e não requer mudança na planta.

**Desenvolvimento:** partimos do briefing, planta e percursos do almoço, modelamos os eventos e implementamos a simulação, a coleta e a persistência. Os testes exercitam o alerta, a fila seguinte, a reserva compatível, a coleta detalhada e a ingestão de pesagens. [Arquitetura editável](docs/Arquitetura.drawio) · [Protocolo do piloto e critérios de avaliação, v1](docs/Engenharia_Fluxo_Augusta.pdf) · [Ficha de observação](docs/Coleta_de_jornadas.csv)

## Executar com servidor local

No Windows, dentro da pasta do projeto, com Python 3.10 ou superior:

~~~cmd
py -m pip install -r requirements.txt
py -m uvicorn app:app --host 127.0.0.1 --port 8000
~~~

Abra http://127.0.0.1:8000. Entre em **Coleta de campo**, registre uma jornada e clique em **Consolidar no servidor local**. O servidor valida a ordem das etapas, preserva coletas anteriores e calcula o P90 e a quantidade até 120 s. Jornadas perdidas ficam contabilizadas separadamente. O banco é criado na primeira utilização. O GitHub Pages hospeda a versão estática; a API requer o comando acima.

**Fonte da operação:** briefing FMU × Bovinu’S de 24/11/2026, mapa da unidade, foto da comanda e notas do desafio. [Página da unidade Augusta](https://bovinus.com.br/grill-beer-augusta/)
